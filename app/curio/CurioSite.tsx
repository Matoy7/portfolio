import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { byId, type Age, type Skill } from "./data";
import { Home } from "./Home";
import { Catalog } from "./Catalog";
import { ProductPage } from "./ProductPage";
import { Cart } from "./Cart";
import { Checkout, Confirmation } from "./Checkout";
import { About, Blog, Contact, Help } from "./Pages";
import { MCart, MCatalog, MCheckout, MConfirm, MHome, MProduct } from "./mobile";
import { btn, Ico, NO_FILTERS, SiteCtx, type CartItem, type Filters, type Route, type Site } from "./ui";
import { T } from "./tokens";

const CSS = `
.cd-root{font-family:${T.font};color:${T.ink};-webkit-font-smoothing:antialiased;}
.cd-root *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
.cd-root button{font-family:${T.font};}
.cd-root button:focus-visible,.cd-root [role=link]:focus-visible{outline:2px solid #5aa9d6;outline-offset:2px;border-radius:6px;}
.cd-scroll{scrollbar-width:thin;scrollbar-color:rgba(45,65,95,.28) transparent;}
.cd-scroll::-webkit-scrollbar{width:8px}.cd-scroll::-webkit-scrollbar-thumb{background:rgba(45,65,95,.28);border-radius:8px}
.cd-press{transition:transform 120ms ease, background-color 160ms ease, box-shadow 160ms ease, filter 160ms ease;}
.cd-press:active{transform:scale(.96);}
@media (hover:hover){
 .cd-press:hover{filter:brightness(1.07);}
 .cd-lift:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(18,36,62,.14);}
 .cd-card:hover .cd-zoom{transform:scale(1.045);}
 .cd-link:hover{text-decoration:underline;}
 .cd-nav:hover{color:#3a7fb0 !important;}
 .cd-menuitem:hover{background:${T.chip};}
 .cd-chrome:hover:not(:disabled){background:rgba(18,36,62,.07);}
}
.cd-lift{transition:transform 180ms ease, box-shadow 180ms ease;}
.cd-zoom{transition:transform 420ms cubic-bezier(.2,.7,.2,1);}
.cd-field:focus{border-color:${T.navy} !important;box-shadow:0 0 0 3px rgba(90,169,214,.22);}
.cd-field::placeholder{color:#9aabb8;}
@keyframes cdIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes cdFade{from{opacity:0}to{opacity:1}}
@keyframes cdPop{0%{opacity:0;transform:scale(.92)}100%{opacity:1;transform:none}}
@keyframes cdBump{0%{transform:scale(.6)}60%{transform:scale(1.25)}100%{transform:scale(1)}}
@keyframes cdSpin{to{transform:rotate(360deg)}}
@keyframes cdToast{0%{opacity:0;transform:translate(-50%,12px)}12%{opacity:1;transform:translate(-50%,0)}85%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,6px)}}
.cd-in{animation:cdIn 320ms cubic-bezier(.2,.7,.2,1) both}
.cd-fade{animation:cdFade 260ms ease both}
.cd-pop{animation:cdPop 300ms cubic-bezier(.2,.8,.2,1.1) both}
.cd-drop{animation:cdPop 160ms ease both;transform-origin:top}
.cd-bump{animation:cdBump 380ms ease both}
.cd-page{animation:cdIn 360ms cubic-bezier(.2,.7,.2,1) both}
.cd-rail{scrollbar-width:none;-webkit-overflow-scrolling:touch}.cd-rail::-webkit-scrollbar{display:none}
@keyframes cdSheet{from{transform:translateX(100%)}to{transform:none}}@keyframes cdRise{from{transform:translateY(100%)}to{transform:none}}@keyframes cdDrop{from{opacity:0;transform:translateY(-100%)}to{opacity:1;transform:none}}
.cd-sheet{animation:cdSheet 260ms cubic-bezier(.2,.8,.2,1) both}.cd-rise{animation:cdRise 280ms cubic-bezier(.2,.8,.2,1) both}
.cd-spin{width:16px;height:16px;border-radius:50%;border:2.5px solid rgba(255,255,255,.35);border-top-color:#fff;animation:cdSpin 700ms linear infinite;display:inline-block}
@media (prefers-reduced-motion:reduce){.cd-root *{animation-duration:1ms !important;transition-duration:1ms !important}}
`;

