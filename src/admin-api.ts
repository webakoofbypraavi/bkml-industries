import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { createPool, type Pool } from "mysql2/promise";
import type { Connect } from "vite";

const scrypt = promisify(scryptCallback);
const sessionLifetime = 12 * 60 * 60 * 1000;
const sessions = new Map<string, { id: number; name: string; email: string; expires: number }>();

type Config = {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  adminEmail: string;
  adminPassword: string;
  adminName: string;
};

function json(res: Parameters<Connect.NextHandleFunction>[1], status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

async function bodyJson(req: Parameters<Connect.NextHandleFunction>[0]) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 16_384) throw new Error("Request is too large.");
  }
  return JSON.parse(raw || "{}");
}

function cookies(req: Parameters<Connect.NextHandleFunction>[0]) {
  return Object.fromEntries(
    (req.headers.cookie ?? "")
      .split(";")
      .map((part) => part.trim().split(/=(.*)/s, 2))
      .filter((part) => part[0])
      .map(([key, value]) => [key, decodeURIComponent(value ?? "")]),
  );
}

function cookieOptions(req: Parameters<Connect.NextHandleFunction>[0]) {
  const secure = req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
  return `Path=/api/admin; HttpOnly; SameSite=Strict${secure}`;
}

function rejectCrossOrigin(req: Parameters<Connect.NextHandleFunction>[0]) {
  const origin = req.headers.origin;
  return !origin || new URL(origin).host === req.headers.host;
}

function getSession(req: Parameters<Connect.NextHandleFunction>[0]) {
  const token = cookies(req).bkml_admin_session;
  const session = token ? sessions.get(token) : undefined;
  if (!session || session.expires <= Date.now()) {
    if (token) sessions.delete(token);
    return undefined;
  }
  return session;
}

function createDatabase(config: Config) {
  return createPool({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    database: config.database,
    // The local MySQL 8 server uses caching_sha2_password. Permit its RSA key
    // retrieval only for loopback connections; never enable this for remote DBs.
    allowPublicKeyRetrieval: config.host === "127.0.0.1" || config.host === "localhost",
    waitForConnections: true,
    connectionLimit: 5,
    charset: "utf8mb4",
    decimalNumbers: true,
  });
}

async function ensureBootstrapAdmin(pool: Pool, config: Config) {
  if (!config.adminEmail || !config.adminPassword) return;
  const [rows] = await pool.execute("SELECT id FROM admin_users WHERE email = ? LIMIT 1", [config.adminEmail]);
  if ((rows as Array<{ id: number }>).length) return;
  const salt = randomBytes(16).toString("hex");
  const hash = (await scrypt(config.adminPassword, salt, 64)) as Buffer;
  await pool.execute(
    "INSERT INTO admin_users (name, email, password_hash) VALUES (?, ?, ?)",
    [config.adminName || "BKML Admin", config.adminEmail, `${salt}.${hash.toString("hex")}`],
  );
}

async function validPassword(password: string, stored: string) {
  const [salt, encoded] = stored.split(".");
  if (!salt || !encoded || !/^[a-f\d]{128}$/i.test(encoded)) return false;
  const expected = Buffer.from(encoded, "hex");
  const actual = (await scrypt(password, salt, expected.length)) as Buffer;
  return timingSafeEqual(expected, actual);
}

