import { lazy, Suspense, useEffect, useLayoutEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  NavLink,
  useLocation,
  useNavigate,
  Routes,
  Route,
} from "react-router-dom";
import { ArrowUp, ArrowUpRight, Menu, X, ChevronDown, Search } from "lucide-react";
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
      <img src="/bkml_logo_transparent.png" alt="BKML Industries" />
    </Link>
  );
}
function App() {
  const { pathname, hash, key } = useLocation(),
    path = pathname.replace(/\/$/, "") || "/";
  const navigate = useNavigate();
  const isAdminPreview = path.startsWith("/admin");
  const [request, increment] = useState(0);
  const [menu, toggle] = useState(false),
    [solid, scroll] = useState(false),
    [drop, expand] = useState(false),
    [searchOpen, setSearchOpen] = useState(false),
    [searchQuery, setSearchQuery] = useState(""),
    [subject, select] = useState("");
  const [requestNote, setRequestNote] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const navMenu = useRef<HTMLElement>(null);
  const menuWasOpen = useRef(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const preloaderShown = useRef(false);
  const [showPreloader, setShowPreloader] = useState(false);
  useLayoutEffect(() => {
    if (path !== "/" || isAdminPreview || preloaderShown.current) return;
    try {
      if (window.sessionStorage.getItem("bkml-home-preloader-shown-v4")) {
        preloaderShown.current = true;
        return;
      }
      window.sessionStorage.setItem("bkml-home-preloader-shown-v4", "1");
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
  useLayoutEffect(() => {
    if (menu) {
      navMenu.current?.querySelector<HTMLElement>("a, button")?.focus();
    } else if (menuWasOpen.current) {
      menuToggle.current?.focus();
    }
    menuWasOpen.current = menu;
  }, [menu]);
  useEffect(() => {
    const update = () => scroll(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
    else setSearchQuery("");
  }, [searchOpen]);
  const searchMatches = searchQuery.trim()
    ? products
        .filter((product) =>
          [product.name, product.standard, product.cas].some((value) =>
            value.toLowerCase().includes(searchQuery.trim().toLowerCase()),
          ),
        )
        .slice(0, 6)
    : [];
  return (
    <Inquiry.Provider
      value={(s, message) => {
        toggle(false);
        increment((n) => n + 1);
        select(s);
        setRequestNote(message || "");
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
            setSearchOpen(false);
          }
        }}
      >
        <Brand />
        <nav className={menu ? "open" : ""} aria-label="Main navigation" ref={navMenu}>
          {nav.slice(0, 6).map((label, index) =>
            index !== 2 ? (
              <NavLink key={label} to={paths[index]!} onClick={() => toggle(false)}>
                {label}
              </NavLink>
            ) : (
              <div
                key={label}
                className="dropdown"
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") expand(true);
                }}
                onPointerLeave={() => expand(false)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) expand(false);
                }}
              >
                <NavLink to="/products" onClick={() => toggle(false)}>
                  Products
                </NavLink>
                <button
                  type="button"
                  aria-label="Toggle product list"
                  aria-expanded={drop}
                  onClick={() => expand(true)}
                >
                  <ChevronDown size={15} />
                </button>
                {drop && (
                  <aside>
                    <Link
                      to="/products"
                      onClick={() => {
                        expand(false);
                        toggle(false);
                      }}
                    >
                      All products
                    </Link>
                    {products.map((product) => (
                      <Link
                        key={product.path}
                        to={product.path}
                        onClick={() => {
                          expand(false);
                          toggle(false);
                        }}
                      >
                        {product.name}
                      </Link>
                    ))}
                  </aside>
                )}
              </div>
            ),
          )}
        </nav>
        <div className="nav-actions">
          <div className="nav-product-search">
            <button
              className="nav-search-trigger"
              type="button"
              aria-label={searchOpen ? "Close product search" : "Search products"}
              aria-expanded={searchOpen}
              aria-controls="nav-product-search-panel"
              onClick={() => setSearchOpen((open) => !open)}
            >
              {searchOpen ? <X size={21} /> : <Search size={21} />}
            </button>
            {searchOpen && (
              <div className="nav-search-panel" id="nav-product-search-panel">
                <label className="sr-only" htmlFor="nav-product-search-input">
                  Search products by name or CAS number
                </label>
                <input
                  id="nav-product-search-input"
                  ref={searchInput}
                  type="search"
                  value={searchQuery}
                  placeholder="Search products or CAS number"
                  onChange={(event) => setSearchQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && searchMatches[0]) {
                      navigate(searchMatches[0].path);
                      setSearchOpen(false);
                    }
                  }}
                />
                {searchQuery.trim() && (
                  <div className="nav-search-results" role="listbox" aria-label="Matching products">
                    {searchMatches.length ? (
                      searchMatches.map((product) => (
                        <Link
                          key={product.path}
                          to={product.path}
                          role="option"
                          onClick={() => setSearchOpen(false)}
                        >
                          <span>{product.name}</span>
                          <small>CAS {product.cas}</small>
                        </Link>
                      ))
                    ) : (
                      <p>No matching products found.</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
          <Quote />
          <button
            className="burger"
            ref={menuToggle}
            type="button"
            aria-label={menu ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menu}
            onClick={() => {
              setSearchOpen(false);
              toggle((open) => !open);
            }}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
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
        <Form key={request} subject={subject} initialRequirements={requestNote} />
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