const URL_OF = (r: Route) => {
  switch (r.name) {
    case "home": return "";
    case "product": return `product/${r.id}`;
    case "confirm": return `order/${r.order.number}`;
    default: return r.name;
  }
};

const AI_PROMPTS: { label: string; ages?: Age[]; skills?: Skill[]; rent?: boolean }[] = [
  { label: "Something for a curious 4-year-old", ages: ["2-4"] },
  { label: "STEM toys for ages 7-8", ages: ["7-8"], skills: ["STEM"] },
  { label: "Toys that build focus", skills: ["Focus"] },
  { label: "What can I rent?", rent: true },
];

/**
 * The rebuilt Curio storefront, running entirely on local state.
 * `width` is the design width the site lays out at; the caller scales it to fit the tablet.
 */
export function CurioSite({ width, height }: { width: number; height: number }) {
  const narrow = width < 900;
  const [hist, setHist] = useState<{ stack: Route[]; i: number }>({ stack: [{ name: "home" }], i: 0 });
  const route = hist.stack[hist.i];
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wish, setWish] = useState<string[]>([]);
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [toastMsg, setToastMsg] = useState<{ msg: string; n: number } | null>(null);
  const [ai, setAI] = useState(false);
  const [loading, setLoading] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number>();
  const scrollMemo = useRef<Record<number, number>>({});

  const go = useCallback((r: Route) => {
    setHist((h) => {
      scrollMemo.current[h.i] = scroller.current?.scrollTop ?? 0;
      return { stack: [...h.stack.slice(0, h.i + 1), r], i: h.i + 1 };
    });
  }, []);
  const back = () => setHist((h) => { scrollMemo.current[h.i] = scroller.current?.scrollTop ?? 0; return h.i > 0 ? { ...h, i: h.i - 1 } : h; });
  const fwd = () => setHist((h) => { scrollMemo.current[h.i] = scroller.current?.scrollTop ?? 0; return h.i < h.stack.length - 1 ? { ...h, i: h.i + 1 } : h; });
  const reload = () => { setLoading(true); window.setTimeout(() => setLoading(false), 450); };

  // new page → top; back/forward → where you were
  const lastI = useRef(0);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const isNew = hist.i === hist.stack.length - 1 && hist.i > lastI.current;
    el.scrollTop = isNew ? 0 : scrollMemo.current[hist.i] ?? 0;
    lastI.current = hist.i;
  }, [hist]);

  const toast = useCallback((msg: string) => {
    window.clearTimeout(toastTimer.current);
    setToastMsg((t) => ({ msg, n: (t?.n ?? 0) + 1 }));
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2400);
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const site: Site = useMemo(
    () => ({
      narrow,
      route,
      go,
      cart,
      addToCart: (id, mode = "buy", qty = 1, quiet = false) => {
        const key = `${id}:${mode}`;
        setCart((c) => (c.some((x) => x.key === key) ? c.map((x) => (x.key === key ? { ...x, qty: x.qty + qty } : x)) : [...c, { key, id, mode, qty }]));
        if (!quiet) toast(`${byId(id).name} added to cart`);
      },
      setQty: (key, qty) => setCart((c) => c.map((x) => (x.key === key ? { ...x, qty } : x))),
      remove: (key) => setCart((c) => c.filter((x) => x.key !== key)),
      setMode: (key, mode) =>
        setCart((c) => {
          const it = c.find((x) => x.key === key);
          if (!it) return c;
          const nk = `${it.id}:${mode}`;
          const other = c.find((x) => x.key === nk);
          if (other) return c.filter((x) => x.key !== key).map((x) => (x.key === nk ? { ...x, qty: x.qty + it.qty } : x));
          return c.map((x) => (x.key === key ? { ...x, key: nk, mode } : x));
        }),
      clearCart: () => setCart([]),
      wish,
      toggleWish: (id) => setWish((w) => {
        const on = w.includes(id);
        toast(on ? "Removed from your wishlist" : "Saved to your wishlist");
        return on ? w.filter((x) => x !== id) : [...w, id];
      }),
      filters,
      setFilters,
      toast,
      openAI: () => setAI(true),
    }),
    [narrow, route, go, cart, wish, filters, toast],
  );

  let page;
  switch (route.name) {
    case "home": page = narrow ? <MHome /> : <Home />; break;
    case "catalog": page = narrow ? <MCatalog /> : <Catalog />; break;
    case "product": page = narrow ? <MProduct id={route.id} /> : <ProductPage id={route.id} />; break;
    case "cart": page = narrow ? <MCart /> : <Cart />; break;
    case "checkout": page = narrow ? <MCheckout /> : <Checkout />; break;
    case "confirm": page = narrow ? <MConfirm order={route.order} /> : <Confirmation order={route.order} />; break;
    case "about": page = <About />; break;
    case "blog": page = <Blog />; break;
    case "contact": page = <Contact />; break;
    case "help": page = <Help />; break;
  }

  const BAR = 46;
  return (
    <SiteCtx.Provider value={site}>
      <style>{CSS}</style>
      <div className="cd-root" style={{ position: "relative", width, height, background: "#fff", overflow: "clip", transform: "translateZ(0)" }}>
        {/* browser chrome */}
        <div style={{ height: BAR, display: "flex", alignItems: "center", gap: 6, padding: "0 12px", background: "#f3f5f7", borderBottom: "1px solid #e2e7ec" }}>
          <ChromeBtn label="Back" disabled={hist.i === 0} onClick={back}><span style={{ transform: "scaleX(-1)", display: "inline-flex" }}>{Ico.right(T.ink, 15)}</span></ChromeBtn>
          <ChromeBtn label="Forward" disabled={hist.i >= hist.stack.length - 1} onClick={fwd}>{Ico.right(T.ink, 15)}</ChromeBtn>
          <ChromeBtn label="Reload" onClick={reload}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke={T.ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: loading ? "cdSpin 450ms linear" : undefined }}><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></svg>
          </ChromeBtn>
          <div style={{ flex: 1, height: 30, margin: "0 6px", borderRadius: 999, background: "#fff", border: "1px solid #e2e7ec", display: "flex", alignItems: "center", gap: 8, padding: "0 14px", fontSize: 13, color: T.muted, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap" }}>
            {Ico.lock(T.muted, 11)}
            <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}><span style={{ color: T.ink }}>curio.shop</span>/{URL_OF(route)}</span>
          </div>
          <ChromeBtn label="Home" onClick={() => go({ name: "home" })}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={T.ink} strokeWidth="2" strokeLinejoin="round"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z" /></svg>
          </ChromeBtn>
        </div>
        {loading && <div style={{ position: "absolute", left: 0, top: BAR - 2, height: 2, width: "100%", background: "#5aa9d6", transformOrigin: "left", animation: "cdBump 450ms ease" }} />}

        {/* page */}
        <div ref={scroller} className="cd-scroll" style={{ position: "absolute", left: 0, right: 0, top: BAR, bottom: 0, overflowY: "auto", overflowX: "hidden", overscrollBehavior: "auto" }}>
          <div key={`${hist.i}-${loading}`} className="cd-page" style={{ position: "relative", minHeight: "100%", opacity: loading ? 0.4 : 1 }}>
            {page}
          </div>
        </div>

        {/* floating AI helper */}
        {route.name !== "checkout" && route.name !== "confirm" && (
          <button aria-label="Ask Curio AI" className="cd-press cd-lift" onClick={() => setAI(true)} style={{ position: "absolute", right: narrow ? 16 : 26, bottom: narrow ? 18 : 26, width: 58, height: 58, borderRadius: "50%", background: T.yellow, border: "1.5px solid #e3c55c", boxShadow: "0 8px 20px rgba(18,36,62,0.2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 3, fontSize: 14, fontWeight: 700, color: T.ink, zIndex: 8 }}>
            {Ico.sparkle(T.ink, 14)} AI
          </button>
        )}

        {ai && (
          <div role="dialog" aria-modal="true" aria-label="Curio AI helper" onClick={() => setAI(false)} className="cd-fade" style={{ position: "absolute", inset: 0, top: BAR, background: "rgba(18,36,62,0.28)", zIndex: 40, display: "flex", alignItems: "flex-end", justifyContent: "flex-end", padding: narrow ? 14 : 26 }}>
            <div onClick={(e) => e.stopPropagation()} className="cd-pop" style={{ width: 380, maxWidth: "100%", background: "#fff", borderRadius: 18, boxShadow: "0 24px 60px rgba(18,36,62,0.28)", overflow: "hidden", transformOrigin: "bottom right" }}>
              <div style={{ background: T.sky, padding: "16px 18px", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 38, height: 38, borderRadius: "50%", background: T.yellow, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{Ico.sparkle(T.ink, 16)}</span>
                <span style={{ flex: 1 }}>
                  <span style={{ display: "block", fontSize: 16, fontWeight: 700, color: T.ink }}>Curio Helper</span>
                  <span style={{ fontSize: 13, color: T.text }}>Tell me about your child — I'll find a match</span>
                </span>
                <button aria-label="Close" onClick={() => setAI(false)} style={{ all: "unset", cursor: "pointer", lineHeight: 0, padding: 6 }}>{Ico.close(T.ink, 13)}</button>
              </div>
              <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                {AI_PROMPTS.map((p) => (
                  <button key={p.label} className="cd-press cd-menuitem" onClick={() => { setAI(false); setFilters({ ...NO_FILTERS, ages: p.ages ?? [], skills: p.skills ?? [], rent: !!p.rent }); go({ name: "catalog" }); }} style={{ all: "unset", cursor: "pointer", border: `1.5px solid ${T.line}`, borderRadius: 12, padding: "11px 14px", fontSize: 14.5, fontWeight: 500, color: T.ink, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                    {p.label} {Ico.arrow(T.navy, 13)}
                  </button>
                ))}
                <AIAsk onAsk={(q) => { setAI(false); setFilters({ ...NO_FILTERS, q }); go({ name: "catalog" }); }} />
              </div>
            </div>
          </div>
        )}

        {toastMsg && narrow && (
          <div key={toastMsg.n} role="status" style={{ position: "absolute", left: 0, right: 0, top: BAR, height: 44, zIndex: 60, background: "#fff", boxShadow: "0 4px 14px rgba(18,36,62,0.12)", display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 16, color: T.ink, animation: "cdDrop 260ms cubic-bezier(.2,.8,.2,1) both" }}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#22a447" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9.5" /><path d="m7.5 12.3 3 3 6-6.3" /></svg>
            {toastMsg.msg.endsWith("added to cart") ? "Added to Cart!" : toastMsg.msg}
            {toastMsg.msg.endsWith("added to cart") && (
              <button onClick={() => { setToastMsg(null); go({ name: "cart" }); }} style={{ all: "unset", cursor: "pointer", textDecoration: "underline", color: "#3a7fb0", fontSize: 14.5 }}>View</button>
            )}
          </div>
        )}
        {toastMsg && !narrow && (
          <div key={toastMsg.n} role="status" style={{ position: "absolute", left: "50%", bottom: 28, zIndex: 60, background: T.ink, color: "#fff", borderRadius: 999, padding: "10px 18px", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 10, boxShadow: "0 10px 26px rgba(18,36,62,0.3)", animation: "cdToast 2400ms ease both", whiteSpace: "nowrap" }}>
            <span style={{ width: 20, height: 20, borderRadius: "50%", background: "#5aa9d6", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{Ico.check("#fff", 11)}</span>
            {toastMsg.msg}
            {toastMsg.msg.endsWith("added to cart") && (
              <button onClick={() => { setToastMsg(null); go({ name: "cart" }); }} style={{ all: "unset", cursor: "pointer", textDecoration: "underline", color: T.sky, marginLeft: 4 }}>View cart</button>
            )}
          </div>
        )}
      </div>
    </SiteCtx.Provider>
  );
}

function ChromeBtn({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button aria-label={label} title={label} onClick={onClick} disabled={disabled} className="cd-chrome" style={{ width: 30, height: 30, borderRadius: 8, border: "none", background: "transparent", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.35 : 1, transition: "background-color 140ms" }}>
      {children}
    </button>
  );
}

function AIAsk({ onAsk }: { onAsk: (q: string) => void }) {
  const [q, setQ] = useState("");
  return (
    <form onSubmit={(e) => { e.preventDefault(); onAsk(q.trim()); }} style={{ display: "flex", gap: 8, marginTop: 6 }}>
      <input className="cd-field" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. robot, puzzle, magnetic…" aria-label="Ask the Curio helper" style={{ flex: 1, minWidth: 0, border: `1.5px solid ${T.line}`, borderRadius: 999, padding: "10px 14px", fontFamily: T.font, fontSize: 14, outline: "none", color: T.ink }} />
      <button type="submit" className="cd-press" style={btn("navy", { padding: "8px 16px" })}>Ask</button>
    </form>
  );
}