export function adminApi(config: Config) {
  const pool = createDatabase(config);
  let bootstrap: Promise<void> | undefined;
  const ensureReady = () => (bootstrap ??= ensureBootstrapAdmin(pool, config));

  return {
    name: "bkml-local-admin-api",
    configureServer(server: { middlewares: { use: (path: string, fn: Connect.NextHandleFunction) => void } }) {
      server.middlewares.use("/api/admin", (req, res, next) => {
        void (async () => {
          const route = (req.url ?? "/").split("?", 1)[0] || "/";

          if (req.method === "GET" && route === "/health") {
            try {
              await pool.query("SELECT 1");
              json(res, 200, { connected: true, database: config.database });
            } catch (error) {
              const code = error && typeof error === "object" && "code" in error ? String(error.code) : "UNKNOWN";
              console.error("Local MySQL health check failed:", code);
              json(res, 503, { connected: false, code, message: "MySQL is not configured or unavailable." });
            }
            return;
          }

          if (req.method === "POST" && !rejectCrossOrigin(req)) {
            json(res, 403, { message: "Cross-origin request blocked." });
            return;
          }

          if (req.method === "POST" && route === "/login") {
            const input = (await bodyJson(req)) as { email?: string; password?: string };
            if (typeof input.email !== "string" || typeof input.password !== "string" || input.password.length > 256) {
              json(res, 400, { message: "Enter your email and password." });
              return;
            }
            await ensureReady();
            const [rows] = await pool.execute(
              "SELECT id, name, email, password_hash FROM admin_users WHERE email = ? AND is_active = TRUE LIMIT 1",
              [input.email.trim().toLowerCase()],
            );
            const admin = (rows as Array<{ id: number; name: string; email: string; password_hash: string }>)[0];
            if (!admin || !(await validPassword(input.password, admin.password_hash))) {
              json(res, 401, { message: "Email or password is incorrect." });
              return;
            }
            const token = randomBytes(32).toString("base64url");
            const expires = Date.now() + sessionLifetime;
            sessions.set(token, { id: admin.id, name: admin.name, email: admin.email, expires });
            res.setHeader("Set-Cookie", `bkml_admin_session=${encodeURIComponent(token)}; ${cookieOptions(req)}; Max-Age=${sessionLifetime / 1000}`);
            json(res, 200, { name: admin.name, email: admin.email });
            return;
          }

          if (req.method === "POST" && route === "/logout") {
            const token = cookies(req).bkml_admin_session;
            if (token) sessions.delete(token);
            res.setHeader("Set-Cookie", `bkml_admin_session=; ${cookieOptions(req)}; Max-Age=0`);
            json(res, 200, { ok: true });
            return;
          }

          if (req.method === "GET" && route === "/session") {
            const session = getSession(req);
            if (!session) {
              json(res, 401, { message: "Sign in required." });
              return;
            }
            json(res, 200, { name: session.name, email: session.email });
            return;
          }

          const session = getSession(req);
          if (!session) {
            json(res, 401, { message: "Sign in required." });
            return;
          }

          if (req.method === "GET" && route === "/overview") {
            await ensureReady();
            const [products, categories, services, industries, customers, inquiries, newInquiries, recent] = await Promise.all([
              pool.query("SELECT COUNT(*) AS count FROM products WHERE is_active = TRUE"),
              pool.query("SELECT COUNT(*) AS count FROM product_categories WHERE is_active = TRUE"),
              pool.query("SELECT COUNT(*) AS count FROM services WHERE is_active = TRUE"),
              pool.query("SELECT COUNT(*) AS count FROM industries WHERE is_active = TRUE"),
              pool.query("SELECT COUNT(*) AS count FROM customers WHERE is_active = TRUE"),
              pool.query("SELECT COUNT(*) AS count FROM inquiries"),
              pool.query("SELECT COUNT(*) AS count FROM inquiries WHERE status = 'New'"),
              pool.query("SELECT id, customer_name, company_name, product_or_service, status, created_at FROM inquiries ORDER BY created_at DESC LIMIT 5"),
            ]);
            const count = (result: unknown) => Number((result as [Array<{ count: number }>])[0][0]?.count ?? 0);
            json(res, 200, {
              counts: {
                products: count(products), categories: count(categories), services: count(services),
                industries: count(industries), customers: count(customers), inquiries: count(inquiries),
                newInquiries: count(newInquiries),
              },
              recentInquiries: recent[0],
            });
            return;
          }

          if (req.method === "GET" && route === "/products") {
            const [rows] = await pool.query(
              `SELECT p.*, c.name AS category_name
               FROM products p LEFT JOIN product_categories c ON c.id = p.category_id
               ORDER BY p.display_order, p.name`,
            );
            const [categories] = await pool.query("SELECT id, name FROM product_categories WHERE is_active = TRUE ORDER BY display_order, name");
            json(res, 200, { products: rows, categories });
            return;
          }

          if (route === "/products" && req.method === "POST") {
            const input = (await bodyJson(req)) as Record<string, unknown>;
            if (typeof input["name"] !== "string" || !input["name"].trim() || input["name"].length > 220) {
              json(res, 400, { message: "Enter a product name (up to 220 characters)." });
              return;
            }
            const slug = String(input["slug"] || input["name"])
              .trim().toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 240);
            const fields = [
              "name", "alternate_name", "cas_number", "category_id", "image_url", "short_description",
              "detailed_description", "chemical_formula", "molecular_weight", "grade", "purity",
              "specifications", "applications", "industries_served", "packaging", "availability",
              "tds_url", "sds_url", "is_featured", "is_active", "display_order", "meta_title",
              "meta_description", "image_alt",
            ];
            const values = fields.map((field) => {
              const value = input[field];
              if (["is_featured", "is_active"].includes(field)) return value ? 1 : 0;
              if (field === "category_id") return value ? Number(value) : null;
              if (field === "display_order") return Number(value || 0);
              return typeof value === "string" && value.trim() ? value.trim() : null;
            });
            try {
              const [result] = await pool.execute(
                `INSERT INTO products (${fields.join(", ")}, slug) VALUES (${fields.map(() => "?").join(", ")}, ?)`,
                [...values, slug],
              );
              json(res, 201, { id: (result as { insertId: number }).insertId, message: "Product saved." });
            } catch (error) {
              if (error && typeof error === "object" && "code" in error && error.code === "ER_DUP_ENTRY") {
                json(res, 409, { message: "A product with this URL slug already exists. Change the product name or slug." });
                return;
              }
              if (error && typeof error === "object" && "code" in error && error.code === "ER_NO_REFERENCED_ROW_2") {
                json(res, 400, { message: "Choose a valid product category." });
                return;
              }
              throw error;
            }
            return;
          }

          const productMatch = route.match(/^\/products\/(\d+)$/);
          if (productMatch && req.method === "PUT") {
            const id = Number(productMatch[1]);
            const input = (await bodyJson(req)) as Record<string, unknown>;
            if (typeof input["name"] !== "string" || !input["name"].trim() || input["name"].length > 220) {
              json(res, 400, { message: "Enter a product name (up to 220 characters)." });
              return;
            }
            const fields = ["name", "alternate_name", "cas_number", "category_id", "image_url", "short_description", "detailed_description", "chemical_formula", "molecular_weight", "grade", "purity", "specifications", "applications", "industries_served", "packaging", "availability", "tds_url", "sds_url", "is_featured", "is_active", "display_order", "meta_title", "meta_description", "image_alt"];
            const values = fields.map((field) => {
              const value = input[field];
              if (["is_featured", "is_active"].includes(field)) return value ? 1 : 0;
              if (field === "category_id") return value ? Number(value) : null;
              if (field === "display_order") return Number(value || 0);
              return typeof value === "string" && value.trim() ? value.trim() : null;
            });
            const slug = String(input["slug"] || input["name"]).trim().toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 240);
            try {
              const [result] = await pool.execute(`UPDATE products SET ${fields.map((field) => `${field} = ?`).join(", ")}, slug = ? WHERE id = ?`, [...values, slug, id]);
              if (!(result as { affectedRows: number }).affectedRows) {
                json(res, 404, { message: "Product not found." });
                return;
              }
              json(res, 200, { message: "Product updated." });
            } catch (error) {
              if (error && typeof error === "object" && "code" in error && error.code === "ER_DUP_ENTRY") {
                json(res, 409, { message: "A product with this URL slug already exists." });
                return;
              }
              throw error;
            }
            return;
          }

          if (productMatch && req.method === "DELETE") {
            try {
              const [result] = await pool.execute("DELETE FROM products WHERE id = ?", [Number(productMatch[1])]);
              if (!(result as { affectedRows: number }).affectedRows) {
                json(res, 404, { message: "Product not found." });
                return;
              }
              json(res, 200, { message: "Product deleted." });
            } catch (error) {
              if (error && typeof error === "object" && "code" in error && error.code === "ER_ROW_IS_REFERENCED_2") {
                json(res, 409, { message: "This product is linked to other records and cannot be deleted yet." });
                return;
              }
              throw error;
            }
            return;
          }

          json(res, 404, { message: "Admin API route not found." });
        })().catch((error: unknown) => {
          console.error("Admin API error:", error instanceof Error ? error.message : "Unknown error");
          const message = error instanceof Error && /admin_users|unknown table|doesn't exist/i.test(error.message)
            ? "Database tables are missing. Run db/schema.mysql.sql in MySQL Workbench, then restart the dev server."
            : "The request could not be completed. Check the local database settings.";
          json(res, 500, { message });
        });
      });
    },
    closeBundle() {
      void pool.end();
    },
  };
}

export function adminConfigFromEnv(env: Record<string, string>) {
  return {
    host: env["MYSQL_HOST"] || "127.0.0.1",
    port: Number(env["MYSQL_PORT"] || "3306"),
    user: env["MYSQL_USER"] || "root",
    password: env["MYSQL_PASSWORD"] || "",
    database: env["MYSQL_DATABASE"] || "bkml_industries",
    adminEmail: env["ADMIN_EMAIL"]?.trim().toLowerCase() || "",
    adminPassword: env["ADMIN_PASSWORD"] || "",
    adminName: env["ADMIN_NAME"] || "BKML Admin",
  } satisfies Config;
}

