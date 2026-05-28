import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-mining.jpg";
import facility from "@/assets/facility.jpg";
import graphite from "@/assets/graphite.jpg";
import copperOre from "@/assets/copper-ore.jpg";
import drilling from "@/assets/drilling.jpg";
import battery from "@/assets/battery.jpg";
import minerals from "@/assets/minerals.jpg";
import logo from "@/assets/dharani-logo.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dharani Group Limited — Powering the Energy Transition" },
      { name: "description", content: "Tanzania-based critical minerals company developing high-grade graphite and copper assets for the global energy transition." },
      { property: "og:title", content: "Dharani Group Limited" },
      { property: "og:description", content: "Powering the energy transition through responsible graphite and copper mining in Tanzania." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  useScrollReveal();

  return (
    <div id="top">
      {/* ───── HERO ───── */}
      <section
        className="relative bg-fixed-cover"
        style={{ height: "100vh", minHeight: 620, backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(10,20,16,0.55) 0%, rgba(10,20,16,0.75) 100%)" }} />
        <div className="relative flex flex-col items-center justify-center text-center h-full" style={{ padding: "0 6%" }}>
          <img src={logo} alt="Dharani Group Limited" className="hero-in hero-in-1" style={{ height: 64, background: "var(--cream)", padding: "8px 16px", borderRadius: 2, marginBottom: 36 }} />
          <h1 className="hero-in hero-in-2 text-white" style={{ fontSize: "clamp(38px, 7vw, 76px)", letterSpacing: "0.18em", lineHeight: 1.05, margin: 0 }}>
            POWERING THE
          </h1>
          <h2 className="hero-in hero-in-2 text-white" style={{ fontSize: "clamp(28px, 5vw, 56px)", letterSpacing: "0.18em", marginTop: 6, lineHeight: 1.05, fontWeight: 700 }}>
            ENERGY <span style={{ color: "var(--leaf-bright)" }}>TRANSITION</span>
          </h2>
          <div className="hero-in hero-in-3" style={{ marginTop: 28, height: 1, width: 80, background: "var(--leaf)" }} />
          <p className="hero-in hero-in-3 font-display" style={{ color: "#e0e4ea", fontSize: "clamp(13px, 1.5vw, 16px)", letterSpacing: "0.32em", marginTop: 24, fontWeight: 500 }}>
            64.25 SQ KM · MAHENGE · TANZANIA
          </p>
          <div className="hero-in hero-in-3 flex flex-wrap gap-4 justify-center" style={{ marginTop: 44 }}>
            <Link to="/minerals" className="btn-outline btn-outline-accent">Our Minerals</Link>
            <Link to="/contact" className="btn-outline">Partner With Us</Link>
          </div>
        </div>
      </section>

      {/* ───── ABOUT ───── */}
      <section id="about" className="section-pad" style={{ background: "var(--ink)" }}>
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-20 items-center">
          <div className="reveal">
            <Eyebrow>About Dharani Group</Eyebrow>
            <h2 className="text-white" style={{ fontSize: "clamp(30px, 4vw, 44px)", marginTop: 18, letterSpacing: "0.1em" }}>
              A Tanzania-Rooted Developer<br/>Of Critical Minerals
            </h2>
            <p style={bodyStyle}>
              Dharani Group Limited is registered in Dar es Salaam, Tanzania, and holds a
              Prospective Mining License covering 64.25 sq km in the world-renowned Mahenge
              graphite belt. Backed by 20+ years of cross-border mining leadership, we are
              developing high-grade graphite and copper assets to supply the lithium-ion
              battery, electric vehicle and renewable energy industries.
            </p>
            <div className="flex gap-4 mt-10 flex-wrap">
              <Link to="/about" className="btn-outline btn-outline-accent">Our Story</Link>
              <Link to="/team" className="btn-outline">Leadership</Link>
            </div>
          </div>
          <div className="reveal">
            <img src={facility} alt="Dharani mining facility" style={{ width: "100%", maxHeight: 520, objectFit: "cover", borderRadius: 2, boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }} />
          </div>
        </div>
      </section>

      {/* ───── KEY STATS STRIP ───── */}
      <section style={{ background: "#0d1814", padding: "0 6%" }}>
        <div className="grid grid-cols-2 md:grid-cols-4 reveal-stagger" style={{ gap: 1, background: "rgba(255,255,255,0.05)" }}>
          {[
            { k: "64.25", v: "Sq Km · Mahenge PML" },
            { k: "$30M", v: "Total Investment Plan" },
            { k: "8–10%", v: "Graphite CAGR Forecast" },
            { k: "2×", v: "Copper Demand by 2035" },
          ].map((s) => (
            <div key={s.v} className="reveal" style={{ background: "var(--ink)", padding: "40px 28px", textAlign: "center" }}>
              <div className="font-display" style={{ fontSize: "clamp(34px, 4vw, 52px)", color: "var(--leaf-bright)", letterSpacing: "0.04em", lineHeight: 1 }}>{s.k}</div>
              <div style={{ marginTop: 14, fontSize: 11, color: "#ffffff", letterSpacing: "0.22em", textTransform: "uppercase" }}>{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ───── PROJECTS / OPERATIONS ───── */}
      <section id="features" style={{ background: "#0a1410", padding: "100px 0 80px" }}>
        <div style={{ padding: "0 6%", marginBottom: 56 }} className="reveal text-center">
          <Eyebrow center>Core Projects</Eyebrow>
          <h2 className="text-white" style={{ fontSize: "clamp(28px, 4vw, 42px)", marginTop: 16, letterSpacing: "0.12em" }}>
            The Minerals That Build<br/>The Next Century
          </h2>
        </div>

        <div className="grid md:grid-cols-3 reveal-stagger" style={{ gap: 2, padding: "0 6%" }}>
          {features.map((f) => (
            <article key={f.title} className="reveal feature-card" style={{ background: "#111c18" }}>
              <div style={{ width: "100%", height: 240, overflow: "hidden", position: "relative" }}>
                <img src={f.img} alt={f.title} className="feature-img" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <span className="font-display" style={{ position: "absolute", top: 16, left: 16, background: "var(--leaf)", color: "var(--ink)", padding: "4px 12px", fontSize: 10, letterSpacing: "0.2em", fontWeight: 700 }}>{f.tag}</span>
              </div>
              <div style={{ padding: "28px 26px 30px" }}>
                <h3 className="text-white" style={{ fontSize: 18, letterSpacing: "0.12em", margin: 0 }}>{f.title}</h3>
                <p style={{ marginTop: 14, fontSize: 14, color: "#ffffff", lineHeight: 1.75 }}>{f.body}</p>
                <div style={{ marginTop: 18, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: 12, color: "var(--leaf-bright)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  {f.meta}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───── MARKET OPPORTUNITY ───── */}
      <section className="section-pad" style={{ background: "#0d1814" }}>
        <div className="reveal text-center" style={{ marginBottom: 56 }}>
          <Eyebrow center>Market Opportunity</Eyebrow>
          <h2 className="text-white" style={{ fontSize: "clamp(28px, 4vw, 42px)", marginTop: 16, letterSpacing: "0.12em" }}>
            Two Metals · One Energy Transition
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <MarketCard
            img={graphite}
            tag="Graphite"
            heading="The Anode Material With No Substitute"
            points={[
              "Essential in every lithium-ion battery — no industrial-scale alternative",
              "70%+ of global graphite is processed in China — diversification urgent",
              "Demand growth: 8–10% CAGR over the next decade",
              "Global supply deficits forecast from 2027 onward",
              "Mahenge known globally for jumbo & super-jumbo flake grades",
            ]}
          />
          <MarketCard
            img={copperOre}
            tag="Copper"
            heading="The Metal That Powers Electrification"
            points={[
              "Critical for EV motors, wiring, solar & grid transformers",
              "Global demand forecast to double by 2035",
              "Structural supply shortfall from years of underinvestment",
              "Tanzania belts in Kigoma, Mpanda, Geita, Biharamulo, Tanga",
              "Malawi copper-nickel belts continuous with Zambian Copperbelt",
            ]}
          />
        </div>
      </section>

      {/* ───── TANZANIA / INFRASTRUCTURE ───── */}
      <section className="relative bg-fixed-cover" style={{ backgroundImage: `url(${minerals})`, padding: "120px 6%" }}>
        <div className="absolute inset-0" style={{ background: "rgba(10,20,16,0.85)" }} />
        <div className="relative grid lg:grid-cols-[42%_58%] gap-14 items-start">
          <div className="reveal">
            <Eyebrow>Tanzania · Mahenge</Eyebrow>
            <h2 className="text-white" style={{ fontSize: "clamp(28px, 4vw, 44px)", marginTop: 18, letterSpacing: "0.1em" }}>
              An Investor-Friendly Mining Nation
            </h2>
            <p style={bodyStyle}>
              Tanzania is among Africa's most resource-rich nations — gold, graphite, copper,
              nickel, cobalt and rare earths — supported by a modern legal framework and
              active investor-friendly reforms led by the Mining Commission.
            </p>
          </div>
          <div className="reveal">
            <div className="grid md:grid-cols-2 gap-px" style={{ background: "rgba(255,255,255,0.08)" }}>
              {infrastructure.map((i) => (
                <div key={i.title} style={{ background: "#0d1814", padding: "26px 24px" }}>
                  <div className="font-display" style={{ fontSize: 13, color: "var(--leaf-bright)", letterSpacing: "0.2em", textTransform: "uppercase" }}>{i.title}</div>
                  <p style={{ marginTop: 10, fontSize: 14, color: "#cfd4d8", lineHeight: 1.75 }}>{i.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───── NEIGHBOURING VALIDATION ───── */}
      <section className="section-pad" style={{ background: "var(--ink)" }}>
        <div className="reveal" style={{ maxWidth: 760 }}>
          <Eyebrow>Regional Validation</Eyebrow>
          <h2 className="text-white" style={{ fontSize: "clamp(28px, 4vw, 42px)", marginTop: 18, letterSpacing: "0.1em" }}>
            Proven By The Neighbours
          </h2>
          <p style={bodyStyle}>
            Adjacent Mahenge developments have already de-risked the broader region —
            attracting global capital, offtake partners and EU-backed infrastructure that
            materially benefits Dharani's tenement.
          </p>
        </div>

        <div className="grid md:grid-cols-3 reveal-stagger" style={{ gap: 2, marginTop: 56 }}>
          {validation.map((v) => (
            <div key={v.title} className="reveal" style={{ background: "#111c18", padding: "34px 28px", borderTop: "2px solid var(--leaf)" }}>
              <div className="font-display text-white" style={{ fontSize: 17, letterSpacing: "0.1em" }}>{v.title}</div>
              <p style={{ marginTop: 12, fontSize: 14, color: "#ffffff", lineHeight: 1.8 }}>{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── RISK / VALUES ───── */}
      <section style={{ background: "#0d1814", padding: "100px 6%" }}>
        <div className="reveal text-center" style={{ marginBottom: 56, maxWidth: 720, margin: "0 auto 56px" }}>
          <Eyebrow center>How We Operate</Eyebrow>
          <h2 className="text-white" style={{ fontSize: "clamp(28px, 4vw, 42px)", marginTop: 16, letterSpacing: "0.12em" }}>
            Risk-Aware. Community-First. Built To Last.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-2 reveal-stagger">
          {risks.map((r) => (
            <div key={r.title} className="reveal" style={{ background: "var(--ink)", padding: "28px 22px", textAlign: "center" }}>
              <div className="font-display" style={{ fontSize: 28, color: "var(--leaf-bright)", letterSpacing: "0.05em" }}>{String(r.n).padStart(2, "0")}</div>
              <div className="font-display text-white" style={{ marginTop: 12, fontSize: 14, letterSpacing: "0.12em" }}>{r.title}</div>
              <p style={{ marginTop: 10, fontSize: 12.5, color: "#ffffff", lineHeight: 1.65 }}>{r.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── LEADERSHIP PREVIEW ───── */}
      <section className="section-pad" style={{ background: "var(--ink)" }}>
        <div className="reveal text-center" style={{ marginBottom: 56 }}>
          <Eyebrow center>Leadership</Eyebrow>
          <h2 className="text-white" style={{ fontSize: "clamp(28px, 4vw, 42px)", marginTop: 16, letterSpacing: "0.12em" }}>
            Expertise Driving Our Vision
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 reveal-stagger">
          {leaders.map((l) => (
            <article key={l.name} className="reveal" style={{ background: "#111c18", padding: "36px 32px", display: "flex", gap: 24, alignItems: "flex-start" }}>
              <div style={{ flexShrink: 0, width: 72, height: 72, borderRadius: 2, background: "var(--leaf)", color: "var(--ink)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, letterSpacing: "0.05em" }}>
                {l.initials}
              </div>
              <div>
                <div className="font-display" style={{ fontSize: 11, color: "var(--leaf-bright)", letterSpacing: "0.25em", textTransform: "uppercase" }}>{l.role}</div>
                <h3 className="text-white" style={{ fontSize: 22, marginTop: 8, letterSpacing: "0.08em" }}>{l.name}</h3>
                <p style={{ marginTop: 6, fontSize: 12, color: "#ffffff", letterSpacing: "0.05em" }}>{l.meta}</p>
                <p style={{ marginTop: 14, fontSize: 14, color: "#cfd4d8", lineHeight: 1.75 }}>{l.bio}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="text-center" style={{ marginTop: 40 }}>
          <Link to="/team" className="btn-outline btn-outline-accent">Meet The Team</Link>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="relative bg-fixed-cover" style={{ backgroundImage: `url(${drilling})`, padding: "140px 6%" }}>
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.78)" }} />
        <div className="relative text-center" style={{ maxWidth: 820, margin: "0 auto" }}>
          <Eyebrow center light>The Mahenge Project</Eyebrow>
          <h2 className="reveal text-white" style={{ fontSize: "clamp(32px, 5vw, 56px)", letterSpacing: "0.08em", margin: "24px 0 0", lineHeight: 1.15 }}>
            Partner With Dharani On The Minerals That Matter
          </h2>
          <p className="reveal" style={{ fontSize: 16, color: "#ffffff", margin: "24px auto 0", lineHeight: 1.8, maxWidth: 620 }}>
            Investment, offtake and technical partnerships open. Let's build the next
            decade of critical-mineral supply together.
          </p>
          <div className="reveal flex flex-wrap justify-center" style={{ gap: 16, marginTop: 40 }}>
            <Link to="/contact" className="btn-outline btn-outline-accent">Get In Touch</Link>
            <Link to="/minerals" className="btn-outline">View Portfolio</Link>
          </div>
          <div className="reveal" style={{ marginTop: 50, fontSize: 13, color: "#ffffff", letterSpacing: "0.15em" }}>
            <a href="mailto:rahul@dharanigroup.co" className="hover:text-white" style={{ color: "var(--leaf-bright)" }}>rahul@dharanigroup.co</a>
            <span style={{ margin: "0 14px" }}>·</span>
            <a href="tel:+919885004470" className="hover:text-white" style={{ color: "var(--leaf-bright)" }}>+91 98850 04470</a>
          </div>
        </div>
      </section>
    </div>
  );
}

const bodyStyle: React.CSSProperties = { marginTop: 24, fontSize: 16, color: "#ffffff", lineHeight: 1.9, maxWidth: 620, fontFamily: "var(--font-sans)" };

function Eyebrow({ children, center, light }: { children: React.ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: center ? "center" : "flex-start" }}>
      <span style={{ height: 1, width: 32, background: light ? "var(--leaf-bright)" : "var(--leaf)" }} />
      <span className="font-display" style={{ fontSize: 11, letterSpacing: "0.3em", color: light ? "var(--leaf-bright)" : "var(--leaf)", textTransform: "uppercase", fontWeight: 600 }}>
        {children}
      </span>
    </div>
  );
}

function MarketCard({ img, tag, heading, points }: { img: string; tag: string; heading: string; points: string[] }) {
  return (
    <article className="reveal" style={{ background: "var(--ink)", overflow: "hidden" }}>
      <div style={{ position: "relative", height: 260 }}>
        <img src={img} alt={tag} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,20,16,0.2) 0%, rgba(10,20,16,0.85) 100%)" }} />
        <div style={{ position: "absolute", bottom: 22, left: 26, right: 26 }}>
          <span className="font-display" style={{ background: "var(--leaf)", color: "var(--ink)", padding: "4px 12px", fontSize: 10, letterSpacing: "0.25em", fontWeight: 700, textTransform: "uppercase" }}>{tag}</span>
          <h3 className="text-white" style={{ marginTop: 14, fontSize: 22, letterSpacing: "0.08em", lineHeight: 1.25 }}>{heading}</h3>
        </div>
      </div>
      <ul style={{ padding: "28px 30px 32px", listStyle: "none", margin: 0 }}>
        {points.map((p) => (
          <li key={p} style={{ display: "flex", gap: 14, padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: 14, color: "#cfd4d8", lineHeight: 1.7 }}>
            <span style={{ marginTop: 9, width: 6, height: 6, borderRadius: 9999, background: "var(--leaf)", flexShrink: 0 }} />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

const features = [
  {
    tag: "Primary",
    title: "Graphite Mining — Mahenge",
    img: graphite,
    body: "Prospective Mining License covering 64.25 sq km in Tanzania's flagship jumbo-flake graphite region. Early exploration underway with local & international geologists.",
    meta: "USD 15M Investment Plan",
  },
  {
    tag: "Expansion",
    title: "Copper Mining — Tanga",
    img: copperOre,
    body: "Probable claims identified in the Tanga region with active artisanal mining and small-scale processing already in operation. Pathway to a fully-integrated copper project.",
    meta: "USD 15M Indicative CAPEX",
  },
  {
    tag: "Strategy",
    title: "EV & Battery Supply Chain",
    img: battery,
    body: "Built pit-to-port for global offtake — feeding lithium-ion battery, EV motor, solar and grid-transformer supply chains that define the next century.",
    meta: "Africa's Reliable Source",
  },
];

const infrastructure = [
  { title: "EU-Backed Roads", body: "EU interest (via EcoGraf) financing road upgrades, substation expansion and skilled-labour training in the Mahenge region." },
  { title: "Rail Corridor", body: "Black Rock has signed graphite transport agreements: road → rail-loading at Ifakara → Dar es Salaam port." },
  { title: "Ifakara–Mahenge Road", body: "Road project from Ifakara to Mahenge initiated and nearing completion — directly serving Dharani's tenement." },
  { title: "Great Ruaha Bridge", body: "EU co-funded (USD 62M) bridge improving transport of mining and agricultural products from the region." },
];

const validation = [
  { title: "Black Rock Mining (ASX: BKT)", body: "~84% interest in one of the largest flake-graphite resources globally, in the same Mahenge belt as Dharani's PML." },
  { title: "POSCO Offtake", body: "POSCO has signed investment and offtake arrangements — proof of major-mill interest in Mahenge graphite quality." },
  { title: "EU & International Capital", body: "EU stakeholders and international partners are funding graphite midstream and downstream infrastructure across the region." },
];

const risks = [
  { n: 1, title: "Sustainable Mining", body: "Modern beneficiation, water stewardship and a minimal-footprint approach across all license areas." },
  { n: 2, title: "Strategic Planning", body: "Phased capex and disciplined geological assessment to de-risk every stage." },
  { n: 3, title: "Collaborative Expertise", body: "Cross-border operators combining African ground experience with global capital networks." },
  { n: 4, title: "Safety First", body: "Worker safety and community well-being are non-negotiable foundations of every site." },
  { n: 5, title: "Environmental Balance", body: "Operating in step with environmental regulation and community partnership commitments." },
];

const leaders = [
  {
    initials: "RP",
    name: "Rahul Reddy Petluru",
    role: "Director — Operations & Mining",
    meta: "Indian Citizen · Civil Engineer · 20+ Years",
    bio: "Two decades of leadership in construction and mining across India and Africa — including chromium mining in Zimbabwe and large-scale mining contracts in India.",
  },
  {
    initials: "RJ",
    name: "Roshi Reddy Jambula",
    role: "Director — Technology & Partnerships",
    meta: "USA Resident · Global Networks",
    bio: "A distinguished career in technology-driven organisations, fostering the global networks and strategic partnerships that keep Dharani agile and well-connected.",
  },
];
