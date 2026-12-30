import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";
import { IMG } from "./assets";
import { type Product, type Age, type Skill, discount, money } from "./data";
import { MFooter, MHeader } from "./mobile";

import { T } from "./tokens";
export { T };

// ── the demo's own little world ──
export type Filters = {
  q: string;
  skills: Skill[];
  ages: Age[];
  prices: string[];
  brands: string[];
  rent: boolean;
  expert: boolean;
  deals: boolean;
  sort: "relevant" | "price-asc" | "price-desc" | "rating";
};
export const NO_FILTERS: Filters = { q: "", skills: [], ages: [], prices: [], brands: [], rent: false, expert: false, deals: false, sort: "relevant" };
export type Route =
  | { name: "home" }
  | { name: "catalog" }
  | { name: "product"; id: string }
  | { name: "cart" }
  | { name: "checkout" }
  | { name: "confirm"; order: Order }
  | { name: "about" }
  | { name: "blog" }
  | { name: "contact" }
  | { name: "help" };
export type CartItem = { key: string; id: string; mode: "buy" | "rent"; qty: number };
export type Order = { number: string; items: CartItem[]; total: number; express: boolean; email: string; method: string; subtotal?: number; shipping?: number; tax?: number; name?: string; street?: string; city?: string; state?: string; zip?: string; placed?: string };

export type Site = {
  narrow: boolean;
  route: Route;
  go: (r: Route) => void;
  cart: CartItem[];
  addToCart: (id: string, mode?: "buy" | "rent", qty?: number, quiet?: boolean) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  setMode: (key: string, mode: "buy" | "rent") => void;
  clearCart: () => void;
  wish: string[];
  toggleWish: (id: string) => void;
  filters: Filters;
  setFilters: (f: Filters | ((f: Filters) => Filters)) => void;
  toast: (msg: string) => void;
  openAI: () => void;
};
export const SiteCtx = createContext<Site>(null as unknown as Site);
export const useSite = () => useContext(SiteCtx);

export const itemPrice = (p: Product, mode: "buy" | "rent") => (mode === "rent" ? p.rentPrice : p.price);

// ── small pieces ──
export function Stars({ value, size = 14, count, gap = 2 }: { value: number; size?: number; count?: number; gap?: number }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span style={{ display: "inline-flex", gap }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} viewBox="0 0 24 24" width={size} height={size}>
            <path d="M12 2.6l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z" fill={i < Math.floor(value) ? T.gold : "#e2dcc0"} />
          </svg>
        ))}
      </span>
      {count !== undefined && <span style={{ fontSize: size - 1, color: T.text }}>({count})</span>}
    </span>
  );
}

