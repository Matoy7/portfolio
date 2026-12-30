/**
 * Curio — mobile website (393 wide), rebuilt from the Curio mobile designs.
 * Shares state, data and tokens with the desktop site; only layout differs.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { IMG } from "./assets";
import { AGES, AGE_IMG, BRANDS, byId, discount, money, POPULAR, PRICE_RANGES, PRODUCTS, RECOMMENDED, REVIEWS, SKILLS, SKILL_IMG, type Age, type Product, type Skill } from "./data";
import { totals, SHIP } from "./Cart";
import { btn, Heart, Ico, itemPrice, NO_FILTERS, useSite, type Filters, type Order, type Route } from "./ui";
import { T } from "./tokens";

const PX = 24;
const H2: CSSProperties = { margin: 0, fontSize: 19, fontWeight: 500, color: T.ink };
const skillName = (k: Skill) => (k === "Fine Motor" ? "Fine Motors" : k);
const unbtn: CSSProperties = { all: "unset", cursor: "pointer", boxSizing: "border-box" };

// ── icons used only on mobile ──
const MI = {
  bag: (c = T.ink) => <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke={c} strokeWidth="1.7" strokeLinejoin="round"><path d="M5 8h14l-1 12.5H6z" /><path d="M9 10V6.5a3 3 0 0 1 6 0V10" /></svg>,
  burger: (c = T.ink) => <svg viewBox="0 0 28 24" width="31" height="25" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M2 5h24M2 12h24M2 19h24" /></svg>,
  star: (s = 15) => <svg viewBox="0 0 24 24" width={s} height={s}><path d="M12 2.6l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z" fill={T.gold} /></svg>,
  box: () => <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke={T.ink} strokeWidth="1.6" strokeLinejoin="round"><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5 12 12l8-4.5M12 12v9M8 5.3l8 4.5" /></svg>,
  truck: () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinejoin="round"><path d="M3 6h11v10H3zM14 9.5h4l3 3.5v3h-7" /><circle cx="7" cy="17.5" r="1.7" /><circle cx="17" cy="17.5" r="1.7" /></svg>,
  cal: () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinejoin="round"><rect x="4" y="5.5" width="16" height="14" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></svg>,
  print: () => <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinejoin="round"><path d="M7 9V4h10v5M7 17H4.5v-7.5h15V17H17M7 14h10v6H7z" /></svg>,
  sort: () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4v16M3.5 7.5 7 4l3.5 3.5M14 9h7M14 13h5M14 17h3" /></svg>,
  brain: () => <svg viewBox="0 0 24 24" width="22" height="22" fill="#fbeaa7" stroke="#e08a3c" strokeWidth="1.5" strokeLinejoin="round"><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" /><path d="M12 9h2.5M12 14h-2.5" /></svg>,
  hand: () => <svg viewBox="0 0 24 24" width="22" height="22" fill="#fde3b0" stroke={T.ink} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13V6a1.4 1.4 0 0 1 2.8 0v5M10.8 10.5V4.5a1.4 1.4 0 0 1 2.8 0v6M13.6 10.5V5.5a1.4 1.4 0 0 1 2.8 0v6.5M16.4 11V8.5a1.4 1.4 0 0 1 2.8 0V14c0 4-2.6 7-6.4 7-2.6 0-4.2-1.3-5.6-3.4L4.6 14a1.5 1.5 0 0 1 2.4-1.7L8 13.5" /></svg>,
  globe: () => <svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="9" fill="#7cc6e8" stroke={T.ink} strokeWidth="1.3" /><path d="M7 7.5c2 .5 2.5 2 1.5 3.5s.5 3 2.5 3 1 3 0 4.5M14 4c-.5 2 1 3 2.5 3s2.5 2 1.5 3.5" fill="none" stroke="#3f9d4a" strokeWidth="1.8" strokeLinecap="round" /></svg>,
  socials: [
    <svg key="ig" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke={T.ink} strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill={T.ink} /></svg>,
    <svg key="fb" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinejoin="round"><path d="M14.5 21v-7.5h2.8l.4-3.2h-3.2V8.4c0-.9.3-1.6 1.6-1.6h1.7V4a20 20 0 0 0-2.5-.1c-2.5 0-4.1 1.5-4.1 4.2v2.3H8.4v3.2h2.8V21z" /></svg>,
    <svg key="tw" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinejoin="round"><path d="M21.5 5.5c-.8.5-1.6.8-2.5 1A3.9 3.9 0 0 0 12.4 9v.9A9.3 9.3 0 0 1 4.5 5.8s-3.5 7.9 4.4 11.4a10 10 0 0 1-6 1.7c7.9 4.4 17.5 0 17.5-10.1 0-.3 0-.5-.1-.7.9-.8 1.2-1.6 1.2-2.6z" /></svg>,
    <svg key="ml" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke={T.ink} strokeWidth="1.8" strokeLinejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>,
  ],
};

const shopWith = (s: ReturnType<typeof useSite>, patch: Partial<Filters>) => {
  s.setFilters({ ...NO_FILTERS, ...patch });
  s.go({ name: "catalog" });
};

// ── chrome ──
export function MHeader({ overHero = false }: { overHero?: boolean }) {
  const s = useSite();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const count = s.cart.reduce((n, i) => n + i.qty, 0);
  const nav: [string, Route][] = [["Home", { name: "home" }], ["Catalog", { name: "catalog" }], ["About", { name: "about" }], ["Blog", { name: "blog" }], ["Contact", { name: "contact" }], ["Help Center", { name: "help" }]];
  return (
    <>
      <header style={{ position: overHero ? "absolute" : "relative", left: 0, right: 0, top: 0, zIndex: 6, height: 63, display: "flex", alignItems: "center", padding: "0 18px 0 32px", backgroundImage: overHero ? undefined : `url(${IMG.heroBg})`, backgroundSize: "cover", backgroundPosition: "0 20%" }}>
        <button onClick={() => s.go({ name: "home" })} aria-label="Curio home" style={{ ...unbtn, lineHeight: 0 }}>
          <img src={IMG.logo} alt="Curio" style={{ height: 28, width: "auto" }} draggable={false} />
        </button>
        <span style={{ flex: 1 }} />
        <button aria-label="Search" onClick={() => setSearch((v) => !v)} className="cd-press" style={{ ...unbtn, lineHeight: 0, padding: 4 }}>{Ico.search(T.ink, 26)}</button>
        <button aria-label={`Cart, ${count} items`} onClick={() => s.go({ name: "cart" })} className="cd-press" style={{ ...unbtn, lineHeight: 0, padding: 4, marginLeft: 12, position: "relative" }}>
          {MI.bag()}
          {count > 0 && <span key={count} className="cd-bump" style={{ position: "absolute", right: -2, top: -1, minWidth: 15, height: 15, borderRadius: 8, background: "#f6e49a", color: T.ink, fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 3px" }}>{count}</span>}
        </button>
        <button aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(true)} className="cd-press" style={{ ...unbtn, lineHeight: 0, padding: 4, marginLeft: 12 }}>{MI.burger()}</button>
      </header>
      {search && (
        <form className="cd-drop" onSubmit={(e) => { e.preventDefault(); setSearch(false); shopWith(s, { q: q.trim() }); }} style={{ position: overHero ? "absolute" : "relative", top: overHero ? 63 : 0, left: 0, right: 0, zIndex: 6, display: "flex", gap: 8, padding: "10px 16px", background: "#fff", borderBottom: `1px solid ${T.lineSoft}` }}>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by toy, skill, or age..." aria-label="Search toys" className="cd-field" style={{ flex: 1, minWidth: 0, border: `1.5px solid ${T.teal}`, borderRadius: 8, padding: "10px 12px", fontFamily: T.font, fontSize: 15, color: T.ink, outline: "none" }} />
          <button type="submit" className="cd-press" style={btn("navy", { borderRadius: 8, padding: "8px 16px", fontSize: 15 })}>Search</button>
        </form>
      )}
      {menu && (
        <div role="dialog" aria-modal="true" aria-label="Menu" onClick={() => setMenu(false)} className="cd-fade" style={{ position: "fixed", inset: 0, zIndex: 45, background: "rgba(18,36,62,0.3)" }}>
          <nav onClick={(e) => e.stopPropagation()} className="cd-sheet" style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "78%", background: "#fff", padding: "18px 22px", boxShadow: "-12px 0 30px rgba(18,36,62,0.18)", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
              <img src={IMG.logo} alt="Curio" style={{ height: 26 }} draggable={false} />
              <button aria-label="Close menu" onClick={() => setMenu(false)} style={{ ...unbtn, lineHeight: 0, padding: 8 }}>{Ico.close(T.ink, 16)}</button>
            </div>
            {nav.map(([l, r]) => (
              <button key={l} className="cd-menuitem" onClick={() => { setMenu(false); s.go(r); }} style={{ ...unbtn, padding: "14px 12px", borderRadius: 10, fontSize: 18, fontWeight: s.route.name === r.name ? 700 : 500, color: T.ink }}>{l}</button>
            ))}
            <span style={{ flex: 1 }} />
            <button className="cd-press" onClick={() => { setMenu(false); s.go({ name: "cart" }); }} style={btn("navy", { padding: "13px", fontSize: 16, borderRadius: 12 })}>View cart ({count})</button>
          </nav>
        </div>
      )}
    </>
  );
}

export function MFooter() {
  const s = useSite();
  const [mail, setMail] = useState("");
  const [done, setDone] = useState(false);
  const col = (title: string, links: [string, Route][]) => (
    <div>
      <div style={{ fontSize: 18, fontWeight: 600, color: T.ink, marginBottom: 14 }}>{title}</div>
      {links.map(([l, r]) => <button key={l} className="cd-link" onClick={() => s.go(r)} style={{ ...unbtn, display: "block", fontSize: 15.5, color: T.text, marginBottom: 10 }}>{l}</button>)}
    </div>
  );
  return (
    <footer style={{ background: T.sky, padding: "36px 24px 32px", marginTop: 34 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {col("Company", [["About Us", { name: "about" }], ["Our Experts", { name: "about" }], ["Blog", { name: "blog" }], ["Careers", { name: "contact" }]])}
        {col("Support", [["FAQ", { name: "help" }], ["Shipping", { name: "help" }], ["Returns", { name: "help" }], ["Contact Us", { name: "contact" }]])}
      </div>
      <div style={{ fontSize: 18, fontWeight: 600, color: T.ink, marginTop: 26 }}>Stay Connected</div>
      <div style={{ fontSize: 13.5, color: T.text, margin: "4px 0 14px" }}>Get expert tips and exclusive offers</div>
      {done ? (
        <div className="cd-in" style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", borderRadius: 8, padding: "11px 14px", fontSize: 14.5, fontWeight: 600, color: T.green }}>{Ico.check(T.green, 16)} You're subscribed!</div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} style={{ display: "flex", gap: 8 }}>
          <input value={mail} onChange={(e) => setMail(e.target.value)} placeholder="Enter your email" aria-label="Email" className="cd-field" style={{ flex: 1, minWidth: 0, border: `1.5px solid ${T.navy}`, borderRadius: 8, padding: "10px 14px", fontFamily: T.font, fontSize: 14, outline: "none", color: T.ink, background: "#fff" }} />
          <button type="submit" className="cd-press" style={btn("navy", { background: T.ink, borderRadius: 8, padding: "9px 18px", fontSize: 16 })}>Subscribe</button>
        </form>
      )}
      <div style={{ borderTop: `1.5px solid ${T.text}`, borderBottom: `1.5px solid ${T.text}`, margin: "36px 0 0", padding: "26px 0", display: "flex", justifyContent: "center", gap: 24 }}>
        {MI.socials.map((ic, i) => <button key={i} aria-label={["Instagram", "Facebook", "Twitter", "Email"][i]} className="cd-press" onClick={() => (i === 3 ? s.go({ name: "contact" }) : s.toast("Follow @curio for weekly play ideas"))} style={{ ...unbtn, lineHeight: 0 }}>{ic}</button>)}
      </div>
      <div style={{ textAlign: "center", fontSize: 14.5, color: T.text, marginTop: 28 }}>© 2026 Curio. All rights reserved.</div>
    </footer>
  );
}

export function MCrumb({ trail }: { trail: { label: string; to?: Route }[] }) {
  const s = useSite();
  return (
    <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 15, padding: "16px 16px 12px", borderBottom: `1px solid ${T.lineSoft}`, whiteSpace: "nowrap", overflow: "hidden" }}>
      {trail.map((t, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 4, minWidth: 0 }}>
          {i > 0 && <span style={{ color: T.muted, fontSize: 12 }}>›</span>}
          {t.to ? <button className="cd-link" onClick={() => s.go(t.to!)} style={{ ...unbtn, color: T.muted }}>{t.label}</button> : <span style={{ fontWeight: 600, color: T.ink, overflow: "hidden", textOverflow: "ellipsis" }}>{t.label}</span>}
        </span>
      ))}
    </nav>
  );
}

const MiniRating = ({ p }: { p: Product }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 15, color: T.text }}>{MI.star(16)} {p.rating.toFixed(1)} ({p.reviews})</span>
);

function Rail({ children, gap = 34 }: { children: ReactNode; gap?: number }) {
  return (
    <div className="cd-rail" style={{ display: "flex", gap, overflowX: "auto", padding: `0 ${PX}px 6px`, scrollSnapType: "x mandatory", scrollPaddingLeft: PX }}>
      {children}
    </div>
  );
}

function HomeCard({ p }: { p: Product }) {
  const s = useSite();
  const off = discount(p);
  const open = () => s.go({ name: "product", id: p.id });
  return (
    <div className="cd-card" style={{ width: 210, flexShrink: 0, scrollSnapAlign: "start" }}>
      <div onClick={open} role="link" tabIndex={0} style={{ position: "relative", height: 246, overflow: "hidden", cursor: "pointer", background: "#f4f1ee" }}>
        <img src={p.image} alt={p.name} className="cd-zoom" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
        {off > 0 && <span style={{ position: "absolute", left: 6, top: 9, background: T.navy, color: "#fff", fontSize: 14.5, fontWeight: 500, padding: "3px 8px", borderRadius: 3 }}>{off}% OFF</span>}
        <span style={{ position: "absolute", right: 6, top: 4 }}><Heart on={s.wish.includes(p.id)} onClick={() => s.toggleWish(p.id)} size={30} /></span>
        {p.rentable && <span style={{ position: "absolute", left: 8, bottom: 8, background: T.yellow, border: "1px solid #8a7a3a", color: T.ink, fontSize: 15, fontWeight: 500, padding: "1px 10px", borderRadius: 3 }}>Rentable</span>}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "18px 10px 0 14px" }}>
        <div style={{ minWidth: 0 }}>
          <button onClick={open} style={{ ...unbtn, display: "block", fontSize: 16, color: T.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 130 }}>{p.fullName ?? p.name}</button>
          <div style={{ margin: "8px 0" }}><MiniRating p={p} /></div>
          <div style={{ display: "flex", gap: 14, fontSize: 15.5 }}>
            {p.oldPrice && <span style={{ color: T.muted, textDecoration: "line-through", fontWeight: 600 }}>{money(p.oldPrice)}</span>}
            <span style={{ fontWeight: 700, color: T.ink }}>{money(p.price)}</span>
          </div>
        </div>
        <button aria-label={`Add ${p.name} to cart`} className="cd-press" onClick={() => s.addToCart(p.id)} style={{ ...unbtn, width: 50, height: 40, borderRadius: 7, background: T.navy, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{Ico.cart("#fff", 24)}</button>
      </div>
    </div>
  );
}

// ── home ──
export function MHome() {
  const s = useSite();
  const all = <button className="cd-link" onClick={() => shopWith(s, {})} style={{ ...unbtn, fontSize: 15.5, color: T.ink, textDecoration: "underline" }}>All items</button>;
  const sectionHead = (t: string) => <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${PX}px`, marginBottom: 26 }}><h2 style={H2}>{t}</h2>{all}</div>;
  const testimonials = [
    { q: "Curio has completely transformed how I shop for my daughter with her fine motor skills.", who: IMG.parent1 },
    { q: "I can say that I have changed the way I find toys for my daughter that support her fine motor development.", who: IMG.parent2 },
    { q: "Renting first let us try three building sets before we found the one she loves.", who: IMG.parent3 },
  ];
  return (
    <div>
      <section style={{ position: "relative", height: 702, backgroundImage: `url(${IMG.heroBg})`, backgroundSize: "auto 100%", backgroundPosition: "18% 0", overflow: "hidden" }}>
        <MHeader overHero />
        <img src={IMG.heroKid} alt="Child playing with Curio toys" draggable={false} style={{ position: "absolute", left: 14, top: 84, width: 380, height: "auto" }} />
        <div style={{ position: "absolute", left: PX, right: PX, top: 414 }}>
          <h1 style={{ margin: 0, fontSize: 48, lineHeight: "52px", fontWeight: 600, color: T.ink }}>Play. Learn.<br />Discover.</h1>
          <p style={{ margin: "14px 0 24px", fontSize: 18, color: T.ink }}>Educational toys for young minds</p>
          <button className="cd-press" onClick={() => shopWith(s, {})} style={{ ...unbtn, width: "100%", height: 54, borderRadius: 999, background: "#fae8a4", border: "1px solid #3a7fb0", fontSize: 19, fontWeight: 500, color: T.ink, textAlign: "center", boxShadow: "0 6px 14px rgba(18,36,62,0.12)" }}>Shop Now</button>
        </div>
      </section>

      <div style={{ height: 32 }} />
      {sectionHead("Popular items")}
      <Rail>{[...POPULAR, "construction-vehicle"].map((id) => <HomeCard key={id} p={byId(id)} />)}</Rail>
      <div style={{ height: 40 }} />
      {sectionHead("Recommended items")}
      <Rail>{RECOMMENDED.map((id) => <HomeCard key={id} p={byId(id)} />)}</Rail>

      <section style={{ background: T.sky, marginTop: 44, padding: "44px 12px 40px", textAlign: "center" }}>
        <h2 style={{ ...H2, marginBottom: 26 }}>Why Parents Love Us</h2>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {([["Safety\nFirst", IMG.whySafety, "about"], ["Handpick\nToys", IMG.whyHandpick, "about"], ["Rent\nModel", IMG.whyRent, "about"]] as const).map(([l, im, to]) => (
            <button key={l} className="cd-press" onClick={() => (l.startsWith("Rent") ? shopWith(s, { rent: true }) : s.go({ name: to }))} style={{ ...unbtn, width: 100, height: 100, borderRadius: "50%", background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, fontSize: 14, fontWeight: 600, color: T.ink, lineHeight: 1.05, whiteSpace: "pre-line" }}>
              <img src={im} alt="" style={{ width: 34, height: 34 }} draggable={false} />{l}
            </button>
          ))}
        </div>
      </section>

      <section style={{ padding: "54px 0 0", textAlign: "center" }}>
        <h2 style={{ ...H2, marginBottom: 26 }}>Shop by Age</h2>
        <div style={{ display: "grid", gridTemplateColumns: "150px 150px", justifyContent: "center", gap: "28px 24px" }}>
          {AGES.map((a) => (
            <button key={a} className="cd-card" onClick={() => shopWith(s, { ages: [a] })} style={{ ...unbtn, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <span style={{ width: 150, height: 150, borderRadius: 12, overflow: "hidden", display: "block" }}><img src={AGE_IMG[a]} alt={`Ages ${a}`} className="cd-zoom" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} /></span>
              <span style={{ fontSize: 17, fontWeight: 600, color: T.ink }}>{a}</span>
            </button>
          ))}
        </div>
      </section>

      <section style={{ padding: "54px 0 0", textAlign: "center" }}>
        <h2 style={{ ...H2, marginBottom: 26 }}>Shop by Skill</h2>
        <div style={{ display: "grid", gridTemplateColumns: "150px 150px", justifyContent: "center", gap: "28px 24px" }}>
          {(["Problem Solving", "Focus", "Creativity", "Logic", "STEM", "Fine Motor"] as Skill[]).map((k) => (
            <button key={k} className="cd-card" onClick={() => shopWith(s, { skills: [k] })} style={{ ...unbtn, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <span style={{ width: 150, height: 150, borderRadius: 12, overflow: "hidden", display: "block" }}><img src={SKILL_IMG[k]} alt={k} className="cd-zoom" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} /></span>
              <span style={{ fontSize: 17, fontWeight: 600, color: T.ink }}>{skillName(k)}</span>
            </button>
          ))}
        </div>
      </section>

      <section style={{ background: "#f8fafc", marginTop: 48, padding: "16px 0 26px" }}>
        <h2 style={{ ...H2, padding: `0 ${PX + 6}px`, marginBottom: 26 }}>What Parents Say</h2>
        <Rail gap={16}>
          {testimonials.map((t, i) => (
            <figure key={i} style={{ margin: 0, width: 222, flexShrink: 0, scrollSnapAlign: "start", background: "#eef7fb", border: "1.5px solid #cfe3ec", borderRadius: 6, padding: "14px 18px 16px" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: 3 }}>{[0, 1, 2, 3, 4].map((n) => <span key={n}>{MI.star(17)}</span>)}</div>
              <blockquote style={{ margin: "12px 0 16px", fontSize: 15, lineHeight: 1.5, color: T.text }}>"{t.q}"</blockquote>
              <figcaption style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img src={t.who} alt="" style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }} draggable={false} />
                <span><span style={{ display: "block", fontSize: 15.5, fontWeight: 600, color: T.ink }}>Sarah M.</span><span style={{ fontSize: 14.5, color: T.muted }}>Mother of 2</span></span>
              </figcaption>
            </figure>
          ))}
        </Rail>
      </section>
      <MFooter />
    </div>
  );
}

// ── catalog ──
const PAGE = 12;
export function MCatalog() {
  const s = useSite();
  const f = s.filters;
  const [shown, setShown] = useState(PAGE);
  const [sheet, setSheet] = useState<null | "Age" | "Skill" | "Price" | "Brand" | "Sort">(null);
  useEffect(() => setShown(PAGE), [f]);
  const qq = f.q.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (qq && !`${p.name} ${p.fullName ?? ""} ${p.skills.join(" ")} ${p.brand}`.toLowerCase().includes(qq)) return false;
    if (f.skills.length && !f.skills.some((k) => p.skills.includes(k))) return false;
    if (f.ages.length && !f.ages.some((a) => p.ages.includes(a))) return false;
    if (f.brands.length && !f.brands.includes(p.brand)) return false;
    if (f.prices.length && !f.prices.some((l) => { const r = PRICE_RANGES.find((x) => x.label === l)!; return p.price >= r.min && p.price < r.max; })) return false;
    if (f.rent && !p.rentable) return false;
    if (f.expert && !p.expert) return false;
    if (f.deals && discount(p) < 14) return false;
    return true;
  });
  if (f.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (f.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (f.sort === "rating") list = [...list].sort((a, b) => b.reviews - a.reviews);
  const toggle = (k: "skills" | "ages" | "prices" | "brands", v: string) => s.setFilters((x) => { const arr = x[k] as string[]; return { ...x, [k]: arr.includes(v) ? arr.filter((y) => y !== v) : [...arr, v] }; });
  const chips: [string, () => void][] = [
    ...f.ages.map((a): [string, () => void] => [`Age: ${a}`, () => toggle("ages", a)]),
    ...f.skills.map((k): [string, () => void] => [`Skill: ${k}`, () => toggle("skills", k)]),
    ...f.prices.map((p): [string, () => void] => [p, () => toggle("prices", p)]),
    ...f.brands.map((b): [string, () => void] => [b, () => toggle("brands", b)]),
    ...(f.rent ? [["Rentable", () => s.setFilters((x) => ({ ...x, rent: false }))] as [string, () => void]] : []),
    ...(f.q ? [[`“${f.q}”`, () => s.setFilters((x) => ({ ...x, q: "" }))] as [string, () => void]] : []),
  ];
  const filterBtn = (l: "Age" | "Skill" | "Price" | "Brand", active: boolean) => (
    <button key={l} onClick={() => setSheet(l)} className="cd-press" style={{ ...unbtn, display: "inline-flex", alignItems: "center", gap: 8, height: 40, padding: "0 12px 0 16px", borderRadius: 4, fontSize: 16.5, background: active ? T.navy : "#fff", color: active ? "#fff" : T.ink, border: `1.5px solid ${T.navy}` }}>{l} {Ico.chevron(active ? "#fff" : T.ink, 12)}</button>
  );
  const opts: Record<string, { label: string; on: boolean; act: () => void }[]> = {
    Age: AGES.map((a) => ({ label: `Age ${a}`, on: f.ages.includes(a), act: () => toggle("ages", a as Age) })),
    Skill: SKILLS.map((k) => ({ label: k, on: f.skills.includes(k), act: () => toggle("skills", k) })),
    Price: PRICE_RANGES.map((r) => ({ label: r.label, on: f.prices.includes(r.label), act: () => toggle("prices", r.label) })),
    Brand: BRANDS.map((b) => ({ label: b, on: f.brands.includes(b), act: () => toggle("brands", b) })),
    Sort: ([["relevant", "Relevant"], ["price-asc", "Price: Low to High"], ["price-desc", "Price: High to Low"], ["rating", "Most Reviewed"]] as const).map(([k, l]) => ({ label: l, on: f.sort === k, act: () => { s.setFilters((x) => ({ ...x, sort: k })); setSheet(null); } })),
  };
  return (
    <div>
      <MHeader />
      <MCrumb trail={[{ label: "Home", to: { name: "home" } }, { label: "Catalog" }]} />
      <div style={{ display: "flex", gap: 10, padding: "16px 16px 0" }}>
        {filterBtn("Age", f.ages.length > 0)}{filterBtn("Skill", f.skills.length > 0)}{filterBtn("Price", f.prices.length > 0)}{filterBtn("Brand", f.brands.length > 0)}
      </div>
      {chips.length > 0 && (
        <div className="cd-rail" style={{ display: "flex", gap: 8, overflowX: "auto", padding: "14px 16px 2px" }}>
          {chips.map(([l, clear]) => (
            <span key={l} className="cd-in" style={{ flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 6, height: 34, padding: "0 6px 0 12px", border: `1.5px solid ${T.navy}`, background: T.chip, borderRadius: 3, fontSize: 15.5, color: T.ink }}>
              {l}<button aria-label={`Remove ${l}`} onClick={clear} style={{ ...unbtn, lineHeight: 0, padding: 4 }}>{Ico.close(T.ink, 10)}</button>
            </span>
          ))}
          <button onClick={() => s.setFilters({ ...NO_FILTERS, sort: f.sort })} className="cd-link" style={{ ...unbtn, flexShrink: 0, fontSize: 14.5, color: "#3a7fb0", padding: "0 6px" }}>Clear all</button>
        </div>
      )}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 16px 22px" }}>
        <span style={{ fontSize: 16, color: T.ink }}>{list.length} items</span>
        <button onClick={() => setSheet("Sort")} className="cd-press" style={{ ...unbtn, display: "inline-flex", alignItems: "center", gap: 8, height: 38, padding: "0 16px", background: T.navy, color: "#fff", borderRadius: 6, fontSize: 14.5 }}>{MI.sort()} Sort: {opts.Sort.find((o) => o.on)?.label} {Ico.chevron("#fff", 12)}</button>
      </div>
      {list.length === 0 ? (
        <div className="cd-in" style={{ textAlign: "center", padding: "40px 24px", color: T.text }}>
          <div style={{ fontSize: 19, fontWeight: 600, color: T.ink, marginBottom: 8 }}>No toys match these filters</div>
          <button className="cd-press" style={btn("navy", { marginTop: 10, padding: "11px 26px", fontSize: 15 })} onClick={() => s.setFilters(NO_FILTERS)}>Clear filters</button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px 24px", padding: "0 14px" }}>
          {list.slice(0, shown).map((p) => <CatCard key={p.id} p={p} />)}
        </div>
      )}
      {list.length > shown && (
        <div style={{ textAlign: "center", marginTop: 36 }}>
          <button className="cd-press" onClick={() => setShown((n) => n + PAGE)} style={btn("navy", { borderRadius: 10, padding: "16px 38px", fontSize: 16 })}>Load More</button>
        </div>
      )}
      <MFooter />
      {sheet && (
        <Sheet title={sheet === "Sort" ? "Sort by" : sheet} onClose={() => setSheet(null)}>
          {opts[sheet].map((o) => (
            <button key={o.label} role="option" aria-selected={o.on} onClick={o.act} className="cd-menuitem" style={{ ...unbtn, display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "14px 10px", borderRadius: 10, fontSize: 16.5, fontWeight: o.on ? 700 : 500, color: T.ink }}>
              {sheet !== "Sort" && <span style={{ width: 20, height: 20, borderRadius: 4, border: `1.5px solid ${o.on ? T.navy : "#9aa8b8"}`, background: o.on ? T.navy : "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{o.on && Ico.check("#fff", 12)}</span>}
              {o.label}
              {sheet === "Sort" && o.on && <span style={{ marginLeft: "auto" }}>{Ico.check(T.navy, 16)}</span>}
            </button>
          ))}
          {sheet !== "Sort" && <button className="cd-press" onClick={() => setSheet(null)} style={btn("navy", { width: "100%", marginTop: 12, padding: "14px", fontSize: 16, borderRadius: 10 })}>Show {list.length} items</button>}
        </Sheet>
      )}
    </div>
  );
}

function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div role="dialog" aria-modal="true" aria-label={title} onClick={onClose} className="cd-fade" style={{ position: "fixed", inset: 0, zIndex: 45, background: "rgba(18,36,62,0.32)", display: "flex", alignItems: "flex-end" }}>
      <div onClick={(e) => e.stopPropagation()} className="cd-rise" style={{ width: "100%", background: "#fff", borderRadius: "18px 18px 0 0", padding: "10px 18px 24px", boxShadow: "0 -10px 30px rgba(18,36,62,0.18)" }}>
        <div style={{ width: 44, height: 5, borderRadius: 3, background: "#d5dde4", margin: "0 auto 12px" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontSize: 19, fontWeight: 600, color: T.ink }}>{title}</span>
          <button aria-label="Close" onClick={onClose} style={{ ...unbtn, lineHeight: 0, padding: 8 }}>{Ico.close(T.ink, 14)}</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function CatCard({ p }: { p: Product }) {
  const s = useSite();
  const off = discount(p);
  const open = () => s.go({ name: "product", id: p.id });
  return (
    <div className="cd-card" style={{ minWidth: 0 }}>
      <div onClick={open} role="link" tabIndex={0} style={{ position: "relative", aspectRatio: "170 / 206", overflow: "hidden", cursor: "pointer", background: "#f4f1ee" }}>
        <img src={p.image} alt={p.name} className="cd-zoom" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
        {off > 0 && <span style={{ position: "absolute", left: 3, top: 2, background: T.navy, color: "#fff", fontSize: 15.5, fontWeight: 500, padding: "3px 8px", borderRadius: 3 }}>{off}% OFF</span>}
        <span style={{ position: "absolute", right: 6, top: 4 }}><Heart on={s.wish.includes(p.id)} onClick={() => s.toggleWish(p.id)} size={28} /></span>
        {p.rentable && <span style={{ position: "absolute", left: 3, bottom: 3, background: T.yellow, border: "1px solid #8a7a3a", color: T.ink, fontSize: 15.5, fontWeight: 500, padding: "1px 8px", borderRadius: 3 }}>Rentable</span>}
      </div>
      <div style={{ padding: "14px 0 0 14px" }}>
        <button onClick={open} style={{ ...unbtn, display: "block", fontSize: 16.5, fontWeight: 600, color: T.ink, lineHeight: 1.1 }}>{p.name}</button>
        <div style={{ fontSize: 15.5, color: T.muted, margin: "8px 0" }}>Skill: {p.skills[0]}</div>
        <MiniRating p={p} />
        <div style={{ display: "flex", gap: 10, alignItems: "baseline", marginTop: 8 }}>
          {p.oldPrice && <span style={{ fontSize: 15, color: T.muted, textDecoration: "line-through" }}>{money(p.oldPrice)}</span>}
          <span style={{ fontSize: 18, fontWeight: 700, color: T.ink }}>{money(p.price)}</span>
        </div>
      </div>
    </div>
  );
}

// ── product ──
const DETAILS: Record<string, string> = { Material: "wood", Pieces: "12 pieces", Dimensions: '8" x 6" x 3"' };
export function MProduct({ id }: { id: string }) {
  const s = useSite();
  const p = byId(id);
  const gallery = p.gallery ?? [p.image];
  const [img, setImg] = useState(0);
  const [mode, setMode] = useState<"buy" | "rent">("buy");
  const [qty, setQty] = useState(1);
  const [allReviews, setAllReviews] = useState(false);
  useEffect(() => { setImg(0); setMode("buy"); setQty(1); setAllReviews(false); }, [id]);
  const blurb = p.blurb ?? `A thoughtfully designed ${p.name.toLowerCase()} that turns play into learning, building ${p.skills.map((k) => k.toLowerCase()).join(" and ")} skills through hands-on, open-ended play.`;
  const reviews = [
    { name: "Sarah M.", when: "2 weeks ago", stars: 5, text: "My 4-year-old loves this! Great quality and keeps her engaged for hours." },
    { name: "Jennifer K.", when: "1 month ago", stars: 4, text: "Well-made and educational. My son has improved his fine motor skills significantly." },
    { name: "Mike T.", when: "1 month ago", stars: 5, text: "Perfect for developing creativity. Highly recommend for preschoolers!" },
    ...REVIEWS.slice(0, 3).map((r) => ({ name: r.name, when: "2 months ago", stars: r.stars, text: r.text })),
  ];
  const grey: CSSProperties = { background: "#f8fafc", padding: "26px 24px 22px", marginTop: 16 };
  return (
    <div>
      <MHeader />
      <MCrumb trail={[{ label: "Home", to: { name: "home" } }, { label: skillName(p.skills[0]), to: { name: "catalog" } }, { label: p.name }]} />
      <div style={{ padding: "16px 24px 0" }}>
        <div style={{ aspectRatio: "1 / 1", borderRadius: 12, overflow: "hidden", background: "#f2efee" }}>
          <img key={img} src={gallery[img]} alt={p.name} className="cd-fade" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
        </div>
        {gallery.length > 1 && (
          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            {gallery.slice(1).map((g, i) => (
              <button key={g} aria-label={`Image ${i + 1}`} onClick={() => setImg((c) => (c === i + 1 ? 0 : i + 1))} style={{ ...unbtn, flex: 1, aspectRatio: "1 / 1", borderRadius: 6, overflow: "hidden", outline: img === i + 1 ? `2px solid ${T.navy}` : "none", outlineOffset: 2 }}>
                <img src={g} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
              </button>
            ))}
          </div>
        )}
        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          <span style={{ background: T.yellow, borderRadius: 4, padding: "5px 12px", fontSize: 16, fontWeight: 500, color: T.ink }}>{skillName(p.skills[0])}</span>
          {p.expert && <span style={{ background: T.yellow, borderRadius: 4, padding: "5px 12px", fontSize: 16, fontWeight: 500, color: T.ink }}>Experts Choice</span>}
        </div>
        <h1 style={{ margin: "18px 0 10px", fontSize: 25, fontWeight: 600, color: T.ink }}>{p.name}</h1>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15, color: T.ink }}><span style={{ display: "inline-flex" }}>{[0, 1, 2, 3, 4].map((n) => <span key={n} style={{ opacity: n < 4 ? 1 : 0.55 }}>{MI.star(16)}</span>)}</span> (221)</span>
        <p style={{ margin: "16px 0 0", fontSize: 15.5, lineHeight: 1.45, color: T.text }}>{blurb}</p>
        <div style={{ fontSize: 16, fontWeight: 500, color: T.ink, margin: "22px 0 14px" }}>Purchase Options</div>
        <div role="radiogroup" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {(["buy", "rent"] as const).map((m) => {
            const on = mode === m;
            return (
              <button key={m} role="radio" aria-checked={on} onClick={() => setMode(m)} className="cd-press" style={{ ...unbtn, height: 108, borderRadius: 6, textAlign: "center", background: on ? T.navy : "#fff", color: on ? "#fff" : T.ink, border: `1.5px solid ${on ? T.navy : "#b7c2cc"}`, transition: "background-color 200ms, color 200ms" }}>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{money(m === "buy" ? p.price : p.rentPrice)}</div>
                <div style={{ fontSize: 15.5, marginTop: 8, lineHeight: 1.15 }}>{m === "buy" ? <>One-time<br />Purchase</> : "Rent per month"}</div>
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 62, margin: "26px 0 22px" }}>
          <span style={{ fontSize: 16, color: T.ink }}>Items:</span>
          <MStepper value={qty} onChange={setQty} wide />
        </div>
        <button className="cd-press" onClick={() => { s.addToCart(p.id, mode, qty, true); s.go({ name: "checkout" }); }} style={btn("navy", { width: "100%", height: 56, borderRadius: 10, fontSize: 16.5 })}>Buy Now</button>
        <button className="cd-press" onClick={() => s.addToCart(p.id, mode, qty)} style={btn("outline", { width: "100%", height: 56, borderRadius: 10, fontSize: 16.5, marginTop: 16, borderWidth: 1.5 })}>Add to Cart</button>
      </div>

      <section style={grey}>
        <h2 style={{ ...H2, fontWeight: 600, marginBottom: 18 }}>Expert Highlights</h2>
        {[[MI.brain(), "Cognitive Development", "Enhances problem-solving and spatial reasoning skills through hands-on play"], [MI.hand(), "Fine Motor Skills", "Carefully designed pieces help develop hand-eye coordination and dexterity"], [MI.globe(), "Safe Materials", "Made from sustainably sourced wood with non-toxic, child-safe finishes"]].map(([ic, t, d], i) => (
          <div key={i} style={{ display: "flex", gap: 14, marginBottom: 16 }}>
            <span style={{ lineHeight: 0, paddingTop: 2 }}>{ic}</span>
            <span><span style={{ display: "block", fontSize: 16, fontWeight: 600, color: T.ink, marginBottom: 4 }}>{t}</span><span style={{ fontSize: 15.5, color: T.text, lineHeight: 1.3 }}>{d}</span></span>
          </div>
        ))}
      </section>
      <section style={{ padding: "26px 24px 10px" }}>
        <h2 style={{ ...H2, fontWeight: 600, marginBottom: 16 }}>What You'll Learn</h2>
        <ul style={{ margin: 0, paddingLeft: 24, fontSize: 15.5, color: T.text, lineHeight: 1.3 }}>
          {["Stack and balance pieces to create stable structures", "Recognise colours, shapes and patterns", "Plan a build step by step and adjust when it falls", "Tell stories and play pretend with the finished build"].map((x) => <li key={x} style={{ marginBottom: 12 }}>{x}</li>)}
        </ul>
      </section>
      <section style={{ ...grey, marginTop: 10 }}>
        <h2 style={{ ...H2, fontWeight: 600, marginBottom: 16 }}>Product Details</h2>
        {[["Age Range", `${p.ages[0].split("-")[0]}-${p.ages[p.ages.length - 1].split("-")[1]} years`], ...Object.entries(DETAILS)].map(([k, v]) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", padding: "0 8px", fontSize: 15.5, color: T.text, marginBottom: 12 }}><span>{k}</span><span>{v}</span></div>
        ))}
      </section>
      <section style={{ padding: "26px 24px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <h2 style={{ ...H2, fontWeight: 600 }}>Verified Parent Reviews</h2>
          <button className="cd-link" onClick={() => setAllReviews((v) => !v)} style={{ ...unbtn, fontSize: 15.5, color: "#3a7fb0", textDecoration: "underline" }}>{allReviews ? "Less" : "See all"}</button>
        </div>
        {(allReviews ? reviews : reviews.slice(0, 3)).map((r, i) => (
          <div key={r.name + i} className={i >= 3 ? "cd-in" : undefined} style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15.5, color: T.ink }}><span style={{ fontWeight: 500 }}>{r.name}</span><span style={{ color: T.text }}>{r.when}</span></div>
            <div style={{ display: "flex", margin: "6px 0" }}>{[0, 1, 2, 3, 4].map((n) => <span key={n} style={{ opacity: n < r.stars ? 1 : 0.35 }}>{MI.star(16)}</span>)}</div>
            <div style={{ fontSize: 15.5, color: T.text, lineHeight: 1.3 }}>{r.text}</div>
          </div>
        ))}
        {!allReviews && <button className="cd-press" onClick={() => setAllReviews(true)} style={btn("navy", { width: "100%", height: 48, borderRadius: 10, fontSize: 16 })}>See all reviews</button>}
      </section>
      <MFooter />
    </div>
  );
}

export function MStepper({ value, onChange, wide }: { value: number; onChange: (n: number) => void; wide?: boolean }) {
  const b: CSSProperties = { ...unbtn, width: wide ? 42 : 34, height: "100%", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 17, color: T.ink };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", height: wide ? 44 : 42, border: "1.5px solid #c5ced6", borderRadius: wide ? 10 : 6, overflow: "hidden" }}>
      <button aria-label="Decrease quantity" disabled={value <= 1} style={{ ...b, opacity: value <= 1 ? 0.4 : 1 }} onClick={() => onChange(Math.max(1, value - 1))}>-</button>
      <span aria-live="polite" style={{ minWidth: wide ? 50 : 30, textAlign: "center", fontSize: 15.5, color: T.ink }}>{value}</span>
      <button aria-label="Increase quantity" style={b} onClick={() => onChange(value + 1)}>+</button>
    </span>
  );
}

// ── cart ──
export function MCart() {
  const s = useSite();
  const [agree, setAgree] = useState(false);
  const t = totals(s.cart);
  const count = s.cart.reduce((n, i) => n + i.qty, 0);
  const recs = PRODUCTS.filter((p) => !s.cart.some((c) => c.id === p.id)).slice(0, 6);
  const sq = (danger: boolean): CSSProperties => ({ ...unbtn, width: 32, height: 32, borderRadius: 6, border: `1px solid ${danger ? "#f3c4c4" : "#cfd8df"}`, display: "flex", alignItems: "center", justifyContent: "center" });
  return (
    <div>
      <MHeader />
      <MCrumb trail={[{ label: "Home", to: { name: "home" } }, { label: "Cart" }]} />
      <h1 style={{ margin: 0, padding: "22px 24px 18px", fontSize: 27, fontWeight: 600, color: T.ink }}>Shopping Cart ({count} item{count === 1 ? "" : "s"})</h1>
      {s.cart.length === 0 ? (
        <div className="cd-in" style={{ textAlign: "center", padding: "26px 24px 10px", color: T.text }}>
          <div style={{ width: 76, height: 76, borderRadius: "50%", background: T.chip, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>{MI.bag(T.navy)}</div>
          <div style={{ fontSize: 19, fontWeight: 600, color: T.ink, marginBottom: 6 }}>Your cart is empty</div>
          <div style={{ fontSize: 15, marginBottom: 20 }}>Discover toys that grow with your child.</div>
          <button className="cd-press" onClick={() => s.go({ name: "catalog" })} style={btn("navy", { padding: "13px 30px", fontSize: 16, borderRadius: 10 })}>Browse the catalog</button>
        </div>
      ) : (
        <>
          {s.cart.map((it) => {
            const p = byId(it.id);
            const unit = itemPrice(p, it.mode);
            return (
              <div key={it.key} className="cd-in" style={{ display: "flex", gap: 8, padding: "0 16px 0 16px", marginBottom: 32 }}>
                <button onClick={() => s.go({ name: "product", id: p.id })} aria-label={p.name} style={{ ...unbtn, width: 120, height: 120, borderRadius: 6, overflow: "hidden", flexShrink: 0 }}>
                  <img src={p.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
                </button>
                <div style={{ flex: 1, minWidth: 0, paddingLeft: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 6 }}>
                    <div style={{ minWidth: 0 }}>
                      <button onClick={() => s.setMode(it.key, it.mode === "buy" ? "rent" : "buy")} title="Switch between purchase and rent" className="cd-press" style={{ ...unbtn, background: T.navy, color: "#fff", fontSize: 15.5, fontWeight: 500, padding: "2px 12px", borderRadius: 3 }}>{it.mode === "buy" ? "PURCHASE" : "RENT"}</button>
                      <div style={{ fontSize: 16, fontWeight: 600, color: T.ink, marginTop: 8, lineHeight: 1.2 }}>{p.name}</div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                      <button aria-label="Edit item" className="cd-press" onClick={() => s.go({ name: "product", id: p.id })} style={sq(false)}>{Ico.pencil(T.ink, 16)}</button>
                      <button aria-label="Remove item" className="cd-press" onClick={() => s.remove(it.key)} style={sq(true)}>{Ico.trash("#e05555", 16)}</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 4 }}>
                    <MStepper value={it.qty} onChange={(n) => s.setQty(it.key, n)} />
                    <div style={{ textAlign: "center", lineHeight: 1.15 }}>
                      <div key={unit * it.qty} className="cd-fade" style={{ fontSize: 19, fontWeight: 700, color: T.ink }}>{money(unit * it.qty)}</div>
                      {it.mode === "buy" && p.oldPrice ? <div style={{ fontSize: 14.5, color: T.muted, textDecoration: "line-through" }}>{money(p.oldPrice * it.qty)}</div> : <div style={{ fontSize: 13.5, color: T.muted }}>/ month</div>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <label style={{ display: "flex", gap: 14, alignItems: "flex-start", background: "#f6f9fb", padding: "16px 24px 20px", cursor: "pointer" }}>
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ accentColor: T.navy, width: 20, height: 20, marginTop: 2, flexShrink: 0 }} />
            <span>
              <span style={{ display: "block", fontSize: 16, color: T.ink, lineHeight: 1.25 }}>I agree to the rental terms and return policy</span>
              <span style={{ display: "block", fontSize: 15, color: T.text, lineHeight: 1.35, marginTop: 8 }}>Rental items must be returned within the specified timeframe in good condition. <button type="button" className="cd-link" onClick={(e) => { e.preventDefault(); s.go({ name: "help" }); }} style={{ ...unbtn, textDecoration: "underline", color: "#3f6e86" }}>Read full terms</button></span>
            </span>
          </label>
        </>
      )}

      {recs.length > 0 && (
        <section style={{ padding: "18px 0 0" }}>
          <h2 style={{ ...H2, padding: `0 ${PX}px`, marginBottom: 16 }}>Recommended items</h2>
          <div className="cd-rail" style={{ display: "flex", gap: 32, overflowX: "auto", padding: "0 32px 6px" }}>
            {recs.map((p) => (
              <div key={p.id} className="cd-card" style={{ width: 118, flexShrink: 0, textAlign: "center" }}>
                <button onClick={() => s.go({ name: "product", id: p.id })} aria-label={p.name} style={{ ...unbtn, display: "block", width: 118, height: 120, overflow: "hidden" }}><img src={p.image} alt="" className="cd-zoom" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} /></button>
                <div style={{ fontSize: 15, color: T.ink, marginTop: 8, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                <div style={{ fontSize: 15.5, fontWeight: 700, color: T.ink, margin: "4px 0 8px" }}>{money(p.price)}</div>
                <button className="cd-press" onClick={() => s.addToCart(p.id)} style={btn("outline", { padding: "5px 18px", fontSize: 14, borderWidth: 1.5 })}>Add</button>
              </div>
            ))}
          </div>
        </section>
      )}

      {s.cart.length > 0 && (
        <section style={{ padding: "34px 24px 0" }}>
          <h2 style={{ ...H2, fontWeight: 600, marginBottom: 18 }}>Order Summary</h2>
          {[["Purchase Subtotal", money(t.purchases)], ["Rental Subtotal", money(t.rentals)], ["Shipping", t.shipping === 0 ? "FREE" : money(t.shipping)]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 15.5, color: T.text, marginBottom: 12 }}><span>{k}</span><span key={v} className="cd-fade" style={{ color: v === "FREE" ? "#22a447" : T.ink, fontWeight: v === "FREE" ? 600 : 500 }}>{v}</span></div>
          ))}
          <div style={{ borderTop: `1px solid ${T.line}`, margin: "4px 0 14px" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: T.ink }}>Total Amount</span>
            <span key={t.subtotal + t.shipping} className="cd-fade" style={{ fontSize: 23, fontWeight: 700, color: T.ink }}>{money(t.subtotal + t.shipping)}</span>
          </div>
          {t.rentals > 0 && <div style={{ background: "#e8f5f9", borderRadius: 6, padding: "11px 16px", fontSize: 15.5, color: T.text, marginTop: 14 }}>Rental items Due Today: {money(t.rentals)}/month</div>}
          <button className="cd-press" onClick={() => s.go({ name: "checkout" })} style={btn("navy", { width: "100%", height: 56, borderRadius: 12, fontSize: 16.5, marginTop: 18 })}>Proceed to Checkout</button>
        </section>
      )}
      <MFooter />
    </div>
  );
}

// ── checkout ──
export function MCheckout() {
  const s = useSite();
  const [method, setMethod] = useState<"standard" | "express">("standard");
  const [wallet, setWallet] = useState<null | "gpay" | "paypal" | "applepay">(null);
  const [v, setV] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [reached, setReached] = useState(0);
  const shipRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const t = totals(s.cart, method);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    let x = e.target.value;
    if (k === "card") x = x.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
    if (k === "exp") { x = x.replace(/\D/g, "").slice(0, 4); if (x.length > 2) x = `${x.slice(0, 2)}/${x.slice(2)}`; }
    if (k === "cvv") x = x.replace(/\D/g, "").slice(0, 4);
    setV((o) => ({ ...o, [k]: x }));
    if (!["card", "exp", "cvv"].includes(k)) setReached(1);
  };
  const field = (k: string, label: string, ph: string) => (
    <label style={{ display: "block", fontSize: 15.5, color: T.ink, marginTop: 16 }}>
      {label} *
      <input className="cd-field" value={v[k] ?? ""} onChange={set(k)} placeholder={ph} inputMode={["card", "exp", "cvv", "zip", "phone"].includes(k) ? "numeric" : undefined} style={{ display: "block", width: "100%", marginTop: 8, height: 48, border: "1.5px solid #b7c2cc", borderRadius: 6, padding: "0 16px", fontFamily: T.font, fontSize: 15.5, color: T.ink, outline: "none", background: "#fff" }} />
    </label>
  );
  const head = (txt: string) => <h2 style={{ ...H2, fontWeight: 600, margin: "0 0 4px" }}>{txt}</h2>;
  const complete = () => {
    if (busy) return;
    setBusy(true);
    setReached(1);
    timer.current = window.setTimeout(() => {
      const placed = new Date();
      const order: Order = {
        number: `ORD-${Math.floor(1000000 + Math.random() * 9000000)}`, items: s.cart, total: t.total, subtotal: t.subtotal, shipping: t.shipping, tax: t.tax, express: method === "express",
        email: v.email ?? "", method: wallet ?? "card", name: v.name, street: v.street, city: v.city, state: v.state, zip: v.zip, placed: placed.toISOString(),
      };
      s.clearCart();
      s.go({ name: "confirm", order });
    }, 1500);
  };
  if (s.cart.length === 0) {
    return (
      <div>
        <MHeader />
        <div className="cd-in" style={{ textAlign: "center", padding: "70px 24px", color: T.text }}>
          <div style={{ fontSize: 19, fontWeight: 600, color: T.ink, marginBottom: 8 }}>Nothing to check out yet</div>
          <button className="cd-press" onClick={() => s.go({ name: "catalog" })} style={btn("navy", { marginTop: 12, padding: "13px 28px", fontSize: 16, borderRadius: 10 })}>Browse the catalog</button>
        </div>
        <MFooter />
      </div>
    );
  }
  const walletBtn = (k: "gpay" | "paypal" | "applepay", content: ReactNode) => (
    <button key={k} aria-pressed={wallet === k} aria-label={{ gpay: "Google Pay", paypal: "PayPal", applepay: "Apple Pay" }[k]} onClick={() => setWallet((w) => (w === k ? null : k))} className="cd-press" style={{ ...unbtn, flex: 1, height: 56, borderRadius: 8, border: `${wallet === k ? 2.5 : 1.5}px solid ${wallet === k ? T.navy : "#b7c2cc"}`, background: wallet === k ? "#eef6fb" : "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{content}</button>
  );
  return (
    <div>
      <MHeader />
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "18px 24px 0" }}>
        {[["1", "Payment"], ["2", "Shipping"]].map(([n, l], i) => (
          <span key={l} style={{ display: "contents" }}>
            {i === 1 && <span style={{ flex: 1, height: 3, borderRadius: 2, background: reached ? T.navy : "#cdd5dc", transition: "background-color 300ms" }} />}
            <button onClick={() => (i === 1 ? shipRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }) : setReached(0))} style={{ ...unbtn, display: "inline-flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: reached === i ? 600 : 500, color: reached >= i ? T.ink : T.muted }}>
              <span style={{ width: 32, height: 32, borderRadius: "50%", background: reached >= i ? T.ink : "#cdd5dc", color: reached >= i ? "#fff" : T.text, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 15, transition: "background-color 300ms" }}>{n}</span>{l}
            </button>
          </span>
        ))}
      </div>

      <section style={{ padding: "32px 24px 0" }}>
        {head("Payment Information")}
        <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
          {walletBtn("gpay", <span style={{ fontSize: 21, fontWeight: 500, color: "#5f6368", display: "inline-flex", alignItems: "center", gap: 3 }}><b style={{ background: "conic-gradient(from -45deg, #ea4335 0 25%, #4285f4 0 50%, #34a853 0 75%, #fbbc05 0)", WebkitBackgroundClip: "text", color: "transparent", fontWeight: 700 }}>G</b>Pay</span>)}
          {walletBtn("paypal", <svg viewBox="0 0 24 24" width="26" height="26"><path d="M7.4 21H4.2c-.3 0-.5-.3-.5-.6L6.6 3.5c.1-.3.3-.5.6-.5h6.2c3.3 0 5.3 1.7 4.8 4.6-.6 3.6-3 5.2-6.4 5.2H9.8c-.3 0-.6.2-.6.5z" fill="#253b80" /><path d="M19.6 8.2c-.6 3.6-3 5.6-6.4 5.6h-1.5c-.3 0-.6.2-.6.5L10.2 20.5c0 .3.2.5.5.5h2.6c.3 0 .5-.2.6-.5l.6-3.6c0-.3.3-.5.6-.5h.7c3 0 5.1-1.4 5.6-4.6.3-1.5 0-2.9-1.2-3.6z" fill="#179bd7" /></svg>)}
          {walletBtn("applepay", <span style={{ fontSize: 21, fontWeight: 600, color: "#000", display: "inline-flex", alignItems: "center", gap: 2, fontFamily: "-apple-system, 'Helvetica Neue', sans-serif" }}><svg viewBox="0 0 24 24" width="18" height="18" fill="#000"><path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.7zM14.1 5.6c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z" /></svg>Pay</span>)}
        </div>
        {wallet ? (
          <div className="cd-in" style={{ marginTop: 16, background: "#eef6fb", borderRadius: 8, padding: "13px 16px", fontSize: 15, color: T.ink }}>
            You'll confirm with {{ gpay: "Google Pay", paypal: "PayPal", applepay: "Apple Pay" }[wallet]} when you complete the order. <button onClick={() => setWallet(null)} className="cd-link" style={{ ...unbtn, textDecoration: "underline", color: "#3f6e86" }}>Use a card</button>
          </div>
        ) : (
          <div className="cd-in">
            <div style={{ fontSize: 17, fontWeight: 600, color: T.ink, margin: "18px 0 0" }}>Or</div>
            {field("card", "Card Number", "1234 5678 9012 3456")}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>{field("exp", "Expiration", "MM/YY")}{field("cvv", "CVV", "123")}</div>
          </div>
        )}
      </section>

      <section style={{ padding: "38px 24px 0" }}>
        {head("Contact Information")}
        {field("email", "Email Address", "Enter your email address")}
      </section>

      <section ref={shipRef} style={{ padding: "38px 24px 22px", scrollMarginTop: 8 }}>
        {head("Shipping Address")}
        {field("name", "Full Name", "First and last name")}
        {field("street", "Street Address", "123 Main St, Apt 4B")}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 100px", gap: 12 }}>{field("city", "City", "City")}{field("state", "State", "NY")}</div>
        {field("zip", "ZIP Code", "12345")}
        {field("phone", "Phone Number", "(555) 123-4567")}
      </section>

      <section style={{ background: "#f8fafc", padding: "32px 24px 30px" }}>
        {head("Shipping Method")}
        <div role="radiogroup" style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 14 }}>
          {([["standard", "Standard Shipping", "5-7 business days", t.subtotal >= SHIP.freeOver ? "FREE" : money(SHIP.standard)], ["express", "Express Shipping", "2-3 business days", money(SHIP.express)]] as const).map(([k, l, d, price]) => {
            const on = method === k;
            return (
              <button key={k} role="radio" aria-checked={on} onClick={() => setMethod(k)} className="cd-press" style={{ ...unbtn, height: 80, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px", borderRadius: 8, background: on ? T.navy : "#fff", color: on ? "#fff" : T.ink, border: `1.5px solid ${on ? T.ink : "#b7c2cc"}`, transition: "background-color 200ms, color 200ms" }}>
                <span><span style={{ display: "block", fontSize: 16, fontWeight: 600 }}>{l}</span><span style={{ fontSize: 15.5, opacity: 0.85 }}>{d}</span></span>
                <span style={{ fontSize: 15.5, fontWeight: 600 }}>{price}</span>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 44 }}>{head("Order Summary")}</div>
        {s.cart.map((it) => {
          const p = byId(it.id);
          return (
            <div key={it.key} style={{ display: "flex", gap: 26, padding: "14px 0", borderBottom: `1px solid ${T.line}` }}>
              <img src={p.image} alt="" style={{ width: 80, height: 80, borderRadius: 6, objectFit: "cover", flexShrink: 0 }} draggable={false} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <div style={{ minWidth: 0 }}>
                    <span style={{ background: T.navy, color: "#fff", fontSize: 14.5, padding: "1px 8px", borderRadius: 2 }}>{it.mode === "buy" ? "PURCHASE" : "RENT"}</span>
                    <div style={{ fontSize: 16, fontWeight: 600, color: T.ink, marginTop: 8 }}>{p.name}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button aria-label="Edit item" className="cd-press" onClick={() => s.go({ name: "product", id: p.id })} style={{ ...unbtn, width: 32, height: 32, borderRadius: 6, background: "#eef2f5", display: "flex", alignItems: "center", justifyContent: "center" }}>{Ico.pencil(T.ink, 15)}</button>
                    <button aria-label="Remove item" className="cd-press" onClick={() => s.remove(it.key)} style={{ ...unbtn, width: 32, height: 32, borderRadius: 6, background: "#fde2e2", display: "flex", alignItems: "center", justifyContent: "center" }}>{Ico.trash("#e05555", 15)}</button>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontSize: 15.5, color: T.text, paddingRight: 34 }}><span>Qty: {it.qty}</span><b style={{ color: T.ink }}>{money(itemPrice(p, it.mode) * it.qty)}</b></div>
              </div>
            </div>
          );
        })}
        <div style={{ paddingTop: 16 }}>
          {[["Items Subtotal", money(t.subtotal)], ["Shipping", t.shipping === 0 ? "FREE" : money(t.shipping)], ["Tax", money(t.tax)]].map(([k, val]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 15.5, color: T.text, marginBottom: 12, paddingRight: 10 }}><span>{k}</span><span key={val} className="cd-fade" style={{ color: val === "FREE" ? "#22a447" : T.ink, fontWeight: 600 }}>{val}</span></div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: T.ink }}>Total to Pay Now</span>
            <span key={t.total} className="cd-fade" style={{ fontSize: 23, fontWeight: 700, color: T.ink }}>{money(t.total)}</span>
          </div>
        </div>
        <button onClick={complete} disabled={busy} className="cd-press" style={btn("navy", { width: "100%", height: 56, borderRadius: 10, fontSize: 16.5, marginTop: 18, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, cursor: busy ? "progress" : "pointer" })}>
          {busy ? <><span className="cd-spin" /> Processing…</> : "Complete Order"}
        </button>
        <p style={{ margin: "18px 0 0", textAlign: "center", fontSize: 15.5, color: T.text, lineHeight: 1.3 }}>By placing your order, you agree to our Terms of Service and Privacy Policy</p>
      </section>
      <MFooter />
    </div>
  );
}

// ── confirmation ──
export function MConfirm({ order }: { order: Order }) {
  const s = useSite();
  const [receipt, setReceipt] = useState(false);
  const placed = order.placed ? new Date(order.placed) : new Date();
  const eta = new Date(placed);
  eta.setDate(eta.getDate() + (order.express ? 3 : 7));
  const fmt = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const card: CSSProperties = { background: "#fff", borderRadius: 12, boxShadow: "0 2px 10px rgba(18,36,62,0.07)", padding: "26px 24px", margin: "0 24px 24px" };
  const iconDot = (ic: ReactNode, bg: string) => <span style={{ width: 36, height: 36, borderRadius: "50%", background: bg, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{ic}</span>;
  const addr = [order.street, [order.city, [order.state, order.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean);
  const steps: [string, string][] = [
    ["Order Processing", "We're preparing your items for shipment. This typically takes 1-2 business days."],
    ["Shipment Notification", "You'll receive an email with tracking information once your order ships."],
    ["Delivery", `Your order will arrive at your doorstep within ${order.express ? "2-3" : "5-7"} business days.`],
    ["Play & Learn", "Enjoy your new educational toys! Share your experience with us."],
  ];
  const sub = order.subtotal ?? order.total;
  return (
    <div style={{ background: "#f8fafc" }}>
      <MHeader />
      <div style={{ height: 48 }} />
      <div className="cd-in" style={{ ...card, textAlign: "center", padding: "32px 32px 40px" }}>
        <span className="cd-pop" style={{ width: 96, height: 96, borderRadius: "50%", background: "#22a447", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ width: 64, height: 64, borderRadius: "50%", border: "4px solid #fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{Ico.check("#fff", 34)}</span>
        </span>
        <h1 style={{ margin: "18px 0 14px", fontSize: 29, fontWeight: 600, color: T.ink }}>Order Confirmed!</h1>
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: T.muted }}>Thank you for your purchase. We've received your order and will process it shortly.</p>
        <div style={{ borderTop: `1px solid ${T.line}`, marginTop: 32, paddingTop: 24, display: "grid", gridTemplateColumns: "1fr 1fr", textAlign: "left", gap: 12 }}>
          <div><div style={{ fontSize: 14.5, color: T.text }}>Order Number</div><div style={{ fontSize: 17, fontWeight: 600, color: T.ink, marginTop: 6 }}>{order.number}</div></div>
          <div><div style={{ fontSize: 14.5, color: T.text }}>Order Date</div><div style={{ fontSize: 17, fontWeight: 600, color: T.ink, marginTop: 6, lineHeight: 1.6 }}>{fmt(placed)}</div></div>
        </div>
      </div>

      <div className="cd-in" style={card}>
        <h2 style={{ ...H2, fontWeight: 600, marginBottom: 18 }}>Order Summary</h2>
        {order.items.map((it) => {
          const p = byId(it.id);
          return (
            <div key={it.key} style={{ display: "flex", gap: 16, marginBottom: 16 }}>
              <span style={{ width: 80, height: 80, borderRadius: 10, background: "#f4f6f8", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{MI.box()}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 16, color: T.ink }}><span>{p.fullName ?? p.name}</span><b style={{ fontWeight: 600 }}>{money(itemPrice(p, it.mode) * it.qty)}</b></div>
                <div style={{ fontSize: 13.5, color: T.text, marginTop: 4 }}>{it.mode === "buy" ? "Purchase" : "Rent (30 days)"} · Quantity: {it.qty}</div>
              </div>
            </div>
          );
        })}
        <div style={{ borderTop: `1px solid ${T.line}`, paddingTop: 14 }}>
          {[["Subtotal", money(sub)], ["Shipping", (order.shipping ?? 0) === 0 ? "FREE" : money(order.shipping!)], ...(order.tax ? [["Tax", money(order.tax)]] : [])].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 15.5, color: T.text, marginBottom: 10 }}><span>{k}</span><span style={{ color: v === "FREE" ? "#22a447" : T.ink, fontWeight: 600 }}>{v}</span></div>
          ))}
          <div style={{ borderTop: `1px solid ${T.line}`, paddingTop: 14, display: "flex", justifyContent: "space-between", fontSize: 17, fontWeight: 600, color: T.ink }}><span>Total</span><span>{money(order.total)}</span></div>
        </div>
      </div>

      <div className="cd-in" style={card}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>{iconDot(MI.truck(), "#d9edf5")}<h2 style={{ ...H2, fontWeight: 600 }}>Shipping Address</h2></div>
        <div style={{ fontSize: 16, color: T.ink, marginBottom: 6 }}>{order.name || "Guest customer"}</div>
        {addr.length ? addr.map((l) => <div key={l} style={{ fontSize: 15.5, color: T.text, lineHeight: 1.8 }}>{l}</div>) : <div style={{ fontSize: 15.5, color: T.text }}>Address to be confirmed by email</div>}
        <div style={{ borderTop: `1px solid ${T.line}`, marginTop: 16, paddingTop: 16 }}>
          <div style={{ fontSize: 14.5, color: T.ink }}>Shipping Method</div>
          <div style={{ fontSize: 14.5, color: T.text, marginTop: 6 }}>{order.express ? "Express Shipping (2-3 business days)" : "Standard Shipping (5-7 business days)"}</div>
        </div>
      </div>

      <div className="cd-in" style={card}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>{iconDot(MI.cal(), "#fbeaa7")}<h2 style={{ ...H2, fontWeight: 600 }}>Estimated Delivery</h2></div>
        <div style={{ fontSize: 23, fontWeight: 600, color: T.ink }}>{fmt(eta)}</div>
        <div style={{ fontSize: 14, color: T.text, marginTop: 10, lineHeight: 1.45 }}>You'll receive a tracking number via email{order.email ? ` at ${order.email}` : ""} once your order ships.</div>
      </div>

      <div className="cd-in" style={card}>
        <h2 style={{ ...H2, fontWeight: 600, marginBottom: 22 }}>What's Next?</h2>
        {steps.map(([t, d], i) => (
          <div key={t} style={{ display: "flex", gap: 16, marginBottom: 20 }}>
            <span style={{ width: 32, height: 32, borderRadius: "50%", background: "#d9edf5", color: T.ink, fontSize: 14, fontWeight: 600, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</span>
            <span><span style={{ display: "block", fontSize: 16, fontWeight: 500, color: T.ink, marginBottom: 6 }}>{t}</span><span style={{ fontSize: 14, color: T.muted, lineHeight: 1.45 }}>{d}</span></span>
          </div>
        ))}
      </div>

      <div style={{ padding: "0 24px" }}>
        <button className="cd-press" onClick={() => s.go({ name: "catalog" })} style={btn("navy", { width: "100%", height: 56, borderRadius: 999, fontSize: 16.5 })}>Continue Shopping</button>
        <button className="cd-press" onClick={() => setReceipt(true)} style={btn("outline", { width: "100%", height: 58, borderRadius: 999, fontSize: 16.5, marginTop: 16, borderWidth: 1.5, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 })}>{MI.print()} Print Receipt</button>
      </div>
      <MFooter />

      {receipt && (
        <Sheet title="Receipt" onClose={() => setReceipt(false)}>
          <div style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 13, color: T.ink, background: "#fafbfc", border: `1px dashed ${T.line}`, borderRadius: 8, padding: 14, lineHeight: 1.6 }}>
            <div style={{ textAlign: "center", fontWeight: 700 }}>CURIO · {order.number}</div>
            <div style={{ textAlign: "center", marginBottom: 8 }}>{placed.toLocaleDateString("en-US")}</div>
            {order.items.map((it) => { const p = byId(it.id); return <div key={it.key} style={{ display: "flex", justifyContent: "space-between", gap: 10 }}><span>{it.qty}× {p.name}</span><span>{money(itemPrice(p, it.mode) * it.qty)}</span></div>; })}
            <div style={{ borderTop: `1px dashed ${T.line}`, margin: "8px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}><span>TOTAL</span><span>{money(order.total)}</span></div>
          </div>
          <button className="cd-press" onClick={() => { setReceipt(false); s.toast("Receipt sent to your email"); }} style={btn("navy", { width: "100%", marginTop: 14, padding: "14px", fontSize: 16, borderRadius: 10 })}>Email me a copy</button>
        </Sheet>
      )}
    </div>
  );
}
