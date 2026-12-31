import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import { Banner, Quote, Photo } from "./shared";
import { products } from "./content";
import { agreedPacking, productDetails, productSummaries } from "./product-details";
type Product = {
  name: string;
  standard: string;
  cas: string;
  group: string;
  path: string;
  image?: string | undefined;
  short_description?: string | null;
  chemical_formula?: string | null;
  molecular_weight?: string | null;
  specifications?: string | null;
  applications?: string | null;
  packaging?: string | null;
  image_alt?: string | null;
  tds_url?: string | null;
  sds_url?: string | null;
};
type CatalogueRow = {
  name: string;
  slug: string;
  alternate_name: string | null;
  cas_number: string | null;
  category_name: string | null;
  image_url: string | null;
  short_description: string | null;
  chemical_formula: string | null;
  molecular_weight: string | null;
  specifications: string | null;
  applications: string | null;
  packaging: string | null;
  image_alt: string | null;
  tds_url: string | null;
  sds_url: string | null;
};
function Lab({ p, clickable = false }: { p: Product; clickable?: boolean }) {
  const variableComposition = [
    "Xylene",
    "Tetra Hydro Phthalic Anhydride (THPA)",
    "Methyltetra Hydro Phthalic Anhydride (MTHPA)",
    "Hexahydro Phthalic Anhydride (HHPA)",
    "Spent Sulphuric Acid",
    "Distilled Solvent",
  ].includes(p.name);
  const image = p.image ? (
    <img
      className="catalogue-product-image"
      src={p.image}
      alt={
        p.image_alt ||
        (variableComposition
          ? `${p.name} product reference image; confirm exact grade and composition`
          : `${p.name} (${p.standard}) chemical structure illustration`)
      }
      loading="lazy"
    />
  ) : (
    <Photo id="hero-lab" alt="Illustrative laboratory glassware" />
  );
  return (
    <figure>
      {clickable ? <Link className="catalogue-image-link" to={p.path} aria-label={`View ${p.name} product details`}>{image}</Link> : image}
      {!p.image && <figcaption>Illustration only · No product photograph</figcaption>}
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
          <Lab p={p} clickable />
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
    [category, filter] = useState("");
  const [catalogue, setCatalogue] = useState<Product[]>(products);
  useEffect(() => {
    let active = true;
    fetch("/api/catalogue")
      .then(async (response) => {
        if (!response.ok) throw new Error("Database catalogue unavailable.");
        return (await response.json()) as { products: CatalogueRow[] };
      })
      .then(({ products: rows }) => {
        if (!active) return;
        setCatalogue(
          rows.map((row) => ({
            name: row.name,
            standard: row.alternate_name || row.name,
            cas: row.cas_number || "N/A",
            group: row.category_name || "Other",
            path: "/products/" + row.slug,
            image: row.image_url || undefined,
            short_description: row.short_description,
            chemical_formula: row.chemical_formula,
            molecular_weight: row.molecular_weight,
            specifications: row.specifications,
            applications: row.applications,
            packaging: row.packaging,
            image_alt: row.image_alt,
            tds_url: row.tds_url,
            sds_url: row.sds_url,
          })),
        );
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);
  const product = catalogue.find((p) => p.path === path);
  if (product) {
    const p = product;
    const details = productDetails[p.name] ?? {
      synonyms: [],
      formula: "",
      molecularWeight: "",
      description: "",
      specifications: [],
      applications: [],
      sources: [],
      confirmation: "",
    };
    const specificationRows = p.specifications
      ? p.specifications
          .split(/\r?\n/)
          .filter(Boolean)
          .map((line, index) => {
            const separator = line.indexOf(": ");
            return separator < 0
              ? ["Specification " + (index + 1), line]
              : [line.slice(0, separator), line.slice(separator + 2)];
          })
      : details.specifications;
    const applications = p.applications
      ? p.applications.split(/\r?\n/).filter(Boolean)
      : details.applications.slice(0, 3);
    return (
      <>
        <Banner title={p.name} detail id="hero-lab" />
        <div className="wrap">
          <section className="pair pad">
            <Lab p={p} />
            <div>
              <div className="eyebrow">Product overview</div>
              <h2>{p.standard}</h2>
              <dl className="product-identity">
                <div>
                  <dt>CAS number</dt>
                  <dd>{p.cas}</dd>
                </div>
                <div>
                  <dt>Molecular formula</dt>
                  <dd>{p.chemical_formula || details.formula || "Available on request"}</dd>
                </div>
                <div>
                  <dt>Molecular weight</dt>
                  <dd>{p.molecular_weight || details.molecularWeight || "Available on request"}</dd>
                </div>
              </dl>
              <p className="product-description">
                {p.short_description ||
                  productSummaries[p.name] ||
                  "Contact BKML Industries for product information and availability."}
              </p>
              <details>
                <summary>Technical Specifications</summary>
                <div className="product-spec-table-wrap">
                  <table className="product-spec-table">
                    <tbody>
                      {specificationRows.map(([label, value]) => (
                        <tr key={label}>
                          <th scope="row">{label}</th>
                          <td>{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
              <details>
                <summary>Applications</summary>
                <ul className="product-application-list">
                  {applications.map((application) => (
                    <li key={application}>{application}</li>
                  ))}
                </ul>
              </details>
              <details>
                <summary>Packaging Information</summary>
                <p>{p.packaging || agreedPacking}</p>
              </details>
              <section className="product-documents" aria-label="Product documents">
                <h3>Product Documents</h3>
                <p>Request current product documents from our team.</p>
                <div className="product-document-actions">
                  {[
                    ["TDS", p.tds_url],
                    ["SDS", p.sds_url],
                    ["COA", null],
                  ].map(([document, url]) =>
                    url ? (
                      <a
                        className="product-document-request"
                        href={url}
                        key={document}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View {document}
                      </a>
                    ) : (
                      <Quote
                        key={document}
                        subject={p.name}
                        message={`Request document: ${document} for ${p.name}.`}
                        children={`Request ${document}`}
                        style="product-document-request"
                      />
                    ),
                  )}
                </div>
              </section>
              <Quote subject={p.name} />
            </div>
          </section>
          <h2>Related Products</h2>
          <Cards
            items={catalogue
              .filter((x) => x.path !== p.path)
              .sort((a, b) => Number(b.group === p.group) - Number(a.group === p.group))
              .slice(0, 3)}
          />
        </div>
      </>
    );
  }
  const term = search
    .trim()
    .toLowerCase()
    .replace(/^cas\s*/, "");
  const items = catalogue.filter(
    (p) =>
      (!category || p.group === category) &&
      [p.name, p.standard, p.cas].some((v) => v.toLowerCase().includes(term)),
  );
  return (
    <>
      <Banner title="Product Catalogue" id="hero-lab" />
      <section className="wrap pad">
        <div className="catalogue-controls">
          <input
            type="search"
            placeholder="Search by name or CAS number"
            aria-label="Search products"
            onChange={(e) => query(e.target.value)}
          />
          <select aria-label="Category" onChange={(e) => filter(e.target.value)}>
            <option value="">All categories</option>
            {Array.from(new Set(catalogue.map((p) => p.group))).map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <a className="textlink" href="/BKML.pdf" download>
            <Download />
            Download Company Brochure
          </a>
        </div>
        <div className="catalogue-count">
          <strong>{items.length} products</strong>
        </div>
        {!items.length ? (
          <p>No matches. Try another name, CAS number or category.</p>
        ) : (
          <Cards items={items} />
        )}
      </section>
    </>
  );
}
