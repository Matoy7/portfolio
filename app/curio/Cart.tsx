import { useState } from "react";
import { byId, COMPLETE_SET, money, PRODUCTS } from "./data";
import { Stepper } from "./ProductPage";
import { Breadcrumb, btn, Footer, Header, Ico, itemPrice, useSite, type CartItem } from "./ui";
import { T } from "./tokens";

export const SHIP = { standard: 5.99, express: 12.99, freeOver: 20 };

export function totals(cart: CartItem[], method: "standard" | "express" = "standard") {
  const purchases = cart.filter((i) => i.mode === "buy").reduce((n, i) => n + itemPrice(byId(i.id), "buy") * i.qty, 0);
  const rentals = cart.filter((i) => i.mode === "rent").reduce((n, i) => n + itemPrice(byId(i.id), "rent") * i.qty, 0);
  const subtotal = purchases + rentals;
  const shipping = subtotal === 0 ? 0 : method === "express" ? SHIP.express : subtotal >= SHIP.freeOver ? 0 : SHIP.standard;
  const tax = Math.round(subtotal * 0.07 * 100) / 100;
  return { purchases, rentals, subtotal, shipping, tax, total: subtotal + shipping + tax };
}

export function Cart() {
  const s = useSite();
  const N = s.narrow;
  const [agree, setAgree] = useState(false);
  const t = totals(s.cart);
  const inCart = (id: string) => s.cart.some((c) => c.id === id);
  const suggestions = [...COMPLETE_SET, ...PRODUCTS.map((p) => p.id)].filter((id, i, a) => a.indexOf(id) === i && !inCart(id)).slice(0, 3);

  return (
    <div>
      <Header />
      <Breadcrumb trail={[{ label: "Home", to: { name: "home" } }, { label: "Cart" }]} />

      {s.cart.length === 0 ? (
        <div className="cd-in" style={{ textAlign: "center", padding: "64px 20px 30px", color: T.text }}>
          <div style={{ width: 76, height: 76, borderRadius: "50%", background: T.chip, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>{Ico.cart(T.navy, 36)}</div>
          <div style={{ fontSize: 20, fontWeight: 600, color: T.ink, marginBottom: 6 }}>Your cart is empty</div>
          <div style={{ fontSize: 15, marginBottom: 22 }}>Discover toys that grow with your child.</div>
          <button className="cd-press" style={btn("navy", { padding: "12px 30px" })} onClick={() => s.go({ name: "catalog" })}>Browse the catalog</button>
        </div>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: N ? "1fr" : "1.62fr 1fr", gap: N ? 18 : 0, padding: N ? "20px 18px 0" : "36px 40px 0 40px", alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingRight: N ? 0 : 0 }}>
              {s.cart.map((it) => {
                const p = byId(it.id);
                const unit = itemPrice(p, it.mode);
                return (
                  <div key={it.key} className="cd-in" style={{ display: "flex", gap: N ? 12 : 16, padding: N ? 12 : 18, border: `1px solid ${T.lineSoft}`, borderRadius: 6, boxShadow: "0 1px 2px rgba(18,36,62,0.04)" }}>
                    <button onClick={() => s.go({ name: "product", id: p.id })} aria-label={p.name} style={{ all: "unset", cursor: "pointer", width: N ? 92 : 142, height: N ? 92 : 142, borderRadius: 4, overflow: "hidden", flexShrink: 0 }}>
                      <img src={p.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
                    </button>
                    <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                        <div style={{ minWidth: 0 }}>
                          <button onClick={() => s.setMode(it.key, it.mode === "buy" ? "rent" : "buy")} title="Switch between purchase and rent" className="cd-press" style={{ all: "unset", cursor: "pointer", display: "inline-block", fontSize: 12.5, fontWeight: 600, padding: "4px 9px", borderRadius: 3, background: T.navy, color: "#fff" }}>
                            {it.mode === "buy" ? "PURCHASE" : "Rent (30 Days)"}
                          </button>
                          <div style={{ fontSize: N ? 14.5 : 16, fontWeight: 600, color: T.ink, marginTop: 9, lineHeight: 1.3 }}>{p.fullName ?? p.name}</div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", flexShrink: 0 }}>
                          <button aria-label="Edit item" className="cd-press" onClick={() => s.go({ name: "product", id: p.id })} style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>{Ico.pencil(T.navy, 20)}</button>
                          <button aria-label="Remove item" className="cd-press" onClick={() => s.remove(it.key)} style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>{Ico.trash("#e04848", 20)}</button>
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: N ? 14 : 70, marginTop: "auto", paddingTop: 10 }}>
                        <Stepper value={it.qty} onChange={(n) => s.setQty(it.key, n)} square />
                        <div style={{ textAlign: "center", lineHeight: 1.2 }}>
                          <div key={unit * it.qty} className="cd-fade" style={{ fontSize: N ? 17 : 20, fontWeight: 700, color: T.navy }}>{money(unit * it.qty)}</div>
                          {it.mode === "buy" && p.oldPrice && <div style={{ fontSize: 13, color: "#3f6e86", textDecoration: "line-through" }}>{money(p.oldPrice * it.qty)}</div>}
                          {it.mode === "rent" && <div style={{ fontSize: 12.5, color: T.muted }}>per month</div>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside style={{ border: `1.5px solid ${T.line}`, borderRadius: 6, padding: N ? 16 : "22px 24px", marginLeft: N ? 0 : 0, background: "#fff" }}>
              <div style={{ fontSize: 18, fontWeight: 600, color: T.ink, marginBottom: 16 }}>Order Summary</div>
              <div style={{ padding: "0 8px" }}>
                <Row k="Purchase Subtotal" v={money(t.purchases)} />
                <Row k="Rental Subtotal" v={money(t.rentals)} />
                <Row k="Shipping" v={t.shipping === 0 ? "FREE" : money(t.shipping)} green={t.shipping === 0} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", margin: "18px 0 20px" }}>
                <span style={{ fontSize: 19, fontWeight: 600, color: T.ink }}>Total Amount</span>
                <span key={t.subtotal + t.shipping} className="cd-fade" style={{ fontSize: 19, fontWeight: 700, color: T.ink }}>{money(t.subtotal + t.shipping)}</span>
              </div>
              <button className="cd-press" style={btn("navy", { width: "100%", borderRadius: 10, padding: "12px", fontSize: 17 })} onClick={() => s.go({ name: "checkout" })}>Proceed to Checkout</button>
              <div style={{ fontSize: 13, color: T.text, margin: "16px 0 8px" }}>We Accept:</div>
              <div style={{ display: "flex", gap: 6 }}>
                {["VISA", "MC", "AMEX", "PPL"].map((c) => <span key={c} style={{ background: T.info, borderRadius: 3, padding: "5px 9px", fontSize: 13, fontWeight: 500, color: T.ink }}>{c}</span>)}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 14, fontSize: 13, color: T.ink }}>{Ico.lock(T.ink)} Secure Checkout • 256-bit Encryption</div>
            </aside>
          </div>

          <label style={{ display: "flex", gap: 14, alignItems: "flex-start", margin: N ? "24px 0 0" : "34px 0 0", padding: N ? "14px 18px" : "16px 40px", background: "#f6f9fb", cursor: "pointer" }}>
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ accentColor: T.navy, width: 18, height: 18, marginTop: 2, flexShrink: 0 }} />
            <span>
              <span style={{ display: "block", fontSize: N ? 15 : 17, fontWeight: 500, color: T.ink }}>I agree to the rental terms and return policy</span>
              <span style={{ fontSize: 13.5, color: T.text }}>Rental items must be returned within the specified timeframe in good condition. <button type="button" className="cd-link" onClick={(e) => { e.preventDefault(); s.go({ name: "help" }); }} style={{ all: "unset", cursor: "pointer", textDecoration: "underline", color: "#3f6e86" }}>Read full terms</button></span>
            </span>
          </label>
        </>
      )}

      {suggestions.length > 0 && (
        <section style={{ padding: N ? "34px 18px 0" : "44px 40px 0" }}>
          <h2 style={{ margin: "0 0 16px", fontSize: 21, fontWeight: 600, color: T.ink }}>Complete Your Set</h2>
          <div style={{ display: "grid", gridTemplateColumns: N ? "1fr 1fr" : "repeat(3, 180px)", gap: N ? 14 : 58 }}>
            {suggestions.map((id) => {
              const p = byId(id);
              return (
                <div key={id} className="cd-card" style={{ borderRadius: 4, overflow: "hidden", boxShadow: "0 1px 3px rgba(18,36,62,0.07)", display: "flex", flexDirection: "column" }}>
                  <button onClick={() => s.go({ name: "product", id })} aria-label={p.name} style={{ all: "unset", cursor: "pointer", aspectRatio: "1 / 1", overflow: "hidden", display: "block" }}>
                    <img src={p.image} alt="" className="cd-zoom" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
                  </button>
                  <div style={{ padding: "12px 14px 14px" }}>
                    <div style={{ fontSize: 14.5, fontWeight: 600, color: T.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                    <div style={{ fontSize: 17, fontWeight: 700, color: T.ink, margin: "8px 0 12px" }}>{money(p.price)}</div>
                    <button className="cd-press" style={btn("navy", { padding: "8px 22px", fontSize: 14 })} onClick={() => s.addToCart(id)}>Add to Cart</button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
}

export function Row({ k, v, bold, green }: { k: string; v: string; bold?: boolean; green?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: bold ? 17 : 14.5, fontWeight: bold ? 700 : 500, color: T.text, marginBottom: 10 }}>
      <span>{k}</span>
      <span key={v} className="cd-fade" style={{ color: green ? T.green : T.ink, fontWeight: green ? 600 : 500 }}>{v}</span>
    </div>
  );
}
