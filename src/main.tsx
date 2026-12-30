import { lazy, Suspense, useEffect, useLayoutEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, NavLink, useLocation, Routes, Route } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import { MotionConfig, motion } from "framer-motion";
import { meta, paths, nav, sectors, services, products } from "./content";
import { Quote, Inquiry, Form, Contacts } from "./shared";
import Preloader from "./Preloader";
import Home from "./Home";
import AdminPreview from "./AdminPreview";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/inter/index.css";
import "./site.css";
const Pages = lazy(() => import("./Pages")),
  Catalogue = lazy(() => import("./Catalogue"));
function Brand() {
  return (
    <Link className="brand" to="/">
      <img src="/bkml_logo.jpeg" alt="BKML Industries" />
    </Link>
  );
}
function App() {
  const { pathname, hash, key } = useLocation(),
    path = pathname.replace(/\/$/, "") || "/";
  const isAdminPreview = path.startsWith("/admin");
  const [request, increment] = useState(0);
  const [menu, toggle] = useState(false),
    [solid, scroll] = useState(false),
    [drop, expand] = useState(false),
    [subject, select] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const preloaderShown = useRef(false);
  const [showPreloader, setShowPreloader] = useState(false);
  useLayoutEffect(() => {
    if (path !== "/" || isAdminPreview || preloaderShown.current) return;
    try {
      if (window.sessionStorage.getItem("bkml-home-preloader-shown-v3")) {
        preloaderShown.current = true;
        return;
      }
      window.sessionStorage.setItem("bkml-home-preloader-shown-v3", "1");
    } catch {
      // The in-memory guard still prevents repeats when storage is unavailable.
    }
    preloaderShown.current = true;
    setShowPreloader(true);
  }, [isAdminPreview, path]);
  useLayoutEffect(() => {
    toggle(false);
    expand(false);
    dialog.current?.close();
    window.scrollTo({ top: 0, behavior: "instant" });
    const m = meta(path);
    document.title = m.title;
    document.querySelector("link[rel=canonical]")?.setAttribute("href", m.url);
    for (const [k, v] of Object.entries({ title: m.title, description: m.description, url: m.url }))
      document
        .querySelectorAll('[property="og:' + k + '"],meta[name="' + k + '"]')
        .forEach((el) => el.setAttribute("content", v));
    const script = document.querySelector('script[type="application/ld+json"]');
    if (script) script.textContent = JSON.stringify(m.schema);
  }, [key, path]);
  useEffect(() => {
    const update = () => scroll(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <Inquiry.Provider
      value={(s) => {
        toggle(false);
        increment((n) => n + 1);
        select(s);
        dialog.current?.showModal();
      }}
    >
      <header
        style={{ display: isAdminPreview ? "none" : undefined }}
        className={solid || menu ? "solid" : ""}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            toggle(false);
            expand(false);
          }
        }}
      >
        <Brand />
        <nav className={menu ? "open" : ""}>
          {nav.slice(0, 6).map((n, i) =>
            i !== 2 ? (
              <NavLink key={n} to={paths[i]!}>
                {n}
              </NavLink>
            ) : (
              <div
                key={n}
                className="dropdown"
                onMouseLeave={() => expand(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
                }}
              >
                <NavLink
                  to="/products"
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") expand(true);
                  }}
                >
                  Products
                </NavLink>
                <button
                  aria-label="Product menu"
                  aria-expanded={drop}
                  onClick={() => expand(!drop)}
                >
                  <ChevronDown size={15} />
                </button>
                {drop && (
                  <aside>
                    <Link to="/products">All products</Link>
                    {products.map((p) => (
                      <Link to={p.path} key={p.path}>
                        {p.name}
                      </Link>
                    ))}
                  </aside>
                )}
              </div>
            ),
          )}
        </nav>
        <Quote />
        <button
          className="burger"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <Suspense fallback={<main className="pad wrap">Loading…</main>}>
        <motion.main key={key} initial={{ opacity: 0.75 }} animate={{ opacity: 1 }}>
          <Routes>
            <Route path="/admin/*" element={<AdminPreview />} />
            <Route path="/" element={<Home />} />
            <Route path="/products/*" element={<Catalogue path={path} />} />
            <Route path="*" element={<Pages path={path} hash={hash} />} />
          </Routes>
        </motion.main>
      </Suspense>
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}
      <footer style={{ display: isAdminPreview ? "none" : undefined }}>
        <svg className="wave" viewBox="0 0 100 10" preserveAspectRatio="none">
          <path fill="#159e9c" d="M0 3Q25 12 55 5T100 2V10H0Z" />
          <path fill="#062d52" d="M0 4Q25 12 55 6T100 4V10H0Z" />
        </svg>
        <div className="wrap">
          <div className="between">
            <h2>Let's Build a Reliable Chemical Supply Partnership.</h2>
            <Link className="btn" to="/contact">
              Get in Touch <ArrowUpRight />
            </Link>
          </div>
          <div className="columns">
            <div>
              <Brand />
              <p>Industrial and specialty chemical supply from Maharashtra, India.</p>
            </div>
            {[nav.slice(0, 6), services.map((s) => s[0]), sectors.map((s) => s[0])].map(
              (list, i) => (
                <div key={i}>
                  <strong>{["Quick Links", "Our Services", "Industries"][i]}</strong>
                  {list.map((l, j) => (
                    <Link key={l} to={i ? paths[i + 2] + "#item" + j : paths[j]!}>
                      {l}
                    </Link>
                  ))}
                </div>
              ),
            )}
            <div>
              <strong>Contact Us</strong>
              <Contacts />
            </div>
          </div>
          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <small>
              Copyright © 2027 All Rights Reserved by BKML Industries. Designed by{" "}
              <a href="https://webakoof.com" target="_blank" rel="noreferrer">
                Webakoof
              </a>
              .
            </small>
          </div>
        </div>
      </footer>
      {!isAdminPreview && (
        <div className="site-floating-actions">
          <a
            className="whatsapp-float"
            href="https://wa.me/918600773509"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with BKML Industries on WhatsApp"
          >
            <img src="/whatsapp_icon.png" alt="" />
          </a>
          <button
            aria-label="Back to top"
            className="circle site-back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp />
          </button>
        </div>
      )}
      <dialog ref={dialog} onClose={() => select("")}>
        <div className="between">
          <h2>Request a Quote</h2>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <Form key={request} subject={subject} />
      </dialog>
    </Inquiry.Provider>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </BrowserRouter>,
);

document.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return;
  const btn = (event.target as Element).closest<HTMLElement>(".btn");
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  btn.style.setProperty("--dx", (event.clientX - rect.left - rect.width / 2) * 0.06 + "px");
  btn.style.setProperty("--dy", (event.clientY - rect.top - rect.height / 2) * 0.12 + "px");
});
