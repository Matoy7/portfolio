import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AGES, BRANDS, discount, PRICE_RANGES, PRODUCTS, SKILLS, type Age, type Skill } from "./data";
import { Breadcrumb, btn, Footer, Header, Ico, NO_FILTERS, ProductCard, useSite, type Filters } from "./ui";
import { T } from "./tokens";

const PAGE = 12;

export function Catalog() {
  const s = useSite();
  const N = s.narrow;
  const f = s.filters;
  const [shown, setShown] = useState(PAGE);
  const [q, setQ] = useState(f.q);
  useEffect(() => setQ(f.q), [f.q]);
  useEffect(() => setShown(PAGE), [f]);

  const list = useMemo(() => {
    const qq = f.q.trim().toLowerCase();
    let r = PRODUCTS.filter((p) => {
      if (qq && !(`${p.name} ${p.fullName ?? ""} ${p.skills.join(" ")} ${p.ages.map((a) => `age ${a}`).join(" ")} ${p.brand}`.toLowerCase().includes(qq))) return false;
      if (f.skills.length && !f.skills.some((k) => p.skills.includes(k))) return false;
      if (f.ages.length && !f.ages.some((a) => p.ages.includes(a))) return false;
      if (f.brands.length && !f.brands.includes(p.brand)) return false;
      if (f.prices.length && !f.prices.some((l) => { const r = PRICE_RANGES.find((x) => x.label === l)!; return p.price >= r.min && p.price < r.max; })) return false;
      if (f.rent && !p.rentable) return false;
      if (f.expert && !p.expert) return false;
      if (f.deals && discount(p) < 14) return false;
      return true;
    });
    if (f.sort === "price-asc") r = [...r].sort((a, b) => a.price - b.price);
    if (f.sort === "price-desc") r = [...r].sort((a, b) => b.price - a.price);
    if (f.sort === "rating") r = [...r].sort((a, b) => b.reviews - a.reviews);
    return r;
  }, [f]);

  const set = (patch: Partial<Filters>) => s.setFilters((x) => ({ ...x, ...patch }));
  const toggle = <K extends "skills" | "ages" | "prices" | "brands">(k: K, v: Filters[K][number]) =>
    s.setFilters((x) => { const arr = x[k] as string[]; return { ...x, [k]: arr.includes(v as string) ? arr.filter((y) => y !== v) : [...arr, v] }; });

  const chips: { label: string; clear: () => void }[] = [
    ...f.ages.map((a) => ({ label: `Age: ${a}`, clear: () => toggle("ages", a) })),
    ...f.skills.map((k) => ({ label: `Skill: ${k}`, clear: () => toggle("skills", k) })),
    ...f.prices.map((p) => ({ label: p, clear: () => toggle("prices", p) })),
    ...f.brands.map((b) => ({ label: b, clear: () => toggle("brands", b as (typeof BRANDS)[number]) })),
    ...(f.q ? [{ label: `“${f.q}”`, clear: () => set({ q: "" }) }] : []),
  ];

  return (
    <div>
      <Header />
      <Breadcrumb trail={[{ label: "Home", to: { name: "home" } }, { label: "Catalog" }]} />
      <div style={{ padding: N ? "14px 18px 0" : "14px 22px 0" }}>
        <form onSubmit={(e) => { e.preventDefault(); set({ q: q.trim() }); }} style={{ display: "flex", alignItems: "center", gap: 10, width: N ? "100%" : 470, maxWidth: "100%", boxSizing: "border-box", border: `1.5px solid ${T.teal}`, borderRadius: 4, padding: "9px 14px" }}>
          {Ico.search(T.muted, 17)}
          <input value={q} onChange={(e) => { setQ(e.target.value); set({ q: e.target.value }); }} placeholder="Search by toy, skill, or age..." aria-label="Search toys" style={{ flex: 1, border: 0, outline: "none", fontFamily: T.font, fontSize: 14, color: T.ink, background: "transparent", minWidth: 0 }} />
          {q && <button type="button" aria-label="Clear search" onClick={() => { setQ(""); set({ q: "" }); }} style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>{Ico.close(T.muted, 11)}</button>}
        </form>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
          <Menu label="Skill" active={f.skills.length > 0} items={SKILLS.map((k) => ({ label: k, on: f.skills.includes(k), toggle: () => toggle("skills", k as Skill) }))} />
          <Menu label="Age" active={f.ages.length > 0} items={AGES.map((a) => ({ label: `Age ${a}`, on: f.ages.includes(a), toggle: () => toggle("ages", a as Age) }))} />
          <Menu label="Price" active={f.prices.length > 0} items={PRICE_RANGES.map((r) => ({ label: r.label, on: f.prices.includes(r.label), toggle: () => toggle("prices", r.label) }))} />
          <Menu label="Brand" active={f.brands.length > 0} items={BRANDS.map((b) => ({ label: b, on: f.brands.includes(b), toggle: () => toggle("brands", b) }))} />
          <span style={{ flex: 1 }} />
          <Check label="Rent" on={f.rent} onChange={() => set({ rent: !f.rent })} />
          <Check label="Expert Choice" on={f.expert} onChange={() => set({ expert: !f.expert })} />
          <Check label="Discounts" on={f.deals} onChange={() => set({ deals: !f.deals })} />
        </div>

        {chips.length > 0 && (
          <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap", alignItems: "center" }}>
            {chips.map((c) => (
              <span key={c.label} className="cd-in" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: T.chip, border: `1px solid ${T.teal}`, borderRadius: 4, padding: "4px 8px", fontSize: 13, color: T.ink }}>
                {c.label}
                <button aria-label={`Remove ${c.label}`} onClick={c.clear} style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>{Ico.close(T.ink, 10)}</button>
              </span>
            ))}
            <button className="cd-link" onClick={() => s.setFilters({ ...NO_FILTERS, sort: f.sort })} style={{ all: "unset", cursor: "pointer", fontSize: 13, color: "#3a7fb0", marginLeft: 4 }}>Clear all</button>
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
          <span style={{ fontSize: 14, color: T.text }}>Showing {list.length} results</span>
          <Menu
            label={`Sort: ${{ relevant: "Relevant", "price-asc": "Price: Low to High", "price-desc": "Price: High to Low", rating: "Most Reviewed" }[f.sort]}`}
            dark
            align="right"
            single
            items={([["relevant", "Relevant"], ["price-asc", "Price: Low to High"], ["price-desc", "Price: High to Low"], ["rating", "Most Reviewed"]] as const).map(([k, l]) => ({ label: l, on: f.sort === k, toggle: () => set({ sort: k }) }))}
          />
        </div>
      </div>

      {list.length === 0 ? (
        <div style={{ textAlign: "center", padding: "70px 20px", color: T.text }}>
          <div style={{ fontSize: 20, fontWeight: 600, color: T.ink, marginBottom: 8 }}>No toys match these filters</div>
          <div style={{ fontSize: 15, marginBottom: 20 }}>Try removing a filter or searching for something else.</div>
          <button className="cd-press" style={btn("navy")} onClick={() => s.setFilters(NO_FILTERS)}>Clear filters</button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: N ? "1fr 1fr" : "repeat(4, 1fr)", gap: N ? 16 : 32, rowGap: N ? 28 : 48, padding: N ? "22px 18px 0" : "22px 32px 0" }}>
          {list.slice(0, shown).map((p) => <ProductCard key={p.id} p={p} variant="catalog" />)}
        </div>
      )}
      {list.length > shown && (
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button className="cd-press" style={btn("navy", { borderRadius: 6, padding: "12px 30px" })} onClick={() => setShown((n) => n + PAGE)}>Load More</button>
        </div>
      )}
      <Footer />
    </div>
  );
}

