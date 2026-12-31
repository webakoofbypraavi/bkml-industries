import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowDownToLine,
  Bell,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  FlaskConical,
  Globe2,
  Image,
  Menu,
  MessageSquareText,
  Package,
  Phone,
  Plus,
  Search,
  Settings,
  Users,
  X,
} from "lucide-react";

const menu = [
  ["Home Page Banners", Image],
  ["Products", Package],
  ["Product Categories", Boxes],
  ["Services", FlaskConical],
  ["Industries", Globe2],
  ["Our Customers", Users],
  ["Resources & Downloads", FileText],
  ["Customer Inquiries", MessageSquareText],
  ["Contact Details", Phone],
  ["SEO Settings", Activity],
  ["Account Settings", Settings],
] as const;

const descriptions: Record<string, string> = {
  "Home Page Banners": "Manage the images and messages visitors see first on your website.",
  Products: "Manage the products shown in your public catalogue.",
  "Product Categories": "Organise products into clear groups for your customers.",
  Services: "Manage the services and supply support your business offers.",
  Industries: "Manage the industries your business serves.",
  "Our Customers": "Manage approved customer names and logo visibility.",
  "Resources & Downloads": "Share approved brochures, catalogues and technical documents.",
  "Customer Inquiries": "Review and follow up on messages received from your website.",
  "Contact Details": "Update the contact information shown across your website.",
  "SEO Settings": "Manage page titles and descriptions used by search engines.",
  "Account Settings": "Review your administrator profile and sign-in settings.",
};

type AdminUser = { name: string; email: string };
type Inquiry = {
  id: number;
  customer_name: string;
  company_name: string;
  product_or_service: string | null;
  status: "New" | "In Progress" | "Closed";
  created_at: string;
};
type Overview = {
  counts: {
    products: number;
    categories: number;
    services: number;
    industries: number;
    customers: number;
    inquiries: number;
    newInquiries: number;
  };
  recentInquiries: Inquiry[];
};
type Product = {
  id: number;
  name: string;
  slug: string;
  alternate_name: string | null;
  cas_number: string | null;
  category_id: number | null;
  category_name: string | null;
  is_active: number | boolean;
  display_order: number;
  short_description: string | null;
  detailed_description?: string | null;
  image_url?: string | null;
  chemical_formula?: string | null;
  molecular_weight?: string | null;
  grade?: string | null;
  purity?: string | null;
  specifications?: string | null;
  applications?: string | null;
  industries_served?: string | null;
  packaging?: string | null;
  availability?: string | null;
  tds_url?: string | null;
  sds_url?: string | null;
  is_featured?: number | boolean;
  meta_title?: string | null;
  meta_description?: string | null;
  image_alt?: string | null;
};
type Category = { id: number; name: string };
const blankProduct = {
  name: "", alternate_name: "", cas_number: "", category_id: "", image_url: "",
  short_description: "", detailed_description: "", chemical_formula: "", molecular_weight: "",
  grade: "", purity: "", specifications: "", applications: "", industries_served: "",
  packaging: "", availability: "", tds_url: "", sds_url: "", is_featured: false,
  is_active: true, display_order: "0", meta_title: "", meta_description: "", slug: "", image_alt: "",
};
type ProductForm = typeof blankProduct;

function BrandMark() {
  return (
    <div className="admin-brand">
      <img src="/bkml_logo_transparent.png" alt="BKML Industries" />
    </div>
  );
}

