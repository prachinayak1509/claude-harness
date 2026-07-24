import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/location", label: "Location & Hours" },
  { to: "/contact", label: "Contact" },
];

export default function NavBar() {
  return (
    <header className="sticky top-0 z-10 bg-[var(--color-cream)]/95 backdrop-blur border-b border-[var(--color-brown)]/10">
      <nav className="max-w-5xl mx-auto flex flex-wrap items-center justify-between px-4 py-3 font-body">
        <NavLink to="/" className="text-xl font-bold tracking-tight" style={{ fontFamily: "Georgia, serif" }}>
          The Corner Cup
        </NavLink>
        <ul className="flex flex-wrap gap-1 sm:gap-2 text-sm sm:text-base">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? "bg-[var(--color-terracotta)] text-white"
                      : "hover:bg-[var(--color-brown)]/10"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
