import { useState } from "react";
import { Link } from "react-router-dom";
import { LayoutGrid, List, Download } from "lucide-react";
import { Banner, Quote, Photo } from "./shared";
import { products, notes } from "./content";
type Product = (typeof products)[number];
function Lab() {
  return (
    <figure>
      <Photo id="hero-lab" alt="Illustrative laboratory glassware" />
      <figcaption>Illustration only · No product photograph</figcaption>
    </figure>
  );
}
function Links({ p }: { p: Product }) {
  return (
    <div className="actions">
      <Link className="product-card-link product-details-link" to={p.path}>
        View Details ↗
      </Link>
      <Quote subject={p.name} style="product-card-link product-quote-link" />
    </div>
  );
}
function Cards({ items }: { items: Product[] }) {
  return (
    <div className="cards">
      {items.map((p) => (
        <article key={p.path}>
          <Lab />
          <div>
            <h3>
              <Link to={p.path}>{p.name}</Link>
            </h3>
            <p>{p.standard}</p>
            <strong>CAS {p.cas}</strong>
            <Links p={p} />
          </div>
        </article>
      ))}
    </div>
  );
}
export default function Catalogue({ path }: { path: string }) {
  const [search, query] = useState(""),
    [category, filter] = useState(""),
    [table, toggle] = useState(false);
  const product = products.find((p) => p.path === path);
  if (product) {
    const p = product;
    return (
      <>
        <Banner title={p.name} detail id="hero-lab" />
        <div className="wrap">
          <section className="pair pad">
            <Lab />
            <div>
              <div className="eyebrow">Product overview</div>
              <h2>{p.standard}</h2>
              <strong>CAS {p.cas}</strong>
              <p>{p.note}</p>
              {["Technical specifications", "Applications", "Packaging information"].map(
                (title) => (
                  <details key={title}>
                    <summary>{title}</summary>
                    <p>Available upon request.</p>
                  </details>
                ),
              )}
              <Quote subject={p.name} />
            </div>
          </section>
          <h2>Related Products</h2>
          <Cards
            items={products
              .filter((x) => x !== p)
              .sort((a, b) => Number(b.group === p.group) - Number(a.group === p.group))
              .slice(0, 3)}
          />
        </div>
      </>
    );
  }
  const items = products.filter(
    (p) =>
      (!category || p.group === category) &&
      [p.name, p.standard, p.cas].some((v) =>
        v.toLowerCase().includes(search.trim().toLowerCase()),
      ),
  );
  return (
    <>
      <Banner title="Product Catalogue" id="hero-lab" />
      <section className="wrap pad">
        <div className="between">
          <input
            type="search"
            placeholder="Search by name or CAS number"
            aria-label="Search products"
            onChange={(e) => query(e.target.value)}
          />
          <select aria-label="Category" onChange={(e) => filter(e.target.value)}>
            <option value="">All categories</option>
            {Array.from(new Set(products.map((p) => p.group))).map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <a className="textlink" href="/BKML.pdf" download>
            <Download />
            Download Company Brochure
          </a>
        </div>
        <div className="actions my-8">
          <strong className="mr-auto">{items.length} products</strong>
          <button aria-label="Grid" aria-pressed={!table} onClick={() => toggle(false)}>
            <LayoutGrid />
          </button>
          <button aria-label="Table" aria-pressed={table} onClick={() => toggle(true)}>
            <List />
          </button>
        </div>
        {!items.length ? (
          <p>No matches. Try another name, CAS number or category.</p>
        ) : table ? (
          <div className="overflow-auto">
            <table>
              <thead>
                <tr>
                  {["Product", "Standard chemical name", "CAS number", "Inquiries"].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((p) => (
                  <tr key={p.path}>
                    <td>{p.name}</td>
                    <td>{p.standard}</td>
                    <td>{p.cas}</td>
                    <td>
                      <Links p={p} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Cards items={items} />
        )}
        <h3 className="mt-10">Catalogue notes</h3>
        {notes.map((n) => (
          <p key={n}>{n}</p>
        ))}
      </section>
    </>
  );
}
