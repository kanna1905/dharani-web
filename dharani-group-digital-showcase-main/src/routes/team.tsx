import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Leadership Team — Dharani Group Limited" },
      { name: "description", content: "Meet the leadership behind Dharani Group Limited — decades of mining, civil engineering and technology expertise across India, Africa and the US." },
      { property: "og:title", content: "Leadership — Dharani Group Limited" },
      { property: "og:description", content: "Cross-border mining and technology leadership." },
      { property: "og:url", content: "/team" },
    ],
    links: [{ rel: "canonical", href: "/team" }],
  }),
  component: Team,
});

function Team() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-24 container-x mx-auto max-w-7xl">
        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary">Leadership</p>
        <h1 className="mt-6 font-display text-5xl md:text-7xl font-extrabold leading-[1.02] max-w-4xl text-balance">
          Expertise driving our strategic vision.
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-white leading-relaxed">
          Decades of cross-border mining, civil engineering and technology leadership —
          executing complex projects across India, Africa and North America.
        </p>
      </section>

      <section className="pb-24 container-x mx-auto max-w-7xl space-y-8">
        {leaders.map((l) => (
          <article key={l.name} className="grid md:grid-cols-12 gap-8 bg-card border border-border rounded-sm p-8 md:p-12">
            <div className="md:col-span-4">
              <div className="aspect-square bg-ink text-cream rounded-sm flex items-center justify-center">
                <span className="font-display text-6xl font-extrabold">{l.initials}</span>
              </div>
            </div>
            <div className="md:col-span-8">
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-primary">{l.role}</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold">{l.name}</h2>
              <p className="mt-2 text-sm text-white">{l.meta}</p>
              <div className="mt-6 space-y-4 text-white leading-relaxed">
                {l.bio.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

const leaders = [
  {
    name: "Mr. Rahul Reddy Petluru",
    initials: "RP",
    role: "Director — Operations & Mining",
    meta: "Indian citizen · Civil Engineer · 20+ years",
    bio: [
      "Mr. Rahul Reddy Petluru brings over 20 years of leadership experience in the construction and mining sectors across India and Africa.",
      "A seasoned civil engineer, he has successfully directed large-scale projects ranging from chromium mining operations in Zimbabwe to diverse mining contracts within India.",
      "His career reflects a proven ability to manage complex projects, navigate cross-border operations and deliver results in challenging environments — contributing strategic insight and operational excellence to the Dharani leadership team.",
    ],
  },
  {
    name: "Mr. Roshi Reddy Jambula",
    initials: "RJ",
    role: "Director — Technology & Strategic Partnerships",
    meta: "USA resident · Technology & global networks",
    bio: [
      "Mr. Roshi Reddy Jambula has built a distinguished career in technology-driven organizations, combining deep industry expertise with a forward-looking approach to innovation.",
      "Residing in the United States, he brings a wealth of experience in fostering global networks and strategic partnerships that strengthen organizational reach and competitiveness.",
      "His ability to bridge technical insight with strategic vision keeps Dharani agile, globally connected and well-positioned for long-term offtake and capital partnerships.",
    ],
  },
];
