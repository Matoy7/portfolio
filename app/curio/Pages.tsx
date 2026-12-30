import { useState, type ReactNode } from "react";
import { IMG } from "./assets";
import { field } from "./ProductPage";
import { Breadcrumb, btn, Footer, Header, Ico, NO_FILTERS, useSite } from "./ui";
import { T } from "./tokens";

function Page({ title, crumb, intro, children }: { title: string; crumb: string; intro?: string; children: ReactNode }) {
  const s = useSite();
  return (
    <div>
      <Header />
      <Breadcrumb trail={[{ label: "Home", to: { name: "home" } }, { label: crumb }]} />
      <div style={{ padding: s.narrow ? "24px 18px 0" : "40px 60px 0" }}>
        <h1 style={{ margin: 0, fontSize: s.narrow ? 28 : 38, fontWeight: 600, color: T.navy }}>{title}</h1>
        {intro && <p style={{ margin: "12px 0 0", fontSize: 16, color: T.text, maxWidth: 640, lineHeight: 1.55 }}>{intro}</p>}
        {children}
      </div>
      <Footer />
    </div>
  );
}

export function About() {
  const s = useSite();
  const N = s.narrow;
  return (
    <Page title="About Curio" crumb="About" intro="Curio helps parents find educational toys that match their child's age and the skills they're building — and lets families rent before they buy.">
      <div style={{ display: "grid", gridTemplateColumns: N ? "1fr" : "1fr 1fr", gap: N ? 20 : 40, marginTop: 30, alignItems: "center" }}>
        <img src={IMG.newsletter} alt="" style={{ width: "100%", borderRadius: 8, aspectRatio: "1.4 / 1", objectFit: "cover" }} draggable={false} />
        <div>
          <h2 style={{ margin: "0 0 10px", fontSize: 22, fontWeight: 600, color: T.ink }}>Try it. Love it. Keep it.</h2>
          <p style={{ margin: 0, fontSize: 15, color: T.text, lineHeight: 1.6 }}>Every toy in the Rent Model can be rented for 30 days. If it becomes a favourite, keep it; if not, send it back with the prepaid label and try something new.</p>
          <button className="cd-press" style={btn("navy", { marginTop: 18, padding: "11px 26px" })} onClick={() => { s.setFilters({ ...NO_FILTERS, rent: true }); s.go({ name: "catalog" }); }}>Browse rentable toys</button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: N ? "1fr 1fr" : "repeat(4, 1fr)", gap: 16, marginTop: 36 }}>
        {[["Safety First", IMG.whySafety, "Non-toxic materials, tested to safety standards."], ["Rent Model", IMG.whyRent, "30-day rentals so you can try before you buy."], ["Handpick Toys", IMG.whyHandpick, "Every toy is reviewed by child-development experts."], ["Online Support", IMG.whySupport, "Real people, ready to help you choose."]].map(([t, im, d]) => (
          <div key={t} style={{ background: T.sky, borderRadius: 10, padding: 18, textAlign: "center" }}>
            <img src={im} alt="" style={{ width: 44, height: 44 }} draggable={false} />
            <div style={{ fontSize: 16, fontWeight: 600, color: T.ink, margin: "8px 0 6px" }}>{t}</div>
            <div style={{ fontSize: 13.5, color: T.text, lineHeight: 1.45 }}>{d}</div>
          </div>
        ))}
      </div>
    </Page>
  );
}

const POSTS: { title: string; tag: string; img: string; text: string }[] = [
  { title: "How play builds problem-solving skills", tag: "Problem Solving", img: IMG.skillProblemSolving, text: "Open-ended toys invite children to test ideas, fail safely and try again — the core loop of problem solving." },
  { title: "Choosing toys for early explorers (2-4)", tag: "Ages 2-4", img: IMG.age24, text: "Big pieces, bold colours and simple cause-and-effect: what to look for in a first learning toy." },
  { title: "STEM at home without screens", tag: "STEM", img: IMG.skillStem, text: "Microscopes, gears and building kits turn curiosity into real experiments on the kitchen table." },
  { title: "Why renting toys makes sense", tag: "Rent Model", img: IMG.age56, text: "Kids outgrow toys fast. Renting lets you match each stage without filling the house." },
];

