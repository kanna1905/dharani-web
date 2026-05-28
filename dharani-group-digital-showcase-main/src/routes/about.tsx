import { createFileRoute } from "@tanstack/react-router";
import drilling from "@/assets/drilling.jpg";
import facility from "@/assets/facility.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Dharani Group Limited" },
      { name: "description", content: "Dharani Group Limited is a Tanzania-registered mining company holding a Prospective Mining License in the Mahenge graphite region." },
      { property: "og:title", content: "About Dharani Group Limited" },
      { property: "og:description", content: "Mahenge-focused critical-mineral developer with deep cross-border mining expertise." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A Tanzania-rooted developer of the minerals that move the world."
        image={drilling}
      />

      <section className="py-20 md:py-28 container-x mx-auto max-w-5xl">
        <div className="prose-lg space-y-8">
          <p className="text-2xl md:text-3xl font-display font-semibold leading-snug text-balance">
            Dharani Group Limited was founded to develop Tanzania's untapped critical-mineral
            wealth — beginning with one of the world's largest natural flake graphite belts.
          </p>
          <p className="text-lg text-white leading-relaxed">
            Registered in Dar es Salaam, Dharani has secured a Prospective Mining License (PML)
            covering 64.25&nbsp;sq&nbsp;km in the Mahenge region. Early-stage exploration is
            underway with local and international geologists. Our primary focus is graphite,
            with active expansion interest in copper across Tanzania and Malawi.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {[
            ["Registered", "Dar es Salaam, Tanzania"],
            ["License", "Prospective Mining License (Graphite)"],
            ["Acreage", "64.25 sq km — Mahenge region"],
            ["Focus minerals", "Graphite (primary) · Copper (expansion)"],
          ].map(([k, v]) => (
            <div key={k} className="border-l-2 border-primary pl-6 py-2">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">{k}</div>
              <div className="mt-2 text-lg font-display font-semibold">{v}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted py-24">
        <div className="container-x mx-auto max-w-7xl grid md:grid-cols-2 gap-16 items-center">
          <img src={facility} alt="Mining facility" className="w-full aspect-[4/3] object-cover rounded-sm" />
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-primary">Tanzania</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-balance">An investor-friendly mining nation.</h2>
            <ul className="mt-8 space-y-4 text-white">
              {[
                "One of Africa's most resource-rich nations — gold, graphite, copper, nickel, cobalt, rare earths.",
                "Modern legal framework allowing foreign participation, overseen by the Mining Commission.",
                "Mahenge known globally for high-grade jumbo and super-jumbo flake graphite.",
                "EU-backed infrastructure upgrades opening road and rail corridors to Dar es Salaam port.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24 container-x mx-auto max-w-7xl">
        <p className="text-xs font-semibold tracking-[0.25em] uppercase text-primary">Risk & Responsibility</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold max-w-3xl text-balance">
          Operating with discipline, safety and sustainability.
        </h2>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="bg-card border border-border p-8 rounded-sm">
              <div className="font-display text-xl font-bold">{p.title}</div>
              <p className="mt-3 text-sm text-white leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const pillars = [
  { title: "Sustainable mining", body: "Modern beneficiation, water stewardship and minimal-footprint operations across our license areas." },
  { title: "Strategic planning", body: "Meticulous geological assessment and phased capex to de-risk every stage of the project lifecycle." },
  { title: "Safety first", body: "Worker safety and community well-being are non-negotiable foundations of every site we operate." },
  { title: "Collaborative expertise", body: "A bench of cross-border operators combining African on-the-ground experience with global capital networks." },
  { title: "Market alignment", body: "Focused exclusively on minerals critical to batteries, grids and the renewable transition." },
  { title: "Community engagement", body: "Long-term partnerships with the communities around our operations — local hiring and infrastructure." },
];

function PageHeader({ eyebrow, title, image }: { eyebrow: string; title: string; image: string }) {
  return (
    <section className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-ink/70" />
      <div className="relative container-x mx-auto max-w-7xl text-cream">
        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary">{eyebrow}</p>
        <h1 className="mt-6 font-display text-5xl md:text-7xl font-extrabold leading-[1.02] text-balance max-w-4xl">{title}</h1>
      </div>
    </section>
  );
}
