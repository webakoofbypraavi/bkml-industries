import { rows } from "./data";
export const nav = [
  "Home",
  "About Us",
  "Products",
  "Services",
  "Industries",
  "Contact Us",
  "Privacy Policy",
  "Terms of Use",
];
export const paths = [
  "/",
  "/about",
  "/products",
  "/services",
  "/industries",
  "/contact",
  "/privacy",
  "/terms",
];
export const email = "bd@bkmlindustries.com",
  address =
    "Office No. 4, Plot No. P-4, Tasawade MIDC, Tal-Karad, Dist. Satara, Maharashtra – 415109.",
  phones = ["+91 8600773509", "+91 8999614512"];
export const services = [
  [
    "Industrial & Specialty Chemical Supply",
    "We supply intermediates, solvents, reagents, amines and bases for pharmaceutical, agrochemical and chemical industries.",
    "hero-lab",
  ],
  [
    "Bulk Supply & Industry Support",
    "We coordinate bulk orders and regular supply for production and research teams. Share your required quantities and delivery schedule.",
    "industry-manufacturing",
  ],
  [
    "Logistics & Timely Delivery",
    "We coordinate safe packing, dispatch and timely delivery to your location.",
    "hero-logistics",
  ],
] as const;
export const sectors = [
  [
    "Pharmaceutical Industry",
    "Source intermediates, solvents and reagents for your pharmaceutical business. Ask us to check your required grade and specification.",
    "industry-pharma",
  ],
  [
    "Agrochemical Industry",
    "Plan regular or bulk chemical orders around your agrochemical production schedule.",
    "industry-agro",
  ],
  [
    "Chemical Manufacturing",
    "Coordinate industrial and specialty chemical supply with your production requirements and delivery location.",
    "industry-manufacturing",
  ],
  [
    "Research & Development",
    "Share your research requirements for reagents, solvents and enzymes. We can check availability with our suppliers.",
    "industry-research",
  ],
] as const;
export const notes = [
  "Verify the MTHPA CAS number for the specific grade.",
  "PEG 200 and PEG 400 may share a CAS number depending on manufacturer and specification.",
  "Spent Sulphuric Acid uses the CAS number of sulfuric acid.",
  "Distilled Solvent is a generic term. No CAS number applies as listed.",
];
export const products = rows.map((r) => {
  const name = r[0]!,
    standard = r[1]!,
    cas = r[2]!.replaceAll("*", "");
  const group = ["Imidazole", "Xylidine", "Anhydride", "PEG", "Acid", "Trioxane", "Solvent"].find(
    (g) => name.includes(g),
  )!;
  return {
    name,
    standard,
    cas,
    group,
    path: "/products/" + name.toLowerCase().replace(/[(),]/g, "").replaceAll(" ", "-"),
    note: notes[["MTHPA", "PEG", "Spent", "Distilled"].findIndex((g) => name.includes(g))],
  };
});
export const site = "https://bkmlindustries.com";
export const mapLocationUrl = "https://share.google/iOOpnVEmdEnuhwgtm";
export function meta(path: string) {
  const p = products.find((p) => p.path === path),
    i = paths.indexOf(path),
    label = p?.name || nav[i] || "Page unavailable";
  const description = p
    ? p.standard +
      " • " +
      (p.cas === "N/A" ? "Generic solvent listing" : "CAS " + p.cas) +
      ". " +
      (p.note || "") +
      " Request a supply quote from BKML Industries."
    : [
        "Industrial and specialty chemical supply for pharmaceutical, agrochemical, manufacturing and research teams in India.",
        "Learn how BKML Industries coordinates sourcing and delivery from Satara, Maharashtra.",
        "Search our industrial and specialty chemical catalogue by name or CAS number and request a quote.",
        "Explore chemical sourcing, bulk supply, packing and dispatch coordination.",
        "Explore the four industries served by BKML Industries, from pharmaceuticals to R&D.",
        "Contact our Satara office for product availability, pricing and delivery enquiries.",
        "Draft privacy policy for business inquiries to BKML Industries.",
        "Draft terms for using the BKML Industries website and chemical catalogue.",
      ][i] || label;
  const crumbs = ["Home", ...(p ? ["Products"] : []), ...(i === 0 ? [] : [label])];
  const url = site + path;
  return {
    title: (i === 0 ? "Industrial & Specialty Chemical Supplier" : label) + " | BKML Industries",
    description,
    url,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          name: "BKML Industries",
          url: site,
          email,
          telephone: phones,
          address,
          logo: site + "/bkml_logo_transparent.png",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((name, j) => ({
            "@type": "ListItem",
            position: j + 1,
            name,
            item: j === 0 ? site + "/" : name === "Products" ? site + "/products" : url,
          })),
        },
        ...(p
          ? [{ "@type": "Product", name: p.name, alternateName: p.standard, url, description }]
          : []),
      ],
    },
  };
}
