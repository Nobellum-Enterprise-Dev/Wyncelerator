import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useIsMobile } from "@/hooks/use-mobile";

const NAV_BG = "#1F4E79";
const GOLD = "#C6A75C";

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
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          background: "#F4EFE8",
          borderBottom: "1px solid #D9CFC1",
          display: "flex", alignItems: "center",
          padding: "0 1.25rem",
          height: "60px",
        }}
      >
        <Link href="/">
          <div style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M11 2C6.5 2 3 6 3 11s3.5 9 8 9 8-4 8-9-3.5-9-8-9z" fill={GOLD} opacity="0.9" />
              <path d="M8 11l2 2 4-4" stroke="#F4EFE8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ ...inter, fontWeight: 700, fontSize: "1.05rem", color: NAV_BG, letterSpacing: "-0.02em" }}>
              WyNcelerator
            </span>
          </div>
        </Link>

        {!isMobile && (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "2rem" }}>
            {LINKS.map(({ label, href, hasDropdown }) => {
              const isActive = href === "/" ? location === "/" : location.startsWith(href);
              return (
                <Link key={label} href={href}>
                  <button
                    style={{
                      ...inter,
                      background: "none", border: "none", cursor: "pointer",
                      color: isActive ? NAV_BG : "rgba(31,78,121,0.65)",
                      fontSize: "0.875rem", fontWeight: isActive ? 600 : 450,
                      display: "flex", alignItems: "center", gap: "3px",
                      padding: "4px 0",
                      borderBottom: isActive ? `2px solid ${GOLD}` : "2px solid transparent",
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
        )}

        {!isMobile && (
          <Link href="/apply">
            <button
              style={{
                ...inter,
                background: GOLD, border: "none", cursor: "pointer",
                color: NAV_BG, fontWeight: 700, fontSize: "0.82rem",
                padding: "9px 18px", borderRadius: "20px",
                display: "flex", alignItems: "center", gap: "5px",
                letterSpacing: "-0.01em",
              }}
            >
              Application <ArrowUpRight size={14} strokeWidth={2.5} />
            </button>
          </Link>
        )}

        {isMobile && (
          <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: NAV_BG, padding: "8px", display: "flex", alignItems: "center",
              }}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        )}
      </nav>

      {isMobile && menuOpen && (
        <div
          style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 49,
            background: "#F4EFE8",
            display: "flex", flexDirection: "column",
            paddingTop: "80px",
            overflowY: "auto",
          }}
          onClick={() => setMenuOpen(false)}
        >
          <div style={{ flex: 1, padding: "0 1.5rem" }} onClick={(e) => e.stopPropagation()}>
            {LINKS.map(({ label, href, hasDropdown }) => {
              const isActive = href === "/" ? location === "/" : location.startsWith(href);
              return (
                <Link key={label} href={href}>
                  <div
                    onClick={() => setMenuOpen(false)}
                    style={{
                      ...inter,
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "18px 0",
                      borderBottom: "1px solid rgba(31,78,121,0.1)",
                      color: isActive ? NAV_BG : "rgba(31,78,121,0.75)",
                      fontWeight: isActive ? 700 : 500,
                      fontSize: "1.1rem",
                      cursor: "pointer",
                    }}
                  >
                    <span>{label}</span>
                    {hasDropdown && <ChevronDown size={16} style={{ opacity: 0.5 }} />}
                  </div>
                </Link>
              );
            })}

            <div style={{ marginTop: 32 }}>
              <Link href="/apply">
                <button
                  onClick={() => setMenuOpen(false)}
                  style={{
                    ...inter,
                    width: "100%",
                    background: GOLD, border: "none", cursor: "pointer",
                    color: NAV_BG, fontWeight: 700, fontSize: "1rem",
                    padding: "16px 24px", borderRadius: "6px",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  }}
                >
                  Apply Now <ArrowUpRight size={16} strokeWidth={2.5} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
