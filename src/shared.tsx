import { createContext, useContext, useState } from "react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import { address, phones, email, products, site, mapLocationUrl } from "./content";
export const Inquiry = createContext((subject: string, message?: string) => {});
export function Quote({
  subject = "",
  children = "Request a Quote",
  style = "btn",
  message,
}: {
  subject?: string;
  children?: ReactNode;
  style?: string;
  message?: string;
}) {
  const open = useContext(Inquiry);
  return (
    <button className={style} onClick={() => open(subject, message)}>
      {children}
      <ArrowUpRight size={18} />
    </button>
  );
}
export function Photo({
  id,
  alt = "",
  eager = false,
}: {
  id: string;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <picture>
      <source type="image/avif" srcSet={`/${id}800.avif 800w, /${id}1920.avif 1920w`} />
      <img
        src={"/" + id + "1920.webp"}
        srcSet={`/${id}800.webp 800w, /${id}1920.webp 1920w`}
        loading={eager ? "eager" : "lazy"}
        alt={alt}
      />
    </picture>
  );
}
export const maps = "https://maps.google.com/maps?q=" + encodeURIComponent(address);
export function Contacts({
  includeWebsite = false,
  sequence = "default",
}: { includeWebsite?: boolean; sequence?: "default" | "contact" } = {}) {
  const phoneItems = phones.map((p) => (
    <a key={p} href={"tel:" + p.replace(" ", "")}>
      <Phone />
      {p}
    </a>
  ));
  const emailItem = (
    <a key="email" href={"mailto:" + email}>
      <Mail />
      {email}
    </a>
  );
  const websiteItem = includeWebsite ? (
    <a key="website" href={site} target="_blank" rel="noreferrer">
      <ArrowUpRight />
      bkmlindustries.com
    </a>
  ) : null;
  const addressItem = (
    <a key="address" href={mapLocationUrl} target="_blank" rel="noreferrer">
      <MapPin />
      {address}
    </a>
  );
  return (
    <div className={sequence === "contact" ? "contacts contacts-contact-sequence" : "contacts"}>
      {sequence === "contact" ? (
        <>
          {emailItem}
          {websiteItem}
          {addressItem}
          <div className="contact-phone-row">
            <Phone aria-hidden="true" />
            <span className="contact-phone-numbers">
              {phones.map((phone, index) => (
                <span key={phone}>
                  <a href={"tel:" + phone.replace(" ", "")}>{phone}</a>
                  {index < phones.length - 1 && <span aria-hidden="true"> / </span>}
                </span>
              ))}
            </span>
          </div>
        </>
      ) : (
        <>
          {phoneItems}
          {emailItem}
          {websiteItem}
          {addressItem}
        </>
      )}
    </div>
  );
}
export function Form({
  subject = "",
  initialRequirements = "",
}: {
  subject?: string;
  initialRequirements?: string;
}) {
  const [status, set] = useState("");
  const product = products.find((p) => p.name === subject);
  const endpoint = import.meta.env["VITE_INQUIRY_ENDPOINT"];
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        if (!endpoint) {
          location.href =
            "mailto:" +
            email +
            "?subject=" +
            encodeURIComponent("Supply inquiry – " + (subject || data["Product"])) +
            "&body=" +
            encodeURIComponent(
              Object.entries(data)
                .map(([k, v]) => k + ": " + v)
                .join("\n"),
            );
          set("Send the draft in your email app. If it did not open, email " + email + ".");
          return;
        }
        set("Sending…");
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
            signal: AbortSignal.timeout(15000),
          });
          if (!response.ok || (await response.json()).success !== true) throw Error();
          set("Inquiry submitted.");
        } catch {
          set("Submission could not be confirmed. Please email " + email + ".");
        }
      }}
    >
      {["Full Name", "Company Name", "Email Address", "Phone Number"].map((name, i) => (
        <label key={name}>
          {name}
          <input
            required
            name={name}
            type={["text", "text", "email", "tel"][i]}
            pattern={i === 3 ? "[+]?[0-9]{7,15}" : i < 2 ? ".*\\S.*" : undefined}
            placeholder={i === 3 ? "+91" : ""}
            maxLength={120}
          />
        </label>
      ))}
      <label className="wide">
        Product Selection
        <select name="Product" defaultValue={product?.name || ""}>
          <option value="">General inquiry</option>
          {products.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
        </select>
      </label>
      <label>
        Required Quantity
        <input
          name="Quantity"
          type="number"
          min=".001"
          step="any"
          required={!initialRequirements}
        />
      </label>
      <label>
        Unit
        <select name="Unit">
          {["kg", "L", "tonnes", "g", "mL"].map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
      </label>
      <label className="wide">
        Delivery Location
        <input name="Delivery Location" required={!initialRequirements} pattern=".*\S.*" />
      </label>
      <label className="wide">
        Additional Requirements
        <textarea
          name="Requirements"
          maxLength={700}
          defaultValue={initialRequirements || (product ? "" : subject)}
        />
      </label>
      <label className="wide">
        <input name="Consent" type="checkbox" required /> I agree to be contacted about this
        inquiry.{" "}
        <a href="/privacy" target="_blank">
          Privacy Policy
        </a>
      </label>
      <button className="btn wide" disabled={status === "Sending…"}>
        {endpoint ? "Submit Inquiry" : "Open Email Draft"}
        <ArrowUpRight />
      </button>
      <span role="status" className="wide">
        {status}
      </span>
    </form>
  );
}
export function Banner({
  title,
  id = "hero-plant",
  detail = false,
}: {
  title: string;
  id?: string;
  detail?: boolean;
}) {
  return (
    <section className="banner">
      <Photo id={id} eager />
      <div className="wrap">
        <Link to="/">Home</Link> /{" "}
        {detail && (
          <>
            <Link to="/products">Products</Link> /{" "}
          </>
        )}
        {title}
        <h1>{title}</h1>
      </div>
    </section>
  );
}
