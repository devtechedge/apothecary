import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/supplements", label: "Supplements" },
  { href: "/compare", label: "Compare" },
  { href: "/protocol", label: "Protocol" },
  { href: "/methodology", label: "Methodology" },
  { href: "/safety", label: "Safety" },
];

export function SiteHeader() {
  return (
    <header
      className="no-print"
      style={{ borderBottom: "1px solid var(--line)", background: "var(--surface)" }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          paddingTop: 10,
          paddingBottom: 10,
          flexWrap: "wrap",
        }}
      >
        <Link
          href="/"
          style={{ fontWeight: 700, color: "var(--ink)", textDecoration: "none", fontSize: 18 }}
          aria-label="Apothecary home"
        >
          APOTHECARY
        </Link>
        <nav aria-label="Primary" style={{ display: "flex", gap: 4, flexWrap: "wrap", flex: 1 }}>
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="btn"
              style={{ borderColor: "transparent", padding: "6px 10px" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
