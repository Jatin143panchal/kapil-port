import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          Kapil<span className="opacity-60"> Sharma</span>
        </Link>
        <ul className="flex items-center gap-1 sm:gap-2 rounded-full border border-border px-2 py-1.5">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "bg-white text-[oklch(0.42_0.27_268)]" }}
                className="rounded-full px-3 sm:px-4 py-1.5 text-sm font-medium transition-colors hover:bg-white/10"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