export function Heart({ on, onClick, size = 22 }: { on: boolean; onClick: () => void; size?: number }) {
  return (
    <button
      type="button"
      aria-label={on ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={on}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className="cd-press"
      style={{ background: "none", border: 0, padding: 2, cursor: "pointer", lineHeight: 0 }}
    >
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M12 20.3s-7.6-4.6-9.3-9.3C1.6 7.8 3.7 4.6 7 4.6c2 0 3.6 1.1 5 2.9 1.4-1.8 3-2.9 5-2.9 3.3 0 5.4 3.2 4.3 6.4-1.7 4.7-9.3 9.3-9.3 9.3z" fill={on ? T.heart : "none"} stroke={on ? T.heart : T.navy} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export const btn = (kind: "navy" | "outline" | "yellow" | "ghost", extra?: CSSProperties): CSSProperties => ({
  fontFamily: T.font,
  fontWeight: 600,
  fontSize: 14,
  borderRadius: 999,
  cursor: "pointer",
  padding: "8px 20px",
  border: kind === "outline" ? `1.5px solid ${T.navy}` : kind === "yellow" ? "1.5px solid #e3c55c" : "1.5px solid transparent",
  background: kind === "navy" ? T.navy : kind === "yellow" ? T.yellowBtn : kind === "outline" ? "#fff" : "transparent",
  color: kind === "navy" ? "#fff" : T.navy,
  whiteSpace: "nowrap",
  transition: "background-color 160ms ease, transform 120ms ease, box-shadow 160ms ease",
  ...extra,
});

export function Badge({ children, dark = true, style }: { children: ReactNode; dark?: boolean; style?: CSSProperties }) {
  return (
    <span style={{ fontSize: 11.5, fontWeight: 700, padding: "3px 8px", borderRadius: 4, background: dark ? T.navy : T.yellow, color: dark ? "#fff" : T.ink, border: dark ? "none" : "1px solid #b9a24e", whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

/** Product card — the Curio catalogue/home card (image, badges, wishlist, stars, prices, actions). */
export function ProductCard({ p, variant }: { p: Product; variant: "home" | "catalog" }) {
  const s = useSite();
  const off = discount(p);
  const open = () => s.go({ name: "product", id: p.id });
  return (
    <div className="cd-card" style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
      <div onClick={open} role="link" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && open()} style={{ position: "relative", aspectRatio: variant === "catalog" ? "1 / 1.06" : "1 / 1.06", borderRadius: 4, overflow: "hidden", cursor: "pointer", background: "#f4f1ee" }}>
        <img src={p.image} alt={p.name} draggable={false} className="cd-zoom" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        {off > 0 && <Badge style={{ position: "absolute", left: 6, top: 6 }}>{off}% OFF</Badge>}
        {p.rentable && <Badge dark={false} style={{ position: "absolute", left: 6, bottom: 6 }}>Rentable</Badge>}
        {variant === "catalog" && (
          <span style={{ position: "absolute", right: 6, top: 6 }}>
            <Heart on={s.wish.includes(p.id)} onClick={() => s.toggleWish(p.id)} />
          </span>
        )}
      </div>
      <button onClick={open} style={{ all: "unset", cursor: "pointer", fontSize: 14, fontWeight: 600, color: T.ink, marginTop: 4, lineHeight: 1.3 }}>
        {variant === "home" && p.fullName ? p.fullName : p.name}
      </button>
      <Stars value={p.rating} count={p.reviews} />
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, fontSize: 14 }}>
        {p.oldPrice && <span style={{ color: T.muted, textDecoration: "line-through" }}>{money(p.oldPrice)}</span>}
        <span style={{ fontWeight: 700, color: T.ink }}>{money(p.price)}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
        {variant === "catalog" ? (
          <>
            <button className="cd-press" style={btn("navy", { padding: "6px 22px" })} onClick={() => { s.addToCart(p.id, "buy", 1, true); s.go({ name: "cart" }); }}>Buy</button>
            <button className="cd-press" style={btn("outline", { padding: "6px 22px" })} onClick={() => s.addToCart(p.id)}>Add</button>
          </>
        ) : (
          <>
            <button className="cd-press" style={btn("outline", { padding: "5px 22px" })} onClick={() => s.addToCart(p.id)}>Add</button>
            <span style={{ marginLeft: 22 }}>
              <Heart on={s.wish.includes(p.id)} onClick={() => s.toggleWish(p.id)} />
            </span>
          </>
        )}
      </div>
    </div>
  );
}

// ── icons ──
export const Ico = {
  search: (c = T.ink, s = 20) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>,
  cart: (c = T.ink, s = 22) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 3.5h2.6l2.2 11h10.4l2-7.6H6.3" /><circle cx="9" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></svg>,
  chevron: (c = T.ink, s = 14) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>,
  right: (c = T.ink, s = 14) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>,
  arrow: (c = T.ink, s = 14) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
  close: (c = T.ink, s = 12) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>,
  check: (c = "#fff", s = 14) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
  pencil: (c = T.ink, s = 18) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></svg>,
  trash: (c = "#d64545", s = 18) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6" /></svg>,
  lock: (c = T.muted, s = 12) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>,
  star: (c = T.navy, s = 18) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="1.8" strokeLinejoin="round"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" /></svg>,
  menu: (c = T.ink, s = 22) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>,
  card: (c = "#fff", s = 16) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="2" strokeLinejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3 10h18" /></svg>,
  sparkle: (c = T.ink, s = 14) => <svg viewBox="0 0 24 24" width={s} height={s} fill={c}><path d="M12 2l1.8 5.7L19.5 9l-5.7 1.8L12 16.5l-1.8-5.7L4.5 9l5.7-1.3zM19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9z" /></svg>,
};

export function Breadcrumb({ trail }: { trail: { label: string; to?: Route }[] }) {
  const s = useSite();
  return (
    <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 17, color: T.ink, padding: s.narrow ? "14px 18px" : "14px 38px", borderBottom: `1px solid ${T.lineSoft}`, flexWrap: "wrap" }}>
      {trail.map((t, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
          {i > 0 && Ico.right(T.ink, 12)}
          {t.to ? (
            <button className="cd-link" onClick={() => s.go(t.to!)} style={{ all: "unset", cursor: "pointer", color: T.text }}>{t.label}</button>
          ) : (
            <span style={{ fontWeight: 600 }}>{t.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

// ── header / footer ──
const NAV: { label: string; to: Route }[] = [
  { label: "About", to: { name: "about" } },
  { label: "Catalog", to: { name: "catalog" } },
  { label: "Blog", to: { name: "blog" } },
  { label: "Contact", to: { name: "contact" } },
];

export function Header({ overHero = false }: { overHero?: boolean }) {
  const s = useSite();
  if (s.narrow) return <MHeader overHero={overHero} />;
  return <DesktopHeader overHero={overHero} />;
}

function DesktopHeader({ overHero }: { overHero: boolean }) {
  const s = useSite();
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const [menu, setMenu] = useState(false);
  const count = s.cart.reduce((n, i) => n + i.qty, 0);
  const submit = () => {
    s.setFilters({ ...s.filters, q: q.trim() });
    setSearching(false);
    s.go({ name: "catalog" });
  };
  return (
    <header
      style={{
        position: overHero ? "absolute" : "relative",
        left: 0,
        right: 0,
        top: 0,
        zIndex: 5,
        height: 72,
        display: "flex",
        alignItems: "center",
        padding: s.narrow ? "0 18px" : "0 52px",
        backgroundImage: overHero ? undefined : `url(${IMG.heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center 18%",
      }}
    >
      <button onClick={() => s.go({ name: "home" })} aria-label="Curio home" style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>
        <img src={IMG.logo} alt="Curio" style={{ height: 34, width: "auto" }} draggable={false} />
      </button>
      {!s.narrow && (
        <nav style={{ display: "flex", gap: 72, margin: "0 auto", fontSize: 15, fontWeight: 500 }}>
          {NAV.map((n) => (
            <button key={n.label} className="cd-nav" onClick={() => s.go(n.to)} style={{ all: "unset", cursor: "pointer", color: T.ink, fontWeight: s.route.name === n.to.name ? 700 : 500 }}>
              {n.label}
            </button>
          ))}
        </nav>
      )}
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginLeft: s.narrow ? "auto" : 0 }}>
        {searching ? (
          <form onSubmit={(e) => { e.preventDefault(); submit(); }} style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff", border: `1.5px solid ${T.teal}`, borderRadius: 999, padding: "4px 6px 4px 12px" }}>
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onBlur={() => !q && setSearching(false)} placeholder="Search toys…" style={{ border: 0, outline: "none", fontFamily: T.font, fontSize: 14, width: s.narrow ? 110 : 170, color: T.ink, background: "transparent" }} />
            <button type="submit" aria-label="Search" style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>{Ico.search(T.ink, 18)}</button>
          </form>
        ) : (
          <button aria-label="Search" onClick={() => setSearching(true)} className="cd-press" style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>{Ico.search()}</button>
        )}
        <button aria-label={`Cart, ${count} items`} onClick={() => s.go({ name: "cart" })} className="cd-press" style={{ all: "unset", cursor: "pointer", lineHeight: 0, position: "relative" }}>
          {Ico.cart()}
          {count > 0 && (
            <span key={count} className="cd-bump" style={{ position: "absolute", right: -6, top: -6, minWidth: 15, height: 15, borderRadius: 8, background: "#5aa9d6", color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 3px" }}>{count}</span>
          )}
        </button>
        {s.narrow && (
          <button aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)} style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>{Ico.menu()}</button>
        )}
      </div>
      {s.narrow && menu && (
        <div className="cd-drop" style={{ position: "absolute", right: 14, top: 64, background: "#fff", borderRadius: 14, boxShadow: "0 12px 30px rgba(18,36,62,0.16)", border: `1px solid ${T.lineSoft}`, padding: 8, display: "flex", flexDirection: "column", minWidth: 170, zIndex: 20 }}>
          {NAV.map((n) => (
            <button key={n.label} onClick={() => { setMenu(false); s.go(n.to); }} style={{ all: "unset", cursor: "pointer", padding: "10px 14px", borderRadius: 10, fontSize: 15, fontWeight: 600, color: T.ink }} className="cd-menuitem">
              {n.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const s = useSite();
  if (s.narrow) return <MFooter />;
  return <DesktopFooter />;
}

function DesktopFooter() {
  const s = useSite();
  const cat = (ages: Age[] = []) => () => { s.setFilters({ ...s.filters, ...{ q: "", skills: [], prices: [], brands: [], rent: false, expert: false, deals: false }, ages }); s.go({ name: "catalog" }); };
  const cols: { title: string; links: [string, () => void][] }[] = [
    { title: "Shop", links: [["Ages 3-4", cat(["2-4"])], ["Ages 5-6", cat(["5-6"])], ["Ages 7-8", cat(["7-8"])], ["Ages 9-10", cat(["9-10"])], ["All Toys", cat([])]] },
    { title: "Company", links: [["About Us", () => s.go({ name: "about" })], ["Rental Program", () => s.go({ name: "about" })], ["Our Story", () => s.go({ name: "about" })], ["Blog", () => s.go({ name: "blog" })], ["Contact", () => s.go({ name: "contact" })]] },
    { title: "Support", links: [["Help Center", () => s.go({ name: "help" })], ["Shipping Info", () => s.go({ name: "help" })], ["Returns", () => s.go({ name: "help" })], ["Track Order", () => s.go({ name: "help" })], ["FAQs", () => s.go({ name: "help" })]] },
  ];
  return (
    <footer style={{ background: T.sky, padding: s.narrow ? "28px 18px 22px" : "36px 40px 28px", marginTop: 40 }}>
      <div style={{ display: "grid", gridTemplateColumns: s.narrow ? "1fr 1fr" : "1fr 1fr 1fr", gap: 24 }}>
        {cols.map((c) => (
          <div key={c.title}>
            <div style={{ fontSize: 17, fontWeight: 600, color: T.ink, marginBottom: 14 }}>{c.title}</div>
            {c.links.map(([l, fn]) => (
              <button key={l} className="cd-link" onClick={fn} style={{ all: "unset", cursor: "pointer", display: "block", fontSize: 15, color: T.text, marginBottom: 9 }}>{l}</button>
            ))}
          </div>
        ))}
      </div>
      <div style={{ fontSize: 14, color: T.text, marginTop: 26 }}>© 2024 Curio. All rights reserved.</div>
      <div style={{ display: "flex", gap: 16, marginTop: 14, fontSize: 14 }}>
        {["Privacy Policy", "Terms of Service", "Cookies Settings"].map((l) => (
          <button key={l} className="cd-link" onClick={() => s.go({ name: "help" })} style={{ all: "unset", cursor: "pointer", color: T.text, textDecoration: "underline" }}>{l}</button>
        ))}
      </div>
    </footer>
  );
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  const s = useSite();
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: s.narrow ? "0 18px" : "0 52px", marginBottom: 22 }}>
      <h2 style={{ margin: 0, fontSize: s.narrow ? 19 : 22, fontWeight: 600, color: T.ink }}>{children}</h2>
      {action}
    </div>
  );
}
