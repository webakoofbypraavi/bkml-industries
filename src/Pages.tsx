import { useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { Banner, Form, Contacts, maps, Photo, Quote } from "./shared";
import { paths, nav, sectors, services } from "./content";
import { Introduction } from "./Home";
export default function Pages({ path, hash }: { path: string; hash: string }) {
  const i = paths.indexOf(path);
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, [hash]);
  return (
    <>
      <Banner
        title={nav[i] || "Page unavailable"}
        id={i === 3 ? "hero-logistics" : i === 4 ? "industry-agro" : "hero-plant"}
      />
      {i === 1 && (
        <>
          <Introduction />
          <div className="wrap reveal">
            <h2>Industries We Serve</h2>
            {sectors.map(([s], j) => (
              <Link key={s} className="textlink block" to={"/industries#item" + j}>
                {s} ↗
              </Link>
            ))}
          </div>
        </>
      )}
      {(i === 3 || i === 4) && (
        <div className="wrap">
          {(i === 3 ? services : sectors).map(([title, text, id], j) => (
            <section className="pair alternating pad reveal" key={title} id={"item" + j}>
              <Photo id={id} alt={title + " illustration"} />
              <div>
                <div className="eyebrow">
                  0{j + 1} / {nav[i]}
                </div>
                <h2>{title}</h2>
                <p>{text}</p>
                <div className="actions">
                  <Quote
                    subject={title}
                    children={i === 3 ? "Request a Quote" : "Industry Inquiry"}
                  />
                  <Link className="textlink" to="/products">
                    Product Catalogue ↗
                  </Link>
                </div>
              </div>
            </section>
          ))}
          {i === 3 && (
            <section className="tint pad px-8">
              <h2>Supply Coordination</h2>
              <p>Illustrative workflow pending client confirmation</p>
              <strong>
                Customer Requirement → Product Sourcing → Order Coordination → Packing & Dispatch →
                Delivery
              </strong>
            </section>
          )}
        </div>
      )}
      {i === 5 && (
        <div className="wrap">
          <section className="pair pad">
            <div>
              <h2>BKML Industries</h2>
              <Contacts />
            </div>
            <div>
              <h2>Send an Inquiry</h2>
              <Form />
            </div>
          </section>
          <iframe
            title="Tasawade MIDC office address"
            loading="lazy"
            width="100%"
            height="380"
            src={maps + "&output=embed"}
          />
        </div>
      )}
      {i >= 6 && (
        <section className="wrap pad">
          <div className="eyebrow">Draft pending client approval</div>
          {(i === 6
            ? [
                [
                  "Information you share",
                  "Your name, company, contact details, delivery location and supply requirements help BKML Industries respond to inquiries and coordinate orders. Please avoid sending sensitive personal information.",
                ],
                [
                  "Email and maps",
                  "Opening a draft transfers the form details to your email application. You choose when to send. The contact page embeds Google Maps, which may receive device and network information.",
                ],
                [
                  "Your requests",
                  "Contact us to ask about access, correction, deletion or withdrawal of consent for your inquiry information.",
                ],
              ]
            : [
                [
                  "Catalogue information",
                  "This website provides general business information. Confirm grades, identifiers, availability and documentation with BKML Industries before ordering. Photographs illustrate industry settings and products.",
                ],
                [
                  "Quotes and orders",
                  "Inquiry submissions do not constitute purchase orders. Pricing, specifications, packaging and delivery terms require separate written confirmation.",
                ],
                [
                  "External services",
                  "Third-party websites and map services have their own terms and policies.",
                ],
              ]
          ).map(([title, copy]) => (
            <article className="mt-10 max-w-3xl" key={title}>
              <h2>{title}</h2>
              <p>{copy}</p>
            </article>
          ))}
          <Contacts />
        </section>
      )}
      {i < 0 && (
        <Link className="btn" to="/">
          Return Home
        </Link>
      )}
    </>
  );
}
