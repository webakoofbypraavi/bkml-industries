import { useLayoutEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Banner, Form, Contacts, maps, Photo, Quote } from "./shared";
import { paths, nav, sectors, services, mapLocationUrl } from "./content";

function IndustryExplorer({ hash }: { hash: string }) {
  const hashIndex = Number(hash.match(/^#item(\d+)$/)?.[1]);
  const [active, setActive] = useState(
    Number.isInteger(hashIndex) && hashIndex >= 0 && hashIndex < sectors.length ? hashIndex : 0,
  );
  const [title, text, image] = sectors[active]!;
  const needs = [
    ["Intermediates", "Solvents", "Reagents"],
    ["Regular supply", "Bulk orders", "Schedule coordination"],
    ["Industrial chemicals", "Specialty chemicals", "Supply coordination"],
    ["Reagents", "Solvents", "Enzymes"],
  ][active]!;

  return (
    <section className="wrap pad industry-explorer-section" aria-labelledby="industry-explorer-heading">
      <div className="eyebrow">Industries we serve</div>
      <h2 id="industry-explorer-heading">Chemical supply, shaped around your sector</h2>
      <div className="industry-explorer">
        <div className="industry-selector" role="group" aria-label="Choose an industry">
          {sectors.map(([sector], index) => (
            <button
              key={sector}
              id={`item${index}`}
              type="button"
              aria-pressed={active === index}
              className={active === index ? "active" : ""}
              onClick={() => setActive(index)}
            >
              <span>0{index + 1}</span>
              {sector}
              <ArrowUpRight aria-hidden="true" />
            </button>
          ))}
        </div>
        <article className="industry-feature" id="industry-feature-panel" aria-live="polite">
          <div className="industry-feature-copy">
            <div className="industry-feature-kicker">Sector 0{active + 1} / 0{sectors.length}</div>
            <h3>{title}</h3>
            <p>{text}</p>
            <div className="industry-needs" aria-label="Supply focus">
              {needs.map((need) => <span key={need}>{need}</span>)}
            </div>
            <div className="actions">
              <Quote subject={title} children="Industry Inquiry" />
              <Link className="industry-catalogue-link" to="/products">
                Product Catalogue <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
          <div className="industry-feature-photo">
            <Photo id={image} alt={`${title} facility`} />
          </div>
        </article>
      </div>
    </section>
  );
}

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
          <section className="wrap pad pair reveal company-overview" aria-labelledby="company-overview-heading">
            <div>
              <div className="eyebrow">About BKML Industries</div>
              <h2 id="company-overview-heading">A dependable partner for chemical supply</h2>
              <p>
                BKML Industries supplies industrial and specialty chemicals for pharmaceutical,
                agrochemical, chemical manufacturing and research businesses. Based in Tasawade MIDC,
                Satara, Maharashtra, we work with customers on their regular, customised and bulk
                supply requirements.
              </p>
              <p>
                Our catalogue includes intermediates, solvents, reagents, amines, bases and enzymes.
                We coordinate sourcing through approved manufacturers and focus on consistent
                quality, transparent dealings, competitive pricing and dependable delivery.
              </p>
              <p>
                From product availability to dispatch coordination, our team works to make chemical
                procurement clear and reliable for production and research needs.
              </p>
              <Link className="textlink" to="/products">Explore our products ↗</Link>
            </div>
            <Photo id="industry-manufacturing" alt="Industrial chemical manufacturing facility" />
          </section>
          <section className="wrap pad founder-profile reveal" aria-labelledby="founder-heading">
            <div className="eyebrow">Leadership</div>
            <h2 id="founder-heading">Founder Profile</h2>
            <div className="founder-profile-card">
              <img
                className="founder-photo"
                src="/BKML%20Founder.png"
                alt="Er. Ajinkya Mane, Founder and Executive Director of BKML Industries"
                loading="lazy"
              />
              <div className="founder-profile-copy">
                <h3>Er. Ajinkya Mane</h3>
                <p className="founder-role">Founder &amp; Executive Director, BKML Industries</p>
                <p>
                  Er. Ajinkya Mane leads BKML Industries, an emerging company focused on specialty
                  chemicals, chemical trading, industrial raw materials, chemical recovery and
                  sustainable industrial solutions. With a B.E. in Mechanical Engineering and
                  postgraduate learning in Chemical Engineering, he brings technical understanding,
                  entrepreneurial thinking and business development experience to the company.
                </p>
                <div className="founder-focus">
                  <span>Specialty chemical supply</span>
                  <span>Industrial procurement</span>
                  <span>Chemical recovery</span>
                  <span>Sustainable solutions</span>
                </div>
                <a className="textlink" href="/BKML_Founder_Profile_Brochure.pdf" target="_blank" rel="noreferrer">
                  View Founder Profile Brochure ↗
                </a>
              </div>
            </div>
          </section>
          <section className="tint vision-mission-section" aria-labelledby="vision-mission-heading">
            <div className="wrap pad">
              <div className="eyebrow">Our direction</div>
              <h2 id="vision-mission-heading">Vision &amp; Mission</h2>
              <div className="vision-mission-grid">
                <article>
                  <span className="vision-mission-label">Our Vision</span>
                  <h3>To build lasting trust through better chemical solutions.</h3>
                  <p>
                    To grow BKML Industries into a trusted chemical solutions company through
                    quality, reliability, strong customer relationships, operational excellence and
                    sustainable industrial practices.
                  </p>
                </article>
                <article>
                  <span className="vision-mission-label">Our Mission</span>
                  <h3>Dependable supply, transparent partnerships.</h3>
                  <p>
                    To supply quality industrial and specialty chemicals from trusted manufacturers,
                    with transparent dealings, competitive pricing and timely delivery tailored to
                    our customers’ requirements.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </>
      )}
      {(i === 3 || i === 4) && (
        <div className={i === 4 ? "industry-page" : "wrap"}>
          {i === 4 ? (
            <IndustryExplorer key={hash} hash={hash} />
          ) : (
            services.map(([title, text, id], j) => (
              <section className="pair alternating pad reveal" key={title} id={"item" + j}>
                <Photo id={id} alt={title + " illustration"} />
                <div>
                  <div className="eyebrow">0{j + 1} / {nav[i]}</div>
                  <h2>{title}</h2>
                  <p>{text}</p>
                  <div className="actions">
                    <Quote subject={title} children="Request a Quote" />
                    <Link className="textlink" to="/products">Product Catalogue ↗</Link>
                  </div>
                </div>
              </section>
            ))
          )}
        </div>
      )}
      {i === 5 && (
        <div className="wrap">
          <section className="pair pad">
            <div>
              <h2>BKML Industries</h2>
              <Contacts includeWebsite sequence="contact" />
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
          <a className="textlink map-open-link" href={mapLocationUrl} target="_blank" rel="noreferrer">
            Open the pinned location in Google Maps ↗
          </a>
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
