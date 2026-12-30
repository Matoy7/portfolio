import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { byId, money } from "./data";
import { field } from "./ProductPage";
import { SHIP, totals } from "./Cart";
import { btn, Footer, Header, Ico, itemPrice, useSite, type Order } from "./ui";
import { T } from "./tokens";

/** Checkout — every field is interactive, none is required: the purchase can always be completed. */
export function Checkout() {
  const s = useSite();
  const N = s.narrow;
  const [method, setMethod] = useState<"standard" | "express">("standard");
  const [pay, setPay] = useState<"card" | "paypal">("card");
  const [v, setV] = useState<Record<string, string>>({});
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const t = totals(s.cart, method);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    let x = e.target.value;
    if (k === "card") x = x.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
    if (k === "exp") { x = x.replace(/\D/g, "").slice(0, 4); if (x.length > 2) x = `${x.slice(0, 2)}/${x.slice(2)}`; }
    if (k === "cvv") x = x.replace(/\D/g, "").slice(0, 4);
    setV((o) => ({ ...o, [k]: x }));
    setStep((st) => Math.max(st, ["card", "exp", "cvv"].includes(k) ? 1 : 0));
  };
  const inp = (k: string, placeholder = "", extra?: CSSProperties) => (
    <input className="cd-field" value={v[k] ?? ""} onChange={set(k)} placeholder={placeholder} aria-label={placeholder || k} inputMode={["card", "exp", "cvv", "zip", "phone"].includes(k) ? "numeric" : undefined} style={{ ...field, borderColor: "#a9c6d3", borderRadius: 6, padding: "11px 14px", ...extra }} />
  );

  const complete = () => {
    if (busy) return;
    setBusy(true);
    setStep(2);
    timer.current = window.setTimeout(() => {
      const order: Order = { number: `CU-${Math.floor(100000 + Math.random() * 900000)}`, items: s.cart, total: t.total, express: method === "express", email: v.email || "", method: pay };
      s.clearCart();
      s.go({ name: "confirm", order });
    }, 1500);
  };

  if (s.cart.length === 0) {
    return (
      <div>
        <Header />
        <div className="cd-in" style={{ textAlign: "center", padding: "80px 20px", color: T.text }}>
          <div style={{ fontSize: 20, fontWeight: 600, color: T.ink, marginBottom: 8 }}>Nothing to check out yet</div>
          <div style={{ fontSize: 15, marginBottom: 22 }}>Add a toy to your cart to continue.</div>
          <button className="cd-press" style={btn("navy", { padding: "12px 30px" })} onClick={() => s.go({ name: "catalog" })}>Browse the catalog</button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />
      {/* steps */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: N ? 8 : 16, padding: N ? "22px 12px 18px" : "30px 0 22px" }}>
        {["Shipping", "Payment", "Review"].map((l, i) => (
          <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: N ? 8 : 16 }}>
            {i > 0 && <span style={{ width: N ? 26 : 120, height: 3, borderRadius: 2, background: T.teal, opacity: step >= i ? 1 : 0.55, transition: "opacity 300ms" }} />}
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 15, fontWeight: step === i ? 700 : 500, color: T.ink }}>
              <span style={{ width: 30, height: 30, borderRadius: "50%", background: step >= i ? T.ink : T.teal, color: "#fff", fontSize: 13, display: "inline-flex", alignItems: "center", justifyContent: "center", transition: "background-color 300ms" }}>{step > i ? Ico.check("#fff", 13) : i + 1}</span>
              {l}
            </span>
          </span>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: N ? "1fr" : "1.95fr 1fr", gap: N ? 18 : 46, padding: N ? "0 14px" : "0 24px", alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <Panel title="Contact Information">
            <Label req>Email Address</Label>
            {inp("email", "your@email.com")}
            <div style={{ fontSize: 14, color: T.text, marginTop: 14 }}>Already have an account? <button type="button" className="cd-link" onClick={() => s.toast("Signed in as a guest for this demo")} style={{ all: "unset", cursor: "pointer", textDecoration: "underline", color: T.ink }}>Log in</button></div>
          </Panel>

          <Panel title="Shipping Address">
            <Grid cols={N ? 1 : 2}>
              <div><Label req>First Name</Label>{inp("first")}</div>
              <div><Label req>Last Name</Label>{inp("last")}</div>
            </Grid>
            <Label req top>Address</Label>{inp("addr", "Street address")}
            <Label top>Apartment, Suite, etc. (Optional)</Label>{inp("apt")}
            <Grid cols={N ? 2 : 3}>
              <div><Label req top>City</Label>{inp("city")}</div>
              <div><Label req top>State</Label>{inp("state")}</div>
              <div><Label req top>ZIP Code</Label>{inp("zip")}</div>
            </Grid>
            <Label req top>Phone Number</Label>{inp("phone", "(555) 123-4567")}
            <label style={{ display: "flex", gap: 12, alignItems: "flex-start", marginTop: 16, background: "#f3f9fc", border: "1px solid #dcebf2", borderRadius: 6, padding: "14px 16px", cursor: "pointer" }}>
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ accentColor: T.navy, width: 16, height: 16, marginTop: 3, flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: T.ink, lineHeight: 1.6 }}>I agree to the rental terms and return policy<br />Rental items must be returned within the specified timeframe in good condition. <button type="button" className="cd-link" onClick={(e) => { e.preventDefault(); s.go({ name: "help" }); }} style={{ all: "unset", cursor: "pointer", textDecoration: "underline", color: "#3f6e86" }}>Read full terms</button></span>
            </label>
          </Panel>

          <Panel title="Shipping Method">
            <div role="radiogroup" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {([["standard", "Standard Shipping", "5-7 business days", t.subtotal >= SHIP.freeOver ? "Free" : money(SHIP.standard)], ["express", "Express Shipping", "Next business day", money(SHIP.express)]] as const).map(([k, l, d, p]) => {
                const on = method === k;
                return (
                  <button key={k} role="radio" aria-checked={on} onClick={() => setMethod(k)} className="cd-press" style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px 14px 44px", borderRadius: 6, border: `1.5px solid ${on ? T.ink : "#a9c6d3"}`, background: on ? T.ink : "#fff", color: on ? "#fff" : T.ink, transition: "background-color 200ms, color 200ms" }}>
                    <span>
                      <span style={{ display: "block", fontSize: 15, fontWeight: 600 }}>{l}</span>
                      <span style={{ fontSize: 14.5 }}>{d}</span>
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>{p}</span>
                  </button>
                );
              })}
            </div>
          </Panel>

          <Panel title="Payment Information">
            <div style={{ fontSize: 15, color: T.ink, margin: "4px 0 10px" }}>Payments options:</div>
            <button aria-pressed={pay === "paypal"} aria-label="Pay with PayPal" onClick={() => { setPay((p) => (p === "paypal" ? "card" : "paypal")); setStep((st) => Math.max(st, 1)); }} className="cd-press" style={{ all: "unset", cursor: "pointer", width: 88, height: 48, borderRadius: 6, border: `${pay === "paypal" ? 2.5 : 1.5}px solid ${pay === "paypal" ? T.ink : "#a9c6d3"}`, display: "inline-flex", alignItems: "center", justifyContent: "center", background: pay === "paypal" ? "#eef6fb" : "#fff", boxSizing: "border-box" }}>
              <svg viewBox="0 0 24 24" width="24" height="24"><path d="M7.4 21H4.2c-.3 0-.5-.3-.5-.6L6.6 3.5c.1-.3.3-.5.6-.5h6.2c3.3 0 5.3 1.7 4.8 4.6-.6 3.6-3 5.2-6.4 5.2H9.8c-.3 0-.6.2-.6.5z" fill="#253b80" /><path d="M19.6 8.2c-.6 3.6-3 5.6-6.4 5.6h-1.5c-.3 0-.6.2-.6.5L10.2 20.5c0 .3.2.5.5.5h2.6c.3 0 .5-.2.6-.5l.6-3.6c0-.3.3-.5.6-.5h.7c3 0 5.1-1.4 5.6-4.6.3-1.5 0-2.9-1.2-3.6z" fill="#179bd7" /></svg>
            </button>
            {pay === "paypal" ? (
              <div className="cd-in" style={{ marginTop: 16, background: "#eef6fb", borderRadius: 6, padding: "14px 16px", fontSize: 14, color: T.ink }}>You'll confirm the payment with PayPal after placing the order. <button className="cd-link" onClick={() => setPay("card")} style={{ all: "unset", cursor: "pointer", textDecoration: "underline", color: "#3f6e86" }}>Pay by card instead</button></div>
            ) : (
              <div className="cd-in">
                <div style={{ fontSize: 15, fontWeight: 700, color: T.ink, margin: "18px 0 6px" }}>Or</div>
                <Label req top>Card Number</Label>
                <div style={{ position: "relative" }}>
                  {inp("card", "1234 5678 9012 3456", { paddingRight: 44 })}
                  <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", lineHeight: 0 }}>{Ico.card(T.faint, 20)}</span>
                </div>
                <Grid cols={2}>
                  <div><Label req top>Expiry Date</Label>{inp("exp", "MM/YY")}</div>
                  <div><Label req top>CVV</Label>{inp("cvv", "123")}</div>
                </Grid>
              </div>
            )}
          </Panel>
        </div>

        {/* summary */}
        <div style={{ position: N ? "static" : "sticky", top: 16 }}>
          <aside style={{ border: `1.5px solid ${T.line}`, borderRadius: 6, padding: N ? 16 : "22px 24px" }}>
            <div style={{ fontSize: 22, fontWeight: 600, color: T.ink, marginBottom: 20 }}>Order Summary</div>
            {s.cart.map((it) => {
              const p = byId(it.id);
              return (
                <div key={it.key} style={{ display: "flex", gap: 14, marginBottom: 16 }}>
                  <img src={p.image} alt="" style={{ width: 84, height: 84, borderRadius: 4, objectFit: "cover", flexShrink: 0 }} draggable={false} />
                  <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 14.5, fontWeight: 600, color: T.ink }}>
                      <span style={{ minWidth: 0 }}>{p.name}</span>
                      <span style={{ whiteSpace: "nowrap" }}>{money(itemPrice(p, it.mode) * it.qty)}</span>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: T.ink, marginTop: 4 }}>{it.mode === "buy" ? "Purchase" : "Rent"}</div>
                    <div style={{ display: "flex", alignItems: "center", marginTop: "auto", gap: 10 }}>
                      <span style={{ fontSize: 13.5, color: T.text, flex: 1 }}>Items: {it.qty}</span>
                      <button aria-label="Edit item" className="cd-press" onClick={() => s.go({ name: "product", id: p.id })} style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>{Ico.pencil(T.ink, 16)}</button>
                      <button aria-label="Remove item" className="cd-press" onClick={() => s.remove(it.key)} style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>{Ico.trash(T.ink, 16)}</button>
                    </div>
                  </div>
                </div>
              );
            })}
            <div style={{ borderTop: `1px solid ${T.line}`, margin: "4px 0 14px" }} />
            {[["Subtotal (Purchases)", money(t.purchases)], ["Subtotal (Rentals)", money(t.rentals)], ["Shipping Cost", t.shipping === 0 ? "Free" : money(t.shipping)], ["Estimated Tax", money(t.tax)]].map(([k, val]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 14.5, color: T.text, marginBottom: 9 }}>
                <span>{k}</span><span key={val} className="cd-fade" style={{ color: T.ink, fontWeight: 600 }}>{val}</span>
              </div>
            ))}
            <div style={{ borderTop: `1px solid ${T.line}`, margin: "12px 0 14px" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: T.ink }}>Total to Pay Now</span>
              <span key={t.total} className="cd-fade" style={{ fontSize: 23, fontWeight: 700, color: T.ink }}>{money(t.total)}</span>
            </div>
          </aside>
          <button onClick={complete} disabled={busy} className="cd-press" style={btn("navy", { width: "100%", marginTop: 22, background: T.ink, borderRadius: 6, padding: "14px", fontSize: 17, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, opacity: busy ? 0.92 : 1, cursor: busy ? "progress" : "pointer" })}>
            {busy ? <><span className="cd-spin" /> Processing payment…</> : <>{Ico.card("#fff", 18)} Complete Purchase</>}
          </button>
          <div style={{ marginTop: 14, fontSize: 14, color: T.text, lineHeight: 1.8 }}>
            {["Secure Checkout", "SSL Encrypted", "256-bit Security"].map((x) => <div key={x} style={{ display: "flex", alignItems: "center", gap: 8 }}>{Ico.lock(T.text, 12)} {x}</div>)}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ border: `1.5px solid ${T.line}`, borderRadius: 6, padding: "22px 24px 26px" }}>
      <h2 style={{ margin: "0 0 14px", fontSize: 19, fontWeight: 600, color: T.ink }}>{title}</h2>
      {children}
    </section>
  );
}
function Label({ children, req, top }: { children: ReactNode; req?: boolean; top?: boolean }) {
  return <div style={{ fontSize: 14.5, color: T.ink, margin: `${top ? 16 : 0}px 0 8px` }}>{children}{req && <span style={{ color: "#e06a6a" }}> *</span>}</div>;
}
function Grid({ cols, children }: { cols: number; children: ReactNode }) {
  return <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: "0 16px" }}>{children}</div>;
}

