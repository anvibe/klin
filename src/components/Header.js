import { Plus } from "lucide-react";
import Logo from "./Logo";
import { STUDIO } from "../data";
import { Link } from "../router";
import { useReveal } from "../motion";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/studio", label: "Studio" },
];

export default function Header({ path }) {
  const current = (href) => (path === href || path.startsWith(`${href}/`) ? "page" : undefined);
  const header = useReveal("load", { rise: ".brand, .main-nav a, .header-column a" });
  return (
    <header ref={header} className="site-header">
      <Link className="brand" href="/" aria-label={`${STUDIO}, home`}>
        <Logo size={26} />
        <span className="brand-name">{STUDIO}</span>
      </Link>
      <nav className="main-nav" aria-label="Primary">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} aria-current={current(n.href)}>
            {n.label}
          </Link>
        ))}
      </nav>
      {/* Same width as the hero's tile column, so their left edges line up. */}
      <div className="header-column">
        <Link className="header-cta" href="/contact" aria-current={current("/contact")}>
          <Plus size={18} aria-hidden="true" />
          Start a project
        </Link>
      </div>
    </header>
  );
}
