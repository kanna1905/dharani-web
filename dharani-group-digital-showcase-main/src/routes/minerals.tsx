import { createFileRoute, Link } from "@tanstack/react-router";
import graphite from "@/assets/graphite.jpg";
import copper from "@/assets/copper-mine.jpg";
import copperOre from "@/assets/copper-ore.jpg";
import battery from "@/assets/battery.jpg";
import site from "@/assets/site.jpg";

export const Route = createFileRoute("/minerals")({
  head: () => ({
    meta: [
      { title: "Minerals — Graphite & Copper | Dharani Group Limited" },
      { name: "description", content: "High-grade flake graphite from Mahenge and copper assets across Tanzania and Malawi — fueling EVs, batteries and the renewable energy grid." },
      { property: "og:title", content: "Minerals — Dharani Group Limited" },
      { property: "og:description", content: "Graphite and copper assets powering the global energy transition." },
      { property: "og:url", content: "/minerals" },
    ],
    links: [{ rel: "canonical", href: "/minerals" }],
  }),
  component: Minerals,
});

function Minerals() {
  return (
    <>
      <section className="pt-40 pb-20 md:pt-48 md:pb-28 container-x mx-auto max-w-7xl">
        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary">Mineral Portfolio</p>
        <h1 className="mt-6 font-display text-5xl md:text-7xl font-extrabold leading-[1.02] max-w-4xl text-balance">
          The metals that build the next century.
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-white leading-relaxed">
          From the Mahenge graphite belt in Tanzania to copper prospects across East
          Africa, Dharani is targeting the precise raw materials the energy transition cannot do without.
        </p>
      </section>

      {/* GRAPHITE */}
      <section id="graphite" className="bg-muted py-24 md:py-32">
        <div className="container-x mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-primary">Primary focus</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl font-extrabold">Graphite</h2>
            <p className="mt-6 text-lg text-white leading-relaxed">
              A crystalline form of carbon, graphite is the irreplaceable anode material
              for every lithium-ion battery on Earth. Demand is forecast to grow
              8–10% CAGR over the next decade as EVs and grid storage scale.
            </p>
            <ul className="mt-8 space-y-3 text-white">
              {[
                "Mahenge region — known globally for jumbo & super-jumbo flake grades",
                "70%+ of global graphite is processed in China — markets demand diversification",
                "Africa positioned as the reliable alternative source for natural graphite",
                "Global supply deficits forecast from 2027 onward",
              ].map((t) => (
                <li key={t} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="order-1 lg:order-2">
            <img src={graphite} alt="High-grade flake graphite" className="w-full aspect-square object-cover rounded-sm" />
          </div>
        </div>

        <div className="container-x mx-auto max-w-7xl mt-20 grid md:grid-cols-3 gap-px bg-border rounded-sm overflow-hidden">
          {[
            ["8–10%", "CAGR demand growth forecast"],
            ["USD 15M", "estimated graphite project investment"],
            ["2027+", "global supply deficit predicted"],
          ].map(([k, v]) => (
            <div key={v} className="bg-background p-8">
              <div className="font-display text-white text-4xl font-extrabold">{k}</div>
              <div className="mt-3 text-sm text-white">{v}</div>
            </div>
          ))}
        </div>

        <div className="container-x mx-auto max-w-7xl mt-20 grid md:grid-cols-2 gap-6">
          <InfoBlock
            image={battery}
            title="Powering the EV revolution"
            body="No industrial-scale substitute exists for graphite in lithium-ion anode production. Every EV battery contains 50–100 kg of it."
          />
          <InfoBlock
            image={site}
            title="The Mahenge advantage"
            body="High-grade jumbo flake commands premium pricing. Neighboring developments (Black Rock Mining, Epanko) have secured EU-backed infrastructure and major offtake partners — materially de-risking the broader region."
          />
        </div>
      </section>

      {/* COPPER */}
      <section id="copper" className="py-24 md:py-32">
        <div className="container-x mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
          <img src={copper} alt="Open-pit copper mine" className="w-full aspect-square object-cover rounded-sm" />
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-primary">Expansion focus</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl font-extrabold">Copper</h2>
            <p className="mt-6 text-lg text-white leading-relaxed">
              Copper is the metal of electrification — wiring, motors, renewables,
              transformers. Global demand is forecast to double by 2035 while years
              of underinvestment have set up a structural supply shortfall.
            </p>
            <ul className="mt-8 space-y-3 text-white">
              {[
                "Tanzania copper belts in Kigoma, Mpanda, Geita and Biharamulo",
                "Probable claims identified near the Tanga region with active artisanal mining",
                "Malawi copper-nickel belts continuous with the Zambian Copperbelt",
                "USD 15M estimated capex for fully-integrated copper project",
              ].map((t) => (
                <li key={t} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container-x mx-auto max-w-7xl mt-20">
          <h3 className="font-display text-2xl font-bold">Copper project — indicative capex</h3>
          <div className="mt-6 border border-border rounded-sm overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-ink text-cream">
                <tr>
                  <th className="px-6 py-4 font-semibold">Description</th>
                  <th className="px-6 py-4 font-semibold text-right">USD (Mil.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Claim purchase (up to PL)", "2.00"],
                  ["Pre-operative & exploration activities", "3.50"],
                  ["Working capital & liaising", "2.00"],
                  ["Equipment & CIP beneficiation plant", "7.50"],
                ].map(([d, a]) => (
                  <tr key={d} className="bg-card">
                    <td className="px-6 py-4">{d}</td>
                    <td className="px-6 py-4 text-right font-medium">{a}</td>
                  </tr>
                ))}
                <tr className="bg-muted font-bold">
                  <td className="px-6 py-4">Total</td>
                  <td className="px-6 py-4 text-right">15.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-white">
            Indicative figures. Actual costs may vary 10–25% based on regulatory, market and logistical factors.
          </p>
        </div>

        <div className="container-x mx-auto max-w-7xl mt-20">
          <InfoBlock
            image={copperOre}
            title="A metal with no plan-B"
            body="From every EV motor to every solar inverter and grid transformer, electrification runs on copper. The energy transition cannot happen without it."
            wide
          />
        </div>
      </section>

      <section className="bg-ink text-cream py-24">
        <div className="container-x mx-auto max-w-5xl text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-balance">
            Partner with us on the minerals that matter.
          </h2>
          <Link to="/contact" className="mt-10 inline-flex rounded-sm bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground hover:bg-leaf-deep transition-colors">
            Get in touch →
          </Link>
        </div>
      </section>
    </>
  );
}

function InfoBlock({ image, title, body, wide }: { image: string; title: string; body: string; wide?: boolean }) {
  return (
    <article className={`relative overflow-hidden rounded-sm ${wide ? "min-h-[360px]" : "min-h-[320px]"}`}>
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
      <div className="relative p-8 flex flex-col justify-end h-full min-h-[320px] text-cream">
        <h4 className="font-display text-2xl font-bold">{title}</h4>
        <p className="mt-3 text-cream/85 max-w-xl">{body}</p>
      </div>
    </article>
  );
}
