import { useState } from "react";
import { IMG } from "./assets";
import { AGES, AGE_IMG, AGE_NAMES, byId, POPULAR, RECOMMENDED, SKILL_IMG, TESTIMONIAL, type Age, type Skill } from "./data";
import { btn, Footer, Header, Ico, NO_FILTERS, ProductCard, SectionTitle, Stars, useSite } from "./ui";
import { T } from "./tokens";

export function Home() {
  const s = useSite();
  const N = s.narrow;
  const pad = N ? 18 : 52;
  const shop = (patch: { ages?: Age[]; skills?: Skill[] } = {}) => {
    s.setFilters({ ...NO_FILTERS, ...patch });
    s.go({ name: "catalog" });
  };
  const viewAll = (
    <button className="cd-link" onClick={() => shop()} style={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, color: "#3a7fb0" }}>
      View all {Ico.arrow("#3a7fb0", 13)}
    </button>
  );
  const grid = (ids: string[]) => (
    <div style={{ display: "grid", gridTemplateColumns: N ? "1fr 1fr" : "repeat(4, 1fr)", gap: N ? 16 : 40, padding: N ? "0 18px" : "0 72px" }}>
      {ids.map((id) => <ProductCard key={id} p={byId(id)} variant="home" />)}
    </div>
  );
  return (
    <div>
      {/* hero */}
      <section style={{ position: "relative", height: N ? 420 : 470, backgroundImage: `url(${IMG.heroBg})`, backgroundSize: "cover", backgroundPosition: "center", overflow: "hidden" }}>
        <Header overHero />
        <div style={{ position: "absolute", left: pad, top: N ? 96 : 170, maxWidth: N ? 300 : 560, zIndex: 2 }}>
          <h1 style={{ margin: 0, fontSize: N ? 38 : 62, lineHeight: 1.08, fontWeight: 600, color: T.navy, letterSpacing: -0.5 }}>Play. Learn. Discover.</h1>
          <p style={{ margin: "14px 0 26px", fontSize: N ? 17 : 22, color: T.text, fontWeight: 500 }}>Educational toys for young minds</p>
          <button className="cd-press cd-lift" style={btn("yellow", { fontSize: 17, padding: "12px 38px" })} onClick={() => shop()}>Shop Now</button>
        </div>
        <img src={IMG.heroKid} alt="Child playing with Curio toys" draggable={false} style={{ position: "absolute", right: N ? -40 : 40, bottom: N ? 0 : 30, height: N ? 230 : 380, width: "auto", zIndex: 1 }} />
      </section>

      <div style={{ height: 44 }} />
      <SectionTitle action={viewAll}>Explorer popular items</SectionTitle>
      {grid(POPULAR)}

      <div style={{ height: 56 }} />
      <SectionTitle action={viewAll}>Recommended just for you</SectionTitle>
      {grid(RECOMMENDED)}

      {/* why parents love us */}
      <section style={{ background: T.sky, marginTop: 60, padding: N ? "34px 18px" : "44px 40px 50px", textAlign: "center" }}>
        <h2 style={{ margin: "0 0 26px", fontSize: N ? 19 : 22, fontWeight: 600, color: T.ink }}>Why Parents Loves Us</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: N ? 12 : 44, flexWrap: "wrap" }}>
          {[["Safety First", IMG.whySafety], ["Rent Model", IMG.whyRent], ["Handpick Toys", IMG.whyHandpick], ["Online Support", IMG.whySupport]].map(([l, im]) => (
            <button key={l} className="cd-lift" onClick={() => s.go({ name: l === "Online Support" ? "help" : "about" })} style={{ all: "unset", cursor: "pointer", width: N ? 110 : 168, height: N ? 110 : 168, borderRadius: "50%", background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, fontSize: N ? 13 : 16, fontWeight: 500, color: T.ink }}>
              <img src={im} alt="" style={{ width: N ? 38 : 50, height: N ? 38 : 50 }} draggable={false} />
              {l}
            </button>
          ))}
        </div>
      </section>

      {/* ages */}
      <section style={{ padding: N ? "40px 18px 0" : "56px 60px 0", textAlign: "center" }}>
        <h2 style={{ margin: "0 0 28px", fontSize: N ? 19 : 22, fontWeight: 600, color: T.ink }}>Choose based on age</h2>
        <div style={{ display: "grid", gridTemplateColumns: N ? "1fr 1fr" : "repeat(4, 1fr)", gap: N ? 16 : 32 }}>
          {AGES.map((a) => (
            <button key={a} className="cd-card" onClick={() => shop({ ages: [a] })} style={{ all: "unset", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <span style={{ width: "100%", aspectRatio: "1 / 1", overflow: "hidden", borderRadius: 4, display: "block" }}>
                <img src={AGE_IMG[a]} alt={AGE_NAMES[a]} className="cd-zoom" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
              </span>
              <span style={{ border: `1.5px solid ${T.ink}`, borderRadius: 999, padding: "3px 22px", fontSize: 17, fontWeight: 600, color: T.ink }}>{a}</span>
              <span style={{ fontSize: 15, color: T.text }}>{AGE_NAMES[a]}</span>
            </button>
          ))}
        </div>
      </section>

      {/* skills */}
      <section style={{ padding: N ? "44px 18px 0" : "60px 160px 0", textAlign: "center" }}>
        <h2 style={{ margin: "0 0 28px", fontSize: N ? 19 : 22, fontWeight: 600, color: T.ink }}>Choose based on skills</h2>
        <div style={{ display: "grid", gridTemplateColumns: N ? "1fr 1fr" : "repeat(3, 1fr)", gap: N ? 16 : 22, rowGap: N ? 20 : 26 }}>
          {(["Problem Solving", "Focus", "Creativity", "Logic", "STEM", "Fine Motor"] as Skill[]).map((k) => (
            <button key={k} className="cd-card" onClick={() => shop({ skills: [k] })} style={{ all: "unset", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <span style={{ width: "100%", aspectRatio: "1.5 / 1", overflow: "hidden", borderRadius: 10, display: "block" }}>
                <img src={SKILL_IMG[k]} alt={k} className="cd-zoom" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} draggable={false} />
              </span>
              <span style={{ border: `1.5px solid ${T.ink}`, borderRadius: 999, padding: "4px 14px", fontSize: 14, fontWeight: 500, color: T.ink }}>{k}</span>
            </button>
          ))}
        </div>
      </section>

      {/* testimonials */}
      <section style={{ padding: N ? "44px 18px 0" : "60px 100px 0", textAlign: "center" }}>
        <h2 style={{ margin: "0 0 26px", fontSize: N ? 19 : 22, fontWeight: 600, color: T.ink }}>What parents say</h2>
        <div style={{ display: "grid", gridTemplateColumns: N ? "1fr" : "repeat(3, 1fr)", gap: N ? 14 : 30 }}>
          {[IMG.parent1, IMG.parent2, IMG.parent3].map((im, i) => (
            <figure key={i} style={{ margin: 0, background: "#eaf3f8", border: "1.5px solid #b8cfe0", borderRadius: 6, padding: "18px 20px", textAlign: "left" }}>
              <div style={{ textAlign: "center", marginBottom: 12 }}><Stars value={5} size={18} gap={4} /></div>
              <blockquote style={{ margin: 0, fontSize: 15, lineHeight: 1.45, color: T.ink, textAlign: "center" }}>“{TESTIMONIAL}”</blockquote>
              <figcaption style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 16, paddingTop: 14, borderTop: "1px solid #cfdde7" }}>
                <img src={im} alt="" style={{ width: 50, height: 50, borderRadius: "50%", objectFit: "cover" }} draggable={false} />
                <span>
                  <span style={{ display: "block", fontSize: 15, fontWeight: 700, color: T.ink }}>Sarah Mitchell</span>
                  <span style={{ fontSize: 13, color: T.muted }}>Parent of 6-year-old</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Newsletter />
      <Footer />

    </div>
  );
}

function Newsletter() {
  const s = useSite();
  const N = s.narrow;
  const [mail, setMail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section style={{ margin: N ? "44px 18px 0" : "60px 100px 0", display: "grid", gridTemplateColumns: N ? "1fr" : "1.1fr 1fr", borderRadius: 6, overflow: "hidden" }}>
      <div style={{ background: "#f9e7a3", padding: N ? "24px 20px" : "36px 30px" }}>
        <div style={{ fontSize: 14, letterSpacing: 1.5, color: T.ink, marginBottom: 14 }}>STAY CONNECTED</div>
        <div style={{ fontSize: 21, fontWeight: 600, color: T.ink, marginBottom: 10 }}>Join Our Newsletter</div>
        <p style={{ margin: "0 0 20px", fontSize: 14, color: T.text, lineHeight: 1.45 }}>Get exclusive deals, toy recommendations, and parenting tips delivered to your inbox</p>
        {done ? (
          <div className="cd-in" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#fff", borderRadius: 999, padding: "10px 16px", fontSize: 14, fontWeight: 600, color: T.green }}>
            <span style={{ width: 20, height: 20, borderRadius: "50%", background: T.green, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{Ico.check("#fff", 12)}</span>
            You're subscribed{mail ? ` — ${mail}` : ""}!
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input value={mail} onChange={(e) => setMail(e.target.value)} placeholder="yourmail.here@gmail.com" style={{ flex: "1 1 160px", minWidth: 0, border: "none", borderRadius: 999, padding: "10px 18px", fontFamily: T.font, fontSize: 14, outline: "none", color: T.ink }} className="cd-field" />
            <button type="submit" className="cd-press" style={btn("navy", { background: "#c1a95a", color: T.ink, padding: "9px 22px" })}>Subscribe</button>
          </form>
        )}
        <p style={{ margin: "14px 0 0", fontSize: 13, color: T.text }}>No spam, unsubscribe anytime. We respect your privacy.</p>
      </div>
      <img src={IMG.newsletter} alt="" style={{ width: "100%", height: N ? 190 : "100%", objectFit: "cover", display: "block" }} draggable={false} />
    </section>
  );
}
