import { useEffect, useState } from "react";
import { byId, money, REVIEWS, type Review } from "./data";
import { Breadcrumb, btn, Footer, Header, Ico, Stars, useSite } from "./ui";
import { T } from "./tokens";

const INSIGHTS: [string, string][] = [
  ["Cognitive Development", "Boost your child's thinking skills and spatial awareness through hands-on play and problem-solving."],
  ["Fine Motor Skills", "Develop hand-eye coordination and precision as children grasp and manipulate blocks."],
  ["Creative Thinking", "Inspire imagination and innovation as your child creates unique designs and explores countless building possibilities."],
  ["Social Skills", "Promote sharing and collaboration when building with friends, strengthening communication skills."],
];

export function ProductPage({ id }: { id: string }) {
  const s = useSite();
  const N = s.narrow;
  const p = byId(id);
  const gallery = p.gallery ?? [p.image];
  const [img, setImg] = useState(0);
  const [mode, setMode] = useState<"buy" | "rent">("buy");
  const [qty, setQty] = useState(1);
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);
  const [showAll, setShowAll] = useState(false);
  const [writing, setWriting] = useState(false);
  useEffect(() => { setImg(0); setMode("buy"); setQty(1); setShowAll(false); }, [id]);
  const title = p.fullName ?? p.name;
  const blurb = p.blurb ?? `A thoughtfully designed ${p.name.toLowerCase()} that turns play into learning. Built to grow ${p.skills.map((k) => k.toLowerCase()).join(" and ")} skills through hands-on, open-ended play.`;
  const skill = p.skills[0];

  return (
    <div>
      <Header />
      <Breadcrumb trail={[{ label: "Home", to: { name: "home" } }, { label: skill === "Fine Motor" ? "Fine Motors" : skill, to: { name: "catalog" } }, { label: title }]} />

      <section style={{ display: "grid", gridTemplateColumns: N ? "1fr" : "1fr 1fr", gap: N ? 22 : 46, padding: N ? "18px 18px 0" : "22px 46px 0" }}>
        <div>
          <div style={{ aspectRatio: "1.26 / 1", borderRadius: 6, overflow: "hidden", background: "#f2efee" }}>
            <img key={img} src={gallery[img]} alt={title} className="cd-fade" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
          </div>
          {gallery.length > 1 && (
            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              {gallery.slice(1).map((g, i) => (
                <button key={g} aria-label={`Image ${i + 1}`} onClick={() => setImg((c) => (c === i + 1 ? 0 : i + 1))} className="cd-press" style={{ all: "unset", cursor: "pointer", flex: 1, aspectRatio: "1.55 / 1", borderRadius: 4, overflow: "hidden", outline: img === i + 1 ? `2px solid ${T.navy}` : "2px solid transparent", outlineOffset: 2 }}>
                  <img src={g} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
            <span style={{ background: T.yellow, borderRadius: 6, padding: "5px 14px", fontSize: 14, fontWeight: 600, color: T.ink }}>{skill === "Fine Motor" ? "Fine Motors" : skill}</span>
            {p.expert && <span style={{ background: T.yellow, borderRadius: 6, padding: "5px 14px", fontSize: 14, fontWeight: 600, color: T.ink }}>Experts Choice</span>}
          </div>
          <h1 style={{ margin: 0, fontSize: N ? 24 : 29, fontWeight: 600, color: T.navy }}>{title}</h1>
          <div style={{ margin: "8px 0 14px" }}><Stars value={5} size={17} count={221} /></div>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: T.text }}>{blurb}</p>

          <div style={{ fontSize: 16, fontWeight: 500, color: T.ink, margin: "22px 0 10px" }}>Purchase Options</div>
          <div role="radiogroup" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {(["buy", "rent"] as const).map((m) => (
              <button key={m} role="radio" aria-checked={mode === m} onClick={() => setMode(m)} disabled={m === "rent" && !p.rentable} className="cd-press" style={{ fontFamily: T.font, cursor: "pointer", background: "#fff", borderRadius: 6, padding: "12px 10px", border: mode === m ? `2.5px solid ${T.navy}` : "1.5px solid #9aa8b8", color: T.ink, transition: "border-color 160ms ease" }}>
                <div style={{ fontSize: 22, fontWeight: 700 }}>{money(m === "buy" ? p.price : p.rentPrice)}</div>
                <div style={{ fontSize: 13 }}>{m === "buy" ? "One-time Purchase" : "Rent per month"}</div>
              </button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "18px 0" }}>
            <span style={{ fontSize: 15, color: T.ink }}>Quantity:</span>
            <Stepper value={qty} onChange={setQty} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <button className="cd-press" style={btn("navy", { borderRadius: 6, padding: "14px 10px", fontSize: 15 })} onClick={() => { s.addToCart(p.id, mode, qty, true); s.go({ name: "checkout" }); }}>Buy Now</button>
            <button className="cd-press" style={btn("outline", { borderRadius: 6, padding: "14px 10px", fontSize: 15, borderWidth: 2 })} onClick={() => s.addToCart(p.id, mode, qty)}>Add to Cart</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 14 }}>
            <div style={{ background: T.info, borderRadius: 6, padding: "10px", textAlign: "center", fontSize: 13, color: T.ink }}>30-day return policy</div>
            <div style={{ background: T.info, borderRadius: 6, padding: "8px", textAlign: "center", fontSize: 13, color: T.ink, lineHeight: 1.35 }}>Free Shipping<br /><span style={{ color: T.text }}>In orders of 20$ or more</span></div>
          </div>
        </div>
      </section>

      {/* expert insights */}
      <section style={{ padding: N ? "36px 18px 0" : "50px 70px 0" }}>
        <h2 style={{ display: "flex", alignItems: "center", gap: 14, margin: "0 0 22px", fontSize: N ? 23 : 28, fontWeight: 600, color: T.navy }}>
          <span style={{ width: 44, height: 44, borderRadius: "50%", background: "#fbeaa7", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{Ico.star(T.navy, 22)}</span>
          Expert Insights
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: N ? "1fr" : "1fr 1fr", gap: "18px 60px" }}>
          {INSIGHTS.map(([t, d]) => (
            <div key={t} style={{ display: "flex", gap: 16 }}>
              <span style={{ width: 44, height: 44, borderRadius: "50%", background: T.navy, flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{Ico.check("#fff", 18)}</span>
              <span>
                <span style={{ display: "block", fontSize: 16, fontWeight: 600, color: T.ink, marginBottom: 6 }}>{t}</span>
                <span style={{ fontSize: 14, color: T.text, lineHeight: 1.5 }}>{d}</span>
              </span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, background: "#fdf9e8", border: `1.5px solid ${T.teal}`, borderRadius: 10, padding: "18px 26px" }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: T.ink, marginBottom: 8 }}>Dr. Sarah Mitchell</div>
          <div style={{ fontSize: 14, color: T.text }}>"This set excels at fostering children's critical thinking abilities while maintaining engagement through creative play."</div>
        </div>
      </section>

      {/* about */}
      <section style={{ padding: N ? "36px 18px 0" : "50px 92px 0", color: T.ink }}>
        <h2 style={{ margin: "0 0 22px", fontSize: N ? 24 : 31, fontWeight: 600 }}>About This Product</h2>
        <h3 style={{ margin: "0 0 12px", fontSize: 19, fontWeight: 600 }}>Key Features</h3>
        <p style={{ margin: "0 0 12px", fontSize: 14.5, color: T.text }}>A comprehensive building block set that includes 120 pieces.</p>
        <ul style={{ margin: 0, paddingLeft: 36, fontSize: 14.5, color: T.text, lineHeight: 2.1 }}>
          {["Compatible with standard building block sets", "Durable and long-lasting materials", "Suitable for children aged 3 and above", "Set includes 120 pieces of various shapes and sizes", "Easy to clean with a damp cloth"].map((x) => <li key={x}>{x}</li>)}
        </ul>
        <h3 style={{ margin: "22px 0 10px", fontSize: 19, fontWeight: 600 }}>What's Included</h3>
        <div style={{ fontSize: 14.5, color: T.text, lineHeight: 2.1, paddingLeft: 16 }}>
          {["120 building blocks in 6 unique shapes", "1 storage container for easy cleanup", "1 building guide book", "1 set of educational activity cards"].map((x) => <div key={x}>• {x}</div>)}
        </div>
      </section>

      {/* reviews */}
      <section style={{ padding: N ? "40px 18px 0" : "56px 70px 0" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 14 }}>
          <div>
            <h2 style={{ margin: "0 0 8px", fontSize: N ? 24 : 31, fontWeight: 600, color: T.navy }}>Verified Parent Reviews</h2>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 16, fontSize: 15, color: T.ink }}><Stars value={4} size={18} /> 4.8 out of 5</span>
          </div>
          <button className="cd-press" style={btn("outline", { background: "#fdf9e8", borderRadius: 10, padding: "10px 18px" })} onClick={() => setWriting(true)}>Write a Review</button>
        </div>
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 26 }}>
          {(showAll ? reviews : reviews.slice(0, 3)).map((r, i) => (
            <div key={r.name + i} className={i >= 3 || r.name === "You" ? "cd-in" : undefined} style={{ display: "flex", gap: 16 }}>
              <span style={{ width: 44, height: 44, borderRadius: "50%", background: "#5d8ea9", color: "#fff", fontWeight: 700, fontSize: 17, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{r.name[0]}</span>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, color: T.ink }}>
                  {r.name} <span style={{ background: T.navy, color: "#fff", fontSize: 11, fontWeight: 500, borderRadius: 10, padding: "2px 8px" }}>Verified Buyer</span>
                </div>
                <div style={{ margin: "4px 0 8px" }}><Stars value={r.stars} size={15} /></div>
                <div style={{ fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 6 }}>{r.title}</div>
                <div style={{ fontSize: 14.5, color: T.text, lineHeight: 1.5 }}>{r.text}</div>
              </div>
            </div>
          ))}
        </div>
        {!showAll && reviews.length > 3 && (
          <div style={{ textAlign: "center", marginTop: 28 }}>
            <button className="cd-press" style={btn("navy", { borderRadius: 6, padding: "12px 34px" })} onClick={() => setShowAll(true)}>Load More Reviews</button>
          </div>
        )}
      </section>
      <Footer />

      {writing && (
        <ReviewDialog
          title={title}
          onClose={() => setWriting(false)}
          onSubmit={(r) => { setReviews((x) => [r, ...x]); setShowAll(true); setWriting(false); s.toast("Thanks! Your review was posted."); }}
        />
      )}
    </div>
  );
}