function Login({ onLogin }: { onLogin: (user: AdminUser) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [showResetHelp, setShowResetHelp] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Sign-in failed.");
      onLogin(result as AdminUser);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not connect to the local database.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <BrandMark />
        <div className="admin-login-heading">
          <div className="admin-eyebrow">SECURE ADMIN ACCESS</div>
          <h1>Welcome back</h1>
          <p>Sign in to manage your BKML Industries website.</p>
        </div>
        <form onSubmit={submit} className="admin-login-form">
          <label>
            Email address
            <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@bkmlindustries.com" />
          </label>
          <label>
            Password
            <span className="admin-password-field">
              <input type={visible ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
              <button type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button>
            </span>
          </label>
          <div className="admin-forgot-row">
            <button type="button" onClick={() => setShowResetHelp(!showResetHelp)}>Forgot password?</button>
          </div>
          {showResetHelp && (
            <div className="admin-reset-help" role="status">
              To reset the local admin password, update <code>ADMIN_PASSWORD</code> in your private <code>.env.local</code> file, then restart the local server.
            </div>
          )}
          {error && <div className="admin-login-error" role="alert">{error}</div>}
          <button className="admin-primary admin-login-submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        </form>
        <p className="admin-login-foot">Only authorised BKML administrators can sign in.</p>
      </section>
    </main>
  );
}

function dateLabel(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? value : date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

function ProductEditor({
  product,
  categories,
  focusImage = false,
  onCancel,
  onSaved,
}: {
  product: Product | null;
  categories: Category[];
  focusImage?: boolean;
  onCancel: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<ProductForm>(() => {
    if (!product) return blankProduct;
    return {
      ...blankProduct,
      ...Object.fromEntries(Object.keys(blankProduct).map((key) => [key, (product as unknown as Record<string, unknown>)[key] ?? blankProduct[key as keyof ProductForm]])),
      category_id: product.category_id ? String(product.category_id) : "",
      display_order: String(product.display_order ?? 0),
      is_active: Boolean(product.is_active),
      is_featured: Boolean(product.is_featured),
    } as ProductForm;
  });
  const [busy, setBusy] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("Basic information");
  const imageFileInput = useRef<HTMLInputElement>(null);
  const uploadButton = useRef<HTMLButtonElement>(null);
  const set = <K extends keyof ProductForm>(key: K, value: ProductForm[K]) => setForm((old) => ({ ...old, [key]: value }));
  const groups = ["Basic information", "Technical details", "Documents & display", "SEO"];
  useEffect(() => {
    if (focusImage) uploadButton.current?.focus();
  }, [focusImage]);
  const sections: Record<string, Array<[keyof ProductForm, string, string?]>> = {
    "Basic information": [
      ["name", "Product name *"], ["alternate_name", "Alternate / common name"], ["cas_number", "CAS number"],
      ["category_id", "Product category"], ["short_description", "Short description"], ["detailed_description", "Detailed description"],
    ],
    "Technical details": [
      ["chemical_formula", "Chemical formula"], ["molecular_weight", "Molecular weight"], ["grade", "Grade"], ["purity", "Purity"],
      ["specifications", "Technical specifications"], ["applications", "Industrial applications"], ["industries_served", "Industries served"], ["packaging", "Packaging details"], ["availability", "Supply availability"],
    ],
    "Documents & display": [["tds_url", "TDS document URL"], ["sds_url", "SDS document URL"], ["display_order", "Display order"]],
    SEO: [["slug", "Product URL slug"], ["meta_title", "Meta title"], ["meta_description", "Meta description"], ["image_alt", "Image ALT text"]],
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch(product ? `/api/admin/products/${product.id}` : "/api/admin/products", {
        method: product ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not save this product.");
      onSaved();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save this product.");
    } finally {
      setBusy(false);
    }
  }

  async function uploadImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be 10 MB or smaller.");
      return;
    }
    setUploadingImage(true);
    setError("");
    try {
      const upload = new FormData();
      upload.append("image", file);
      const response = await fetch("/api/admin/product-image", { method: "POST", body: upload });
      const result = await response.json() as { url?: string; message?: string };
      if (!response.ok || !result.url) throw new Error(result.message || "Could not upload this image.");
      set("image_url", result.url);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not upload this image.");
    } finally {
      setUploadingImage(false);
    }
  }

  return <form className="admin-product-form" onSubmit={submit}>
    <div className="admin-form-tabs">{groups.map((group) => <button type="button" className={tab === group ? "active" : ""} key={group} onClick={() => setTab(group)}>{group}</button>)}</div>
    {error && <div className="admin-data-error" role="alert">{error}</div>}
    <div className="admin-form-grid">
      {sections[tab]!.map(([key, label]) => <label className={key === "detailed_description" || ["short_description", "specifications", "applications", "industries_served", "packaging", "meta_description"].includes(key) ? "wide" : ""} key={key}>
        {label}
        {key === "category_id" ? <select value={form.category_id} onChange={(event) => set("category_id", event.target.value)}><option value="">Choose category</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select>
          : ["short_description", "detailed_description", "specifications", "applications", "industries_served", "packaging", "meta_description"].includes(key) ? <textarea rows={key === "detailed_description" ? 5 : 3} value={String(form[key])} onChange={(event) => set(key, event.target.value)} />
          : <input required={key === "name"} type={key === "display_order" ? "number" : "text"} value={String(form[key])} onChange={(event) => set(key, event.target.value)} />}
      </label>)}
      {tab === "Documents & display" && <div className="admin-form-toggles"><label><input type="checkbox" checked={form.is_featured} onChange={(event) => set("is_featured", event.target.checked)} /> Featured product</label><label><input type="checkbox" checked={form.is_active} onChange={(event) => set("is_active", event.target.checked)} /> Active on website</label></div>}
    </div>
    {tab === "Basic information" && <div className="admin-image-upload-field">
      <div className="admin-image-preview">{form.image_url ? <img src={form.image_url} alt={form.image_alt || form.name || "Product preview"} /> : <span className="admin-image-empty"><Image size={23} /></span>}</div>
      <div className="admin-image-upload-copy"><strong>Product image</strong><p>Upload a JPG, PNG, WebP or AVIF image (up to 10 MB).</p><input ref={imageFileInput} className="admin-image-file-input" type="file" accept="image/jpeg,image/png,image/webp,image/avif" aria-label="Choose a product image" onChange={(event) => void uploadImage(event)} /><button ref={uploadButton} type="button" className="admin-outline admin-upload-button" disabled={uploadingImage} onClick={() => imageFileInput.current?.click()}><Image size={16} />{uploadingImage ? "Uploading image…" : form.image_url ? "Change image" : "Upload image"}</button></div>
    </div>}
    <div className="admin-form-actions"><button type="button" className="admin-outline" onClick={onCancel}>Cancel</button><button className="admin-primary" disabled={busy}>{busy ? "Saving…" : product ? "Update product" : "Save product"}</button></div>
  </form>;
}

export default function AdminPreview() {
  const location = useLocation();
  const navigate = useNavigate();
  const [active, setActive] = useState("Products");
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [user, setUser] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [focusProductImage, setFocusProductImage] = useState(false);
  const [dataError, setDataError] = useState("");
  const isLogin = location.pathname === "/admin/login";
  const isHome = active === "Dashboard";

  useEffect(() => {
    if (isLogin) {
      setAuthLoading(false);
      return;
    }
    let mounted = true;
    fetch("/api/admin/session")
      .then(async (response) => {
        if (!response.ok) throw new Error("Sign in to continue.");
        return (await response.json()) as AdminUser;
      })
      .then((session) => {
        if (mounted) setUser(session);
      })
      .catch(() => {
        if (mounted) navigate("/admin/login", { replace: true });
      })
      .finally(() => {
        if (mounted) setAuthLoading(false);
      });
    return () => { mounted = false; };
  }, [isLogin, navigate]);

  useEffect(() => {
    if (!user) return;
    let mounted = true;
    setDataError("");
    fetch("/api/admin/overview")
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Could not load dashboard data.");
        return result as Overview;
      })
      .then((data) => { if (mounted) setOverview(data); })
      .catch((cause) => { if (mounted) setDataError(cause instanceof Error ? cause.message : "Could not load dashboard data."); });
    return () => { mounted = false; };
  }, [user]);

  async function loadProducts() {
    const response = await fetch("/api/admin/products");
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Could not load products.");
    setProducts(result.products as Product[]);
    setCategories(result.categories as Category[]);
  }

  useEffect(() => {
    if (!user || active !== "Products") return;
    loadProducts().catch((cause) => setDataError(cause instanceof Error ? cause.message : "Could not load products."));
  }, [user, active]);

  function select(label: string) {
    setActive(label);
    setDrawerOpen(false);
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => undefined);
    setUser(null);
    navigate("/admin/login", { replace: true });
  }

  async function deleteProduct(product: Product) {
    if (!window.confirm(`Delete ${product.name}? This cannot be undone.`)) return;
    const response = await fetch(`/api/admin/products/${product.id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) {
      setDataError(result.message || "Could not delete this product.");
      return;
    }
    setProducts((current) => current.filter((item) => item.id !== product.id));
  }

  if (isLogin) return <Login onLogin={(loggedIn) => { setUser(loggedIn); navigate("/admin", { replace: true }); }} />;
  if (authLoading || !user) return <div className="admin-auth-loading">Checking administrator access…</div>;

  return (
    <div className={`admin-preview ${collapsed ? "is-collapsed" : ""}`}>
      {drawerOpen && <button className="admin-scrim" aria-label="Close menu" onClick={() => setDrawerOpen(false)} />}
      <aside className={`admin-sidebar ${drawerOpen ? "is-open" : ""}`}>
        <div className="admin-side-top">
          <BrandMark />
          <button className="admin-close" aria-label="Close menu" onClick={() => setDrawerOpen(false)}><X size={19} /></button>
        </div>
        <nav className="admin-menu" aria-label="Admin navigation">
          {menu.map(([label, Icon]) => (
            <button className={active === label ? "active" : ""} key={label} title={collapsed ? label : undefined} onClick={() => select(label)}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {label === "Customer Inquiries" && overview && overview.counts.newInquiries > 0 && <i>{overview.counts.newInquiries}</i>}
            </button>
          ))}
        </nav>
        <button className="admin-collapse" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
          {collapsed ? <ChevronRight size={17} /> : <><ChevronLeft size={17} /><span>Collapse menu</span></>}
        </button>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button className="admin-mobile-menu" aria-label="Open navigation" onClick={() => setDrawerOpen(true)}><Menu /></button>
          <div className="admin-crumb"><strong>{active}</strong></div>
          <div className="admin-top-actions">
            <div className="admin-user">
              <div className="admin-avatar">{user.name.slice(0, 2).toUpperCase()}</div>
              <div><strong>{user.name}</strong></div>
            </div>
            <button className="admin-logout" onClick={logout}>Sign out</button>
          </div>
        </header>

        <main className="admin-content">
          <div className="admin-page-heading">
            <div>
              <div className="admin-eyebrow">BKML INDUSTRIES · ADMINISTRATION</div>
              <h1>{isHome ? `Good morning, ${user.name}` : active}</h1>
              <p>{isHome ? "Here’s a clear overview of your website activity." : descriptions[active]}</p>
            </div>
            {active !== "Dashboard" && !["Contact Details", "SEO Settings", "Account Settings"].includes(active) && (
              <button className="admin-primary" onClick={() => active === "Products" ? (setEditingProduct(null), setFocusProductImage(false), setShowProductForm(true), setDataError("")) : setDataError("This management form will be available after this section is connected.")}><Plus size={18} /> Add {active === "Customer Inquiries" ? "Inquiry" : active === "Home Page Banners" ? "Banner" : active === "Resources & Downloads" ? "Resource" : active === "Our Customers" ? "Customer" : active === "Product Categories" ? "Category" : active === "Products" ? "Product" : active.slice(0, -1)}</button>
            )}
          </div>

          {dataError && <div className="admin-data-error" role="status">{dataError}</div>}
          {isHome ? (
            <>
              <div className="admin-stats">
                {[
                  ["Active products", overview?.counts.products, "Products currently published", Package, "blue"],
                  ["Categories", overview?.counts.categories, "Product groups on your site", Boxes, "violet"],
                  ["Services", overview?.counts.services, "Services currently published", FlaskConical, "gold"],
                  ["Industries", overview?.counts.industries, "Industries listed on your site", Globe2, "teal"],
                  ["Total inquiries", overview?.counts.inquiries, "Messages received", MessageSquareText, "blue"],
                  ["New inquiries", overview?.counts.newInquiries, "Awaiting follow-up", Bell, "gold"],
                  ["Customers", overview?.counts.customers, "Approved customer logos", Users, "teal"],
                ].map(([title, value, note, Icon, color]) => {
                  const StatIcon = Icon as typeof Package;
                  return <article className="admin-stat-card" key={title as string}><div className={`admin-stat-icon ${color}`}><StatIcon size={19} /></div><span className="admin-stat-title">{title as string}</span><strong>{value === undefined ? "…" : value as number}</strong><small>{note as string}</small></article>;
                })}
              </div>
              <div className="admin-overview-row">
                <section className="admin-panel admin-inquiry-panel">
                  <div className="admin-panel-heading"><div><h2>Recent inquiries</h2><p>Latest messages from your website</p></div><button className="admin-link-btn" onClick={() => select("Customer Inquiries")}>View all <ChevronRight size={16} /></button></div>
                  <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Customer</th><th>Company</th><th>Product / service</th><th>Date received</th><th>Status</th><th /></tr></thead><tbody>
                    {(overview?.recentInquiries ?? []).map((inquiry) => <tr key={inquiry.id}><td><strong>{inquiry.customer_name}</strong></td><td>{inquiry.company_name}</td><td>{inquiry.product_or_service || "General inquiry"}</td><td>{dateLabel(inquiry.created_at)}</td><td><span className={`admin-status ${inquiry.status.toLowerCase().replace(" ", "-")}`}>{inquiry.status}</span></td><td><button className="admin-row-action" onClick={() => select("Customer Inquiries")}>View</button></td></tr>)}
                    {!overview?.recentInquiries.length && <tr><td colSpan={6} className="admin-empty-row">{overview ? "No inquiries yet." : "Loading inquiries…"}</td></tr>}
                  </tbody></table></div>
                </section>
                <section className="admin-panel admin-quick-panel"><div className="admin-panel-heading"><div><h2>Quick actions</h2><p>Common tasks, all in one place</p></div></div><div className="admin-quick-list">{[["Add a product", "Create a catalogue listing", Package, "Products"], ["Update home banner", "Refresh your homepage message", Image, "Home Page Banners"], ["View inquiries", "Review new customer messages", MessageSquareText, "Customer Inquiries"], ["Update contact details", "Keep your business info current", Phone, "Contact Details"]].map(([title, hint, Icon, target]) => { const QuickIcon = Icon as typeof Package; return <button key={title as string} onClick={() => select(target as string)}><span className="admin-quick-icon"><QuickIcon size={18} /></span><span className="admin-quick-copy"><strong>{title as string}</strong><small>{hint as string}</small></span><ChevronRight size={17} /></button>; })}</div></section>
              </div>
              <div className="admin-bottom-row"><section className="admin-panel admin-summary"><div className="admin-panel-heading"><div><h2>Inquiry summary</h2><p>Current follow-up overview</p></div><span className="admin-summary-period">All inquiries</span></div><div className="admin-summary-numbers"><div><span className="admin-summary-bullet new" /><strong>{overview?.counts.newInquiries ?? "…"}</strong><small>New</small></div><div><span className="admin-summary-bullet progress" /><strong>{overview ? overview.counts.inquiries - overview.counts.newInquiries : "…"}</strong><small>Other status</small></div><div><span className="admin-summary-bullet closed" /><strong>{overview?.counts.customers ?? "…"}</strong><small>Customers</small></div></div></section><div className="admin-side-message"><div className="admin-message-icon"><ArrowDownToLine size={20} /></div><div><strong>Live dashboard data</strong><p>Counts and recent inquiries are loaded from your local MySQL database.</p></div></div></div>
            </>
          ) : active === "Products" ? (
            showProductForm ? (
              <section className="admin-panel admin-product-editor-panel">
                <div className="admin-panel-heading"><div><h2>{editingProduct ? "Edit product" : "Add a product"}</h2><p>Enter confirmed product information. Technical details can be left blank.</p></div></div>
                <ProductEditor product={editingProduct} categories={categories} focusImage={focusProductImage} onCancel={() => { setShowProductForm(false); setEditingProduct(null); setFocusProductImage(false); }} onSaved={() => { setShowProductForm(false); setEditingProduct(null); setFocusProductImage(false); setDataError(""); void loadProducts(); }} />
              </section>
            ) : (
              <section className="admin-panel admin-module-panel">
                <div className="admin-panel-heading"><div><h2>Products overview</h2><p>{products.length} product{products.length === 1 ? "" : "s"} in your catalogue</p></div><div className="admin-module-actions"><label className="admin-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" /></label><select className="admin-category-filter" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}><option value="">All categories</option>{categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}</select></div></div>
                <div className="admin-table-wrap"><table className="admin-table admin-products-table"><thead><tr><th>Product</th><th>CAS number</th><th>Category</th><th>Visibility</th><th>Actions</th></tr></thead><tbody>
                  {products.filter((product) => `${product.name} ${product.alternate_name ?? ""} ${product.cas_number ?? ""}`.toLowerCase().includes(search.toLowerCase()) && (!categoryFilter || String(product.category_id ?? "") === categoryFilter)).map((product) => <tr key={product.id}><td className="admin-product-name-cell"><span className="admin-product-thumb">{product.image_url ? <img src={product.image_url} alt="" loading="lazy" /> : <Image size={17} aria-hidden="true" />}</span><span><strong>{product.name}</strong>{product.alternate_name && <small>{product.alternate_name}</small>}</span></td><td>{product.cas_number || "—"}</td><td>{product.category_name || "Uncategorised"}</td><td><span className={`admin-status ${product.is_active ? "closed" : ""}`}>{product.is_active ? "Active" : "Inactive"}</span></td><td><button className="admin-row-action admin-image-action" aria-label={`Edit ${product.name} image`} title="Edit product image" onClick={() => { setEditingProduct(product); setFocusProductImage(true); setShowProductForm(true); setDataError(""); }}><Image size={14} /></button><button className="admin-row-action" onClick={() => { setEditingProduct(product); setFocusProductImage(false); setShowProductForm(true); setDataError(""); }}>Edit</button><button className="admin-row-action admin-delete-action" onClick={() => void deleteProduct(product)}>Delete</button></td></tr>)}
                  {!products.length && <tr><td colSpan={5} className="admin-empty-row">No products yet. Add your first product to get started.</td></tr>}
                  {products.length > 0 && !products.some((product) => `${product.name} ${product.alternate_name ?? ""} ${product.cas_number ?? ""}`.toLowerCase().includes(search.toLowerCase()) && (!categoryFilter || String(product.category_id ?? "") === categoryFilter)) && <tr><td colSpan={5} className="admin-empty-row">No products match your search.</td></tr>}
                </tbody></table></div>
              </section>
            )
          ) : (
            <section className="admin-panel admin-module-panel">
              <div className="admin-panel-heading"><div><h2>{active} overview</h2><p>{descriptions[active] || "Manage this part of your BKML website."}</p></div><div className="admin-module-actions"><label className="admin-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search records" /></label>{active === "Customer Inquiries" && <button className="admin-outline"><ArrowDownToLine size={16} /> Export</button>}</div></div>
              <div className="admin-module-empty"><div className="admin-empty-icon"><Search size={21} /></div><h3>{search ? "No matching items" : "This section is not connected yet"}</h3><p>{search ? "Try another search term." : "The database connection is active for the dashboard overview. This section needs its management form and API before records can be changed here."}</p></div>
              {active === "Customer Inquiries" && <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Customer</th><th>Company</th><th>Product / service</th><th>Date received</th><th>Status</th><th>Action</th></tr></thead><tbody>{(overview?.recentInquiries ?? []).filter((item) => `${item.customer_name} ${item.company_name} ${item.product_or_service ?? ""}`.toLowerCase().includes(search.toLowerCase())).map((item) => <tr key={item.id}><td><strong>{item.customer_name}</strong></td><td>{item.company_name}</td><td>{item.product_or_service || "General inquiry"}</td><td>{dateLabel(item.created_at)}</td><td><span className={`admin-status ${item.status.toLowerCase().replace(" ", "-")}`}>{item.status}</span></td><td><button className="admin-row-action">View details</button></td></tr>)}</tbody></table></div>}
            </section>
          )}
          <div className="admin-footer-note"><span>BKML Industries · Local admin</span><span>Connected to local MySQL</span></div>
        </main>
      </div>
    </div>
  );
}
