import logo from "@/assets/dharani-logo.jpg";

export function SiteFooter() {
  return (
    <footer style={{ background: "#05080d", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ padding: "56px 6% 24px" }}>
        {/* Row 1 */}
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <div>
            <img src={logo} alt="Dharani Group Limited" style={{ height: 56, background: "var(--cream)", padding: "8px 14px", borderRadius: 2 }} />
            <p style={{ marginTop: 18, fontSize: 13, color: "#ffffff", lineHeight: 1.8, maxWidth: 320 }}>
              Tanzania-registered critical-mineral developer — graphite & copper for the global energy transition.
            </p>
          </div>
          <div>
            <div className="font-display text-white" style={{ fontSize: 13, letterSpacing: "0.2em" }}>CONTACT</div>
            <div style={{ marginTop: 16, fontSize: 14, color: "#ffffff", lineHeight: 2 }}>
              <a href="mailto:rahul@dharanigroup.co" className="hover:text-white">rahul@dharanigroup.co</a><br/>
              <a href="tel:+919885004470" className="hover:text-white">+91 98850 04470</a><br/>
              <span style={{ color: "#ffffff" }}>Dar es Salaam, Tanzania</span>
            </div>
          </div>
          <div className="md:text-right">
            <div className="font-display text-white" style={{ fontSize: 13, letterSpacing: "0.2em" }}>NAVIGATE</div>
            <div style={{ marginTop: 16, fontSize: 14, color: "#ffffff", lineHeight: 2 }}>
              <a href="/about" className="hover:text-white block">About</a>
              <a href="/minerals" className="hover:text-white block">Minerals</a>
              <a href="/team" className="hover:text-white block">Leadership</a>
              <a href="/contact" className="hover:text-white block">Contact</a>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-6" style={{ marginTop: 40, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <span className="font-display text-white" style={{ fontSize: 14, letterSpacing: "0.2em", fontWeight: 700 }}>
            DHARANI GROUP LIMITED
          </span>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 2,
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#fff",
                  opacity: 0.6,
                  transition: "opacity 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.6")}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4" style={{ marginTop: 16 }}>
          <p style={{ fontSize: 12, color: "#ffffff", fontFamily: "var(--font-sans)" }}>
            © {new Date().getFullYear()} Dharani Group Limited. All rights reserved.
          </p>
          <a href="/contact" className="font-display" style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--leaf)" }}>
            Partner with us →
          </a>
        </div>
      </div>
    </footer>
  );
}

const icon = (path: React.ReactNode) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">{path}</svg>
);

const socials = [
  { label: "Instagram", href: "#", icon: icon(<path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.5.01-4.74.07-1.07.05-1.65.23-2.04.38-.51.2-.88.44-1.27.83-.39.39-.63.76-.83 1.27-.15.39-.33.97-.38 2.04C2.61 8.5 2.6 8.85 2.6 12s.01 3.5.07 4.74c.05 1.07.23 1.65.38 2.04.2.51.44.88.83 1.27.39.39.76.63 1.27.83.39.15.97.33 2.04.38 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.07-.05 1.65-.23 2.04-.38.51-.2.88-.44 1.27-.83.39-.39.63-.76.83-1.27.15-.39.33-.97.38-2.04.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.07-.23-1.65-.38-2.04a3 3 0 00-.83-1.27 3 3 0 00-1.27-.83c-.39-.15-.97-.33-2.04-.38C15.5 4.01 15.15 4 12 4zm0 3.05a4.95 4.95 0 110 9.9 4.95 4.95 0 010-9.9zm0 1.8a3.15 3.15 0 100 6.3 3.15 3.15 0 000-6.3zm5.2-2.05a1.15 1.15 0 110 2.3 1.15 1.15 0 010-2.3z" />) },
  { label: "Twitter", href: "#", icon: icon(<path d="M18.244 2H21l-6.49 7.41L22 22h-6.844l-5.36-6.94L3.6 22H1l6.93-7.92L1.5 2h7.04l4.85 6.34L18.244 2zm-1.2 18h1.694L7.04 4H5.24l11.806 16z" />) },
  { label: "LinkedIn", href: "#", icon: icon(<path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8h4.52V24H.24V8zm7.4 0H12v2.18h.06c.6-1.13 2.06-2.32 4.24-2.32 4.54 0 5.38 2.99 5.38 6.88V24h-4.52v-7.38c0-1.76-.03-4.03-2.45-4.03-2.46 0-2.84 1.92-2.84 3.9V24H7.64V8z" />) },
  { label: "YouTube", href: "#", icon: icon(<path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />) },
];