export function Blog() {
  const s = useSite();
  const N = s.narrow;
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Page title="The Curio Blog" crumb="Blog" intro="Ideas and tips for learning through play.">
      <div style={{ display: "grid", gridTemplateColumns: N ? "1fr" : "1fr 1fr", gap: 26, marginTop: 28 }}>
        {POSTS.map((p, i) => (
          <article key={p.title} className="cd-card" style={{ border: `1px solid ${T.lineSoft}`, borderRadius: 8, overflow: "hidden" }}>
            <img src={p.img} alt="" className="cd-zoom" style={{ width: "100%", aspectRatio: "2 / 1", objectFit: "cover", display: "block" }} draggable={false} />
            <div style={{ padding: "16px 18px 18px" }}>
              <span style={{ background: T.yellow, borderRadius: 6, padding: "3px 10px", fontSize: 12.5, fontWeight: 600, color: T.ink }}>{p.tag}</span>
              <h2 style={{ margin: "12px 0 8px", fontSize: 18, fontWeight: 600, color: T.ink }}>{p.title}</h2>
              <p style={{ margin: 0, fontSize: 14.5, color: T.text, lineHeight: 1.55 }}>{p.text}</p>
              {open === i && <p className="cd-in" style={{ margin: "10px 0 0", fontSize: 14.5, color: T.text, lineHeight: 1.55 }}>Browse our catalog by skill or age to find toys that fit this stage — every product page includes expert insights from our child-development team.</p>}
              <button className="cd-link" onClick={() => setOpen(open === i ? null : i)} style={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, marginTop: 12, fontSize: 14, color: "#3a7fb0" }}>{open === i ? "Show less" : "Read more"} {Ico.arrow("#3a7fb0", 13)}</button>
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
}

export function Contact() {
  const s = useSite();
  const N = s.narrow;
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  return (
    <Page title="Contact us" crumb="Contact" intro="Questions about a toy, an order or a rental? We usually reply within a day.">
      {sent ? (
        <div className="cd-in" style={{ marginTop: 30, background: T.info, borderRadius: 10, padding: "26px 24px", maxWidth: 560 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 18, fontWeight: 600, color: T.ink }}>
            <span style={{ width: 30, height: 30, borderRadius: "50%", background: T.navy, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{Ico.check("#fff", 15)}</span>
            Message sent{name ? `, ${name}` : ""}!
          </div>
          <p style={{ margin: "10px 0 16px", fontSize: 15, color: T.text }}>Thanks for reaching out — our team will get back to you shortly.</p>
          <button className="cd-press" style={btn("outline")} onClick={() => { setSent(false); setName(""); }}>Send another message</button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ marginTop: 28, maxWidth: 620, display: "grid", gridTemplateColumns: N ? "1fr" : "1fr 1fr", gap: 16 }}>
          <label style={{ fontSize: 14.5, color: T.ink }}>Name<input className="cd-field" value={name} onChange={(e) => setName(e.target.value)} style={{ ...field, marginTop: 8 }} /></label>
          <label style={{ fontSize: 14.5, color: T.ink }}>Email<input className="cd-field" placeholder="your@email.com" style={{ ...field, marginTop: 8 }} /></label>
          <label style={{ fontSize: 14.5, color: T.ink, gridColumn: "1 / -1" }}>Topic
            <select className="cd-field" style={{ ...field, marginTop: 8 }} defaultValue="Product question">
              {["Product question", "Order status", "Rentals & returns", "Something else"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label style={{ fontSize: 14.5, color: T.ink, gridColumn: "1 / -1" }}>Message<textarea className="cd-field" rows={5} style={{ ...field, marginTop: 8, resize: "none" }} /></label>
          <div><button type="submit" className="cd-press" style={btn("navy", { padding: "12px 32px", fontSize: 15 })}>Send message</button></div>
        </form>
      )}
    </Page>
  );
}

const FAQ: [string, string][] = [
  ["How does renting work?", "Choose “Rent per month” on any rentable toy. Keep it for 30 days, then return it with the prepaid label — or keep it and we'll credit your rental toward the price."],
  ["How long does shipping take?", "Standard shipping takes 5-7 business days and is free on orders of $20 or more. Express shipping arrives the next business day."],
  ["What is your return policy?", "Purchased toys can be returned within 30 days in their original condition."],
  ["How do I track my order?", "You'll get an email with a tracking link as soon as your order ships."],
  ["Are your toys safe?", "Every toy is made from non-toxic materials and checked against safety standards before it joins the catalog."],
];

export function Help() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Page title="Help Center" crumb="Help Center" intro="Answers to the questions parents ask most.">
      <div style={{ marginTop: 26, maxWidth: 760, border: `1.5px solid ${T.line}`, borderRadius: 8 }}>
        {FAQ.map(([q, a], i) => (
          <div key={q} style={{ borderTop: i ? `1px solid ${T.lineSoft}` : "none" }}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} style={{ all: "unset", cursor: "pointer", boxSizing: "border-box", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "16px 20px", fontSize: 16, fontWeight: 600, color: T.ink }}>
              {q}
              <span style={{ transform: open === i ? "rotate(180deg)" : "none", transition: "transform 200ms", lineHeight: 0 }}>{Ico.chevron(T.ink, 14)}</span>
            </button>
            {open === i && <div className="cd-in" style={{ padding: "0 20px 18px", fontSize: 14.5, color: T.text, lineHeight: 1.6 }}>{a}</div>}
          </div>
        ))}
      </div>
    </Page>
  );
}