export function Confirmation({ order }: { order: Order }) {
  const s = useSite();
  const N = s.narrow;
  const d = new Date();
  d.setDate(d.getDate() + (order.express ? 1 : 6));
  const eta = d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const rentals = order.items.some((i) => i.mode === "rent");
  return (
    <div>
      <Header />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: N ? "34px 18px 0" : "54px 24px 0", textAlign: "center" }}>
        <div className="cd-pop" style={{ width: 86, height: 86, borderRadius: "50%", background: T.sky, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
          <span style={{ width: 58, height: 58, borderRadius: "50%", background: T.navy, display: "inline-flex", alignItems: "center", justifyContent: "center" }} className="cd-check">{Ico.check("#fff", 30)}</span>
        </div>
        <h1 className="cd-in" style={{ margin: 0, fontSize: N ? 28 : 36, fontWeight: 600, color: T.navy }}>Thank you for your order!</h1>
        <p className="cd-in" style={{ margin: "12px 0 0", fontSize: 16, color: T.text }}>
          Order <b style={{ color: T.ink }}>{order.number}</b> is confirmed{order.email ? <> — a receipt is on its way to <b style={{ color: T.ink }}>{order.email}</b></> : null}.
        </p>

        <div className="cd-in" style={{ textAlign: "left", border: `1.5px solid ${T.line}`, borderRadius: 8, padding: N ? 16 : "22px 26px", marginTop: 28 }}>
          <div style={{ display: "grid", gridTemplateColumns: N ? "1fr" : "1fr 1fr", gap: 14, marginBottom: 18 }}>
            <div style={{ background: T.info, borderRadius: 6, padding: "12px 16px" }}>
              <div style={{ fontSize: 13, color: T.text }}>Estimated delivery</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: T.ink }}>{eta}</div>
            </div>
            <div style={{ background: T.info, borderRadius: 6, padding: "12px 16px" }}>
              <div style={{ fontSize: 13, color: T.text }}>Paid with</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: T.ink }}>{order.method === "paypal" ? "PayPal" : "Credit card"} · {money(order.total)}</div>
            </div>
          </div>
          {order.items.map((it) => {
            const p = byId(it.id);
            return (
              <div key={it.key} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 0", borderTop: `1px solid ${T.lineSoft}` }}>
                <img src={p.image} alt="" style={{ width: 56, height: 56, borderRadius: 4, objectFit: "cover" }} draggable={false} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: "block", fontSize: 15, fontWeight: 600, color: T.ink }}>{p.fullName ?? p.name}</span>
                  <span style={{ fontSize: 13, color: T.text }}>{it.mode === "buy" ? "Purchase" : "Rent (30 Days)"} · Qty {it.qty}</span>
                </span>
                <span style={{ fontSize: 15, fontWeight: 600, color: T.ink }}>{money(itemPrice(p, it.mode) * it.qty)}</span>
              </div>
            );
          })}
          {rentals && <div style={{ fontSize: 13.5, color: T.text, marginTop: 10 }}>Rental items come with a prepaid return label — keep them for 30 days, then buy or send them back.</div>}
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 26, flexWrap: "wrap" }}>
          <button className="cd-press" style={btn("navy", { padding: "12px 30px", fontSize: 15 })} onClick={() => s.go({ name: "catalog" })}>Continue Shopping</button>
          <button className="cd-press" style={btn("outline", { padding: "12px 30px", fontSize: 15 })} onClick={() => s.go({ name: "home" })}>Back to Home</button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