function Check({ label, on, onChange }: { label: string; on: boolean; onChange: () => void }) {
  return (
    <button role="checkbox" aria-checked={on} onClick={onChange} className="cd-press" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: T.font, fontSize: 14, color: T.ink, background: on ? T.chip : "#fff", border: `1.5px solid ${on ? T.teal : "#c9d3db"}`, borderRadius: 4, padding: "6px 10px", cursor: "pointer" }}>
      <span style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${on ? T.navy : "#9aa8b8"}`, background: on ? T.navy : "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{on && Ico.check("#fff", 10)}</span>
      {label}
    </button>
  );
}

/** Filter / sort dropdown. */
function Menu({ label, items, active, dark, align = "left", single }: { label: ReactNode; items: { label: string; on: boolean; toggle: () => void }[]; active?: boolean; dark?: boolean; align?: "left" | "right"; single?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", off);
    return () => document.removeEventListener("pointerdown", off);
  }, [open]);
  const filled = dark || active;
  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="cd-press" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: T.font, fontSize: 14, fontWeight: 500, padding: "6px 12px", borderRadius: 4, cursor: "pointer", background: filled ? T.navy : "#fff", color: filled ? "#fff" : T.ink, border: `1.5px solid ${filled ? T.navy : "#c9d3db"}` }}>
        {label} {Ico.chevron(filled ? "#fff" : T.ink, 12)}
      </button>
      {open && (
        <div role="listbox" className="cd-drop" style={{ position: "absolute", [align]: 0, top: "calc(100% + 6px)", zIndex: 30, background: "#fff", border: `1px solid ${T.lineSoft}`, borderRadius: 10, boxShadow: "0 12px 28px rgba(18,36,62,0.16)", padding: 6, minWidth: 190 }}>
          {items.map((it) => (
            <button key={it.label} role="option" aria-selected={it.on} className="cd-menuitem" onClick={() => { it.toggle(); if (single) setOpen(false); }} style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, width: "100%", boxSizing: "border-box", padding: "8px 10px", borderRadius: 7, fontSize: 14, color: T.ink, fontWeight: it.on ? 700 : 500 }}>
              {!single && <span style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${it.on ? T.navy : "#9aa8b8"}`, background: it.on ? T.navy : "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{it.on && Ico.check("#fff", 10)}</span>}
              {it.label}
              {single && it.on && <span style={{ marginLeft: "auto" }}>{Ico.check(T.navy, 13)}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
