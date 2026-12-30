import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { paths, products, site, meta } from "./src/content";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { adminApi, adminConfigFromEnv } from "./src/admin-api";
import { loadEnv } from "vite";
const routes = [...paths, ...products.map((p) => p.path)];
function render(html: string, path: string) {
  const { title, description, url, schema } = meta(path);
  return html.replace(
    "<!--metadata-->",
    `<title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${site}/hero-plant1920.webp"><script type="application/ld+json">${JSON.stringify(schema)}</script>`,
  );
}
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
  build: {
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: "scroll", test: /node_modules[\\/]gsap/ }] } },
    },
  },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [
    adminApi(adminConfigFromEnv(env)),
    react(),
    tailwind(),
    {
      name: "bkml-pages",
      transformIndexHtml(html, ctx) {
        return ctx.server ? render(html, routes.includes(ctx.path) ? ctx.path : "/") : html;
      },
      writeBundle() {
        const html = readFileSync("dist/index.html", "utf8");
        for (const path of routes) {
          mkdirSync("dist" + path, { recursive: true });
          writeFileSync("dist" + path + "/index.html", render(html, path));
        }
        writeFileSync(
          "dist/sitemap.xml",
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            routes.map((path) => "<url><loc>" + site + path + "</loc></url>").join("") +
            "</urlset>",
        );
      },
    },
  ],
  };
});
