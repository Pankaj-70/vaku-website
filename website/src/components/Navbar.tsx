import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import BetaBadge from "./BetaBadge";
import Logo from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/#how-it-works", label: "How it works" },
  { to: "/versions", label: "Versions" },
  { to: "/privacy-policy", label: "Privacy" },
  { to: "/support", label: "Support us" },
  { to: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // Starts hidden on the home page so the button doesn't flash before the hero is measured.
  const [heroCta, setHeroCta] = useState(pathname === "/");
  useEffect(() => {
    const cta = document.querySelector("[data-hero-cta]");
    if (!cta) { setHeroCta(false); return; }
    const seen = new IntersectionObserver(([e]) => setHeroCta(e.isIntersecting), { rootMargin: "-65px 0px 0px 0px" });
    seen.observe(cta);
    return () => seen.disconnect();
  }, [pathname]);
  // Links that jump to a section of the home page only show on the home page.
  const shown = pathname === "/" ? links : links.filter((l) => !l.to.includes("#"));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2 font-semibold" onClick={() => setOpen(false)}>
          <Logo size={30} /> Vaku <span className="hidden sm:inline-block"><BetaBadge /></span>
        </Link>
        <ul className="hidden items-center gap-5 text-sm text-muted lg:flex">
          {shown.map((l) => (
            <li key={l.label}><Link className="hover:text-fg" to={l.to}>{l.label}</Link></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link to="/#download" className={`btn btn-gradient nav-dl ${heroCta ? "is-hidden" : ""}`}>Download app</Link>
          <button className="p-2 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-3 lg:hidden">
          {shown.map((l) => (
            <li key={l.label}><Link className="block py-2 text-muted" to={l.to} onClick={() => setOpen(false)}>{l.label}</Link></li>
          ))}
        </ul>
      )}
    </header>
  );
}
