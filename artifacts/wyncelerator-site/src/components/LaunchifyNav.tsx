import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Link, useLocation } from "wouter";

const NAV_BG = "#1B2D1B";
const LIME = "#C8F135";

const inter = { fontFamily: "'Inter', sans-serif" };

const LINKS = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs", hasDropdown: true },
  { label: "Community", href: "/community", hasDropdown: true },
  { label: "Resources", href: "/resources", hasDropdown: true },
  { label: "Contact", href: "/contact" },
];

export function LaunchifyNav() {
  const [location] = useLocation();

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: NAV_BG,
        display: "flex", alignItems: "center",
        padding: "0 2rem",
        height: "60px",
      }}
    >
      <Link href="/">
        <div style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 2C6.5 2 3 6 3 11s3.5 9 8 9 8-4 8-9-3.5-9-8-9z" fill={LIME} opacity="0.9" />
            <path d="M8 11l2 2 4-4" stroke={NAV_BG} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ ...inter, fontWeight: 700, fontSize: "1.05rem", color: "#fff", letterSpacing: "-0.02em" }}>
            WyNcelerator
          </span>
        </div>
      </Link>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "2rem" }}>
        {LINKS.map(({ label, href, hasDropdown }) => {
          const isActive = href === "/" ? location === "/" : location.startsWith(href);
          return (
            <Link key={label} href={href}>
              <button
                style={{
                  ...inter,
                  background: "none", border: "none", cursor: "pointer",
                  color: isActive ? "#fff" : "rgba(255,255,255,0.75)",
                  fontSize: "0.875rem", fontWeight: isActive ? 600 : 450,
                  display: "flex", alignItems: "center", gap: "3px",
                  padding: "4px 0",
                  borderBottom: isActive ? `2px solid ${LIME}` : "2px solid transparent",
                  transition: "color 0.15s",
                }}
              >
                {label}
                {hasDropdown && <ChevronDown size={13} style={{ opacity: 0.6 }} />}
              </button>
            </Link>
          );
        })}
      </div>

      <Link href="/apply">
        <button
          style={{
            ...inter,
            background: LIME, border: "none", cursor: "pointer",
            color: NAV_BG, fontWeight: 700, fontSize: "0.82rem",
            padding: "9px 18px", borderRadius: "4px",
            display: "flex", alignItems: "center", gap: "5px",
            letterSpacing: "-0.01em",
          }}
        >
          Application <ArrowUpRight size={14} strokeWidth={2.5} />
        </button>
      </Link>
    </nav>
  );
}
