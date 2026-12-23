import { createContext, useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import { address, phones, email, products } from "./content";
export const Inquiry = createContext((subject: string) => {});
export function Quote({ subject = "", children = "Request a Quote", style = "btn" }) {
  const open = useContext(Inquiry);
  return (
    <button className={style} onClick={() => open(subject)}>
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
export function Contacts() {
  return (
    <div className="contacts">
      {phones.map((p) => (
        <a key={p} href={"tel:" + p.replace(" ", "")}>
          <Phone />
          {p}
        </a>
      ))}
      <a href={"mailto:" + email}>
        <Mail />
        {email}
      </a>
      <a href={maps}>
        <MapPin />
        {address}
      </a>
    </div>
  );
}
export function Form({ subject = "" }) {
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
            placeholder={i === 3 ? "+918600773509" : ""}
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
        <input name="Quantity" type="number" min=".001" step="any" required />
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
        <input name="Delivery Location" required pattern=".*\S.*" />
      </label>
      <label className="wide">
        Additional Requirements
        <textarea name="Requirements" maxLength={700} defaultValue={product ? "" : subject} />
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
