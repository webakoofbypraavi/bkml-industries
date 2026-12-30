import { Molecule } from "./Molecule";
import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  Tags,
} from "lucide-react";
import { Photo, Quote } from "./shared";
import { services, sectors } from "./content";
import { intro } from "./data";
gsap.registerPlugin(ScrollTrigger);
const slides = [
  [
    "hero-plant",
    "Reliable Chemical|Supply for Your|Business",
    "Delivering quality industrial and specialty chemicals with competitive pricing and dependable supply.",
    "Explore Products",
    "Industrial chemical plant at sunset",
  ],
  [
    "hero-lab",
    "Quality Chemicals.|Reliable Solutions",
    "Supporting pharmaceutical, agrochemical, chemical manufacturing and research industries with trusted chemical solutions.",
    "Discover Our Products",
    "Laboratory glassware",
  ],
  [
    "hero-logistics",
    "Dependable Supply.|Timely Delivery",
    "Reliable coordination for bulk chemical requirements, safe packing and timely dispatch.",
    "Explore Our Services",
    "Industrial chemical transport",
  ],
] as const;
function Hero() {
  const reduced = useReducedMotion();
  const [i, choose] = useState(0);
  const [, headline, body, cta] = slides[i]!;
  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => choose((i + 1) % 3), 5000);
    return () => clearTimeout(t);
  }, [reduced, i]);
  function go(j: number) {
    choose((j + 3) % 3);
  }
  return (
    <section
      className="hero"
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--tiltX",
          ((e.clientY - box.top) / box.height - 0.5) * -26 + "deg",
        );
        e.currentTarget.style.setProperty("--tiltY", (e.clientX / box.width - 0.5) * 36 + "deg");
      }}
      aria-label="Chemical supply highlights"
    >
      <div className="scene">
        {slides.map(([id, , , , alt], j) => (
          <div key={id} className={i === j ? "visible" : ""} aria-hidden={i !== j}>
            <Photo id={id} eager={j === 0} alt={alt} />
          </div>
        ))}
      </div>
      <Molecule scene={i} paused={!!reduced} />
      <div className="wrap heroCopy">
        <div className="eyebrow">Chemicals for a Brighter Tomorrow</div>
        <div key={i}>
          <h1>
            {headline.split("|").map((line, k) => (
              <span key={line}>
                {line.split(" ").map((word, j) => (
                  <motion.b
                    key={j}
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: reduced ? 0 : k * 0.14 + j * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}{" "}
                  </motion.b>
                ))}
              </span>
            ))}
          </h1>
          <p>{body}</p>
          <div className="actions">
            <Link to={i === 2 ? "/services" : "/products"} className="btn">
              {cta}
              <ArrowRight size={19} />
            </Link>
            {i === 0 ? (
              <Quote style="btn ghost" />
            ) : (
              <Link className="btn ghost" to={i === 1 ? "/services" : "/contact"}>
                {i === 1 ? "Our Services" : "Contact Us"}
                <ArrowUpRight />
              </Link>
            )}
          </div>
        </div>
      </div>
      <div className="controls wrap">
        <a href="#intro" className="explore">
          <ArrowDown />
          Scroll to Explore
        </a>
        <div className="chapters">
          {slides.map(([id], j) => (
            <button key={id} aria-current={i === j} onClick={() => go(j)}>
              <small>0{j + 1}</small>
              {["Supply", "Specialty", "Logistics"][j]}
              {i === j && <i />}
            </button>
          ))}
        </div>
        <button className="circle" aria-label="Previous" onClick={() => go(i - 1)}>
          <ArrowLeft />
        </button>
        <button className="circle" aria-label="Next" onClick={() => go(i + 1)}>
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}
export function Introduction({ showApproach = true }: { showApproach?: boolean }) {
  return (
    <>
      <section id="intro" className="wrap pad pair reveal">
        <div>
          <div className="eyebrow">About BKML Industries</div>
          <h2>Chemicals for a Brighter Tomorrow</h2>
          <div className="about-copy">
            {intro.split(/\n{2,}/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {location.pathname === "/" && (
            <Link className="textlink" to="/about">
              Know More About Us <ArrowRight />
            </Link>
          )}
        </div>
        <picture>
          <img
            src="/about_lab.png"
            alt="Scientist examining a chemical sample in a laboratory"
            loading="lazy"
          />
        </picture>
      </section>
      {showApproach && <section id="why-bkml" className="wrap pad reveal">
        <div className="eyebrow">Our business approach</div>
        <h2>Why Choose BKML Industries</h2>
        <div className="features">
          {[ShieldCheck, Tags, Truck].map((Icon, i) => (
            <article key={i}>
              <div className="feature-card-top">
                <span className="feature-number">0{i + 1}</span>
                <span className="feature-icon"><Icon /></span>
              </div>
              <h3>{["Quality Products", "Competitive Pricing", "Timely Delivery"][i]}</h3>
              <p>
                {
                  [
                    "Trusted sourcing from approved manufacturers.",
                    "Transparent dealings for regular and customised requirements.",
                    "Customer-focused supply coordination from order to dispatch.",
                  ][i]
                }
              </p>
            </article>
          ))}
        </div>
      </section>}
    </>
  );
}
function Stories() {
  const ref = useRef(null),
    [n, set] = useState(0);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top top",
        end: "+=220%",
        pin: true,
        onUpdate: (s) => set(Math.min(3, Math.floor(s.progress * 4))),
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={ref} className="stories">
      {sectors.map(([title, text, id], i) => (
        <article className={i === n ? "current" : ""} key={id}>
          <Photo id={id} alt={title + " illustration"} />
          <div>
            <div className="eyebrow">Industries We Serve</div>
            <h2>{title}</h2>
            <p>{text}</p>
            <Link className="textlink" to={"/industries#item" + i}>
              Explore Industry <ArrowUpRight />
            </Link>
            <strong>0{i + 1} / 04</strong>
          </div>
        </article>
      ))}
    </section>
  );
}
const customers = [
  ["Huntsman", "/huntsman.png"],
  ["Aditya Birla", "/Aditya_Birla_Grop.webp"],
  ["HÜTTENES-ALBERTUS", "/HA group.png"],
  ["Atul Ltd.", "/atul ltd.png"],
  ["Basant Agro", "/basantagro.webp"],
  ["Shree Agro", "/logoo.png"],
] as const;

function Customers() {
  return (
    <section className="customers-section pad" aria-labelledby="customers-heading">
      <div className="wrap reveal">
        <div className="eyebrow">Built on trusted partnerships</div>
        <h2 id="customers-heading">Our Customers</h2>
        <p className="customers-subtitle">
          Trusted by leading companies across the chemical and industrial sectors.
        </p>
      </div>
      <div className="customer-marquee" role="region" aria-label="Our customers">
        <div className="customer-track">
          {[0, 1].map((copy) => (
            <div className="customer-group" key={copy} aria-hidden={copy === 1}>
              {customers.map(([name, src]) => (
                <div className="customer-logo" key={name}>
                  <img src={src} alt={copy === 0 ? name : ""} loading="lazy" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function Home() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const exit = gsap.timeline({
        defaults: { duration: 1, ease: "none" },
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      exit
        .to(".scene", { yPercent: 22, scale: 1.19 }, 0)
        // Individual transform properties keep pointer tilt and scene rotation independent.
        .fromTo(
          ".hero .model",
          { "--turn": "0deg", "--lift": "0%" },
          { "--turn": "54deg", "--lift": "-32%", duration: 0.72 },
          0,
        )
        .to(".heroCopy", { yPercent: -12, duration: 0.75 }, 0)
        .to(
          ".hero",
          {
            borderBottomLeftRadius: "50% 5svh",
            borderBottomRightRadius: "50% 5svh",
            duration: 0.65,
          },
          0,
        );
    });
    return () => mm.revert();
  }, []);
  return (
    <>
      <Hero />
      <Introduction />
      <section className="tint home-services-section">
        <div className="wrap pad reveal">
          <div className="eyebrow">How we help</div>
          <h2>Our Services</h2>
          <div className="tiles">
            {services.map(([title, text, id], j) => (
              <Link to={"/services#item" + j} key={id}>
                <Photo id={id} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <span className="circle">
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Stories />
      <Customers />
    </>
  );
}