export function Stepper({ value, onChange, min = 1, square }: { value: number; onChange: (n: number) => void; min?: number; square?: boolean }) {
  const b = { all: "unset" as const, cursor: "pointer", width: 30, height: 30, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: T.ink };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", border: `1.5px solid ${square ? T.navy : "#9aa8b8"}`, borderRadius: square ? 4 : 999, height: 32, overflow: "hidden" }}>
      <button aria-label="Decrease quantity" style={{ ...b, opacity: value <= min ? 0.4 : 1 }} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>−</button>
      <span aria-live="polite" style={{ minWidth: 34, textAlign: "center", fontSize: 14, color: T.ink, borderLeft: "1px solid #d4dde4", borderRight: "1px solid #d4dde4", lineHeight: "30px" }}>{value}</span>
      <button aria-label="Increase quantity" style={b} onClick={() => onChange(value + 1)}>+</button>
    </span>
  );
}

function ReviewDialog({ title, onClose, onSubmit }: { title: string; onClose: () => void; onSubmit: (r: Review) => void }) {
  const [stars, setStars] = useState(5);
  const [head, setHead] = useState("");
  const [text, setText] = useState("");
  return (
    <div role="dialog" aria-modal="true" aria-label="Write a review" onClick={onClose} className="cd-fade" style={{ position: "fixed", inset: 0, background: "rgba(18,36,62,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 20 }}>
      <form onClick={(e) => e.stopPropagation()} onSubmit={(e) => { e.preventDefault(); onSubmit({ name: "You", stars, title: head || "Lovely toy", text: text || "We're really enjoying it so far." }); }} className="cd-pop" style={{ background: "#fff", borderRadius: 14, padding: "24px 26px", width: 460, maxWidth: "100%", boxShadow: "0 24px 60px rgba(18,36,62,0.25)", fontFamily: T.font }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <div style={{ fontSize: 20, fontWeight: 600, color: T.navy }}>Write a Review</div>
          <button type="button" aria-label="Close" onClick={onClose} style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>{Ico.close(T.ink, 14)}</button>
        </div>
        <div style={{ fontSize: 14, color: T.text, marginBottom: 16 }}>{title}</div>
        <div style={{ display: "flex", gap: 6, marginBottom: 16 }} role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button type="button" key={n} role="radio" aria-checked={stars === n} aria-label={`${n} stars`} onClick={() => setStars(n)} style={{ all: "unset", cursor: "pointer", lineHeight: 0 }}>
              <svg viewBox="0 0 24 24" width="28" height="28"><path d="M12 2.6l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z" fill={n <= stars ? T.gold : "#e2dcc0"} /></svg>
            </button>
          ))}
        </div>
        <label style={{ fontSize: 14, color: T.ink, display: "block", marginBottom: 6 }}>Title</label>
        <input className="cd-field" value={head} onChange={(e) => setHead(e.target.value)} placeholder="Sum it up in a few words" style={field} />
        <label style={{ fontSize: 14, color: T.ink, display: "block", margin: "14px 0 6px" }}>Your review</label>
        <textarea className="cd-field" value={text} onChange={(e) => setText(e.target.value)} placeholder="What did your child think?" rows={4} style={{ ...field, resize: "none" }} />
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 18 }}>
          <button type="button" className="cd-press" style={btn("outline", { borderRadius: 8 })} onClick={onClose}>Cancel</button>
          <button type="submit" className="cd-press" style={btn("navy", { borderRadius: 8 })}>Post review</button>
        </div>
      </form>
    </div>
  );
}

export const field: React.CSSProperties = { width: "100%", boxSizing: "border-box", border: "1.5px solid #b7c6d1", borderRadius: 6, padding: "10px 12px", fontFamily: T.font, fontSize: 14, color: T.ink, outline: "none", background: "#fff" };
