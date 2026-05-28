import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Dharani Group Limited" },
      { name: "description", content: "Get in touch with Dharani Group Limited to discuss investment, offtake or partnership opportunities in our Tanzanian critical-mineral projects." },
      { property: "og:title", content: "Contact Dharani Group Limited" },
      { property: "og:description", content: "Let's connect and collaborate." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <section className="pt-40 pb-24 md:pt-48 md:pb-32 container-x mx-auto max-w-7xl">
      <div className="grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary">Contact</p>
          <h1 className="mt-6 font-display text-5xl md:text-7xl font-extrabold leading-[1.02] text-balance">
            Let's connect and collaborate.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-white leading-relaxed">
            Whether you're an investor, an offtake buyer, a technical partner or a
            future team member — we'd be glad to start a conversation.
          </p>

          <div className="mt-12 space-y-8">
            <ContactItem label="Email" value="rahul@dharanigroup.co" href="mailto:rahul@dharanigroup.co" />
            <ContactItem label="Phone" value="+91 98850 04470" href="tel:+919885004470" />
            <ContactItem label="Registered Office" value="Dar es Salaam, Tanzania" />
          </div>
        </div>

        <form
          className="lg:col-span-6 bg-card border border-border rounded-sm p-8 md:p-10 space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = new FormData(form);
            const subject = encodeURIComponent(`Enquiry from ${data.get("name") ?? ""}`);
            const body = encodeURIComponent(
              `Name: ${data.get("name")}\nCompany: ${data.get("company")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
            );
            window.location.href = `mailto:rahul@dharanigroup.co?subject=${subject}&body=${body}`;
          }}
        >
          <h2 className="font-display text-2xl font-bold">Send us a message</h2>
          <Field label="Full name" name="name" required />
          <Field label="Company" name="company" />
          <Field label="Email" name="email" type="email" required />
          <Field label="Message" name="message" required textarea />
          <button
            type="submit"
            className="w-full inline-flex justify-center items-center rounded-sm bg-ink px-6 py-4 text-sm font-semibold text-cream hover:bg-primary transition-colors"
          >
            Send message →
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, textarea }: { label: string; name: string; type?: string; required?: boolean; textarea?: boolean }) {
  const cls = "w-full bg-background border border-input rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors";
  return (
    <label className="block">
      <span className="text-xs font-semibold tracking-[0.15em] uppercase text-white">{label}{required ? " *" : ""}</span>
      {textarea ? (
        <textarea name={name} required={required} rows={5} className={`${cls} mt-2 resize-none`} />
      ) : (
        <input type={type} name={name} required={required} className={`${cls} mt-2`} />
      )}
    </label>
  );
}

function ContactItem({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = <span className="font-display text-2xl md:text-3xl font-semibold hover:text-primary transition-colors">{value}</span>;
  return (
    <div className="border-l-2 border-primary pl-6">
      <div className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">{label}</div>
      <div className="mt-2">{href ? <a href={href}>{inner}</a> : inner}</div>
    </div>
  );
}
