import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logo from "@/assets/dharani-logo.jpg";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/minerals", label: "Minerals" },
  { to: "/team", label: "Leadership" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-[999]"
      style={{
        background: scrolled ? "rgba(10, 20, 16, 0.95)" : "rgba(10,20,16,0.35)",
        backdropFilter: scrolled ? "blur(10px)" : "blur(4px)",
        WebkitBackdropFilter: scrolled ? "blur(10px)" : "blur(4px)",
        transition: "background 0.4s ease",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      <div className="flex items-center justify-between" style={{ padding: "14px 6%" }}>
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center" aria-label="Dharani Group Limited">
          <img
            src={logo}
            alt="Dharani Group Limited"
            style={{ height: 42, width: "auto", display: "block", background: "var(--cream)", padding: "4px 10px", borderRadius: 2 }}
          />
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="nav-link text-white font-sans"
              style={{
                fontSize: 12,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden p-2 text-white"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <><path d="M3 6h18" /><path d="M3 12h18" /><path d="M3 18h18" /></>}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden" style={{ background: "rgba(10,20,16,0.97)", backdropFilter: "blur(8px)" }}>
          <div className="flex flex-col gap-4" style={{ padding: "16px 6% 28px" }}>
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-white font-sans"
                style={{ fontSize: 14, letterSpacing: "0.15em", textTransform: "uppercase" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
