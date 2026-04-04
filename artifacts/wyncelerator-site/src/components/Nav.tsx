import { useState } from "react";
import { Globe, ArrowUpRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useIsMobile } from "@/hooks/use-mobile";

const barlow = { fontFamily: "'Barlow', sans-serif" };

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Community", href: "/community" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const [location] = useLocation();
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        className="fixed top-4 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 px-3 py-2"
        style={{ width: "calc(100% - 48px)", maxWidth: 960 }}
      >
        <Link href="/">
          <div className="liquid-glass rounded-full flex items-center gap-2 px-4 py-2 shrink-0 cursor-pointer hover:opacity-90 transition-opacity">
            <Globe size={16} className="text-white" />
            <span className="text-white text-sm font-semibold" style={barlow}>WyNcelerator</span>
          </div>
        </Link>

        {!isMobile && (
          <div className="liquid-glass rounded-full flex items-center gap-1 px-3 py-2 flex-1 justify-between">
            <div className="flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = link.href === "/" ? location === "/" : location.startsWith(link.href.split("#")[0]) && link.href !== "/";
                return (
                  <Link key={link.label} href={link.href}>
                    <button
                      className="px-3.5 py-1.5 text-sm font-medium hover:text-white transition-colors rounded-full"
                      style={{ ...barlow, color: isActive ? "#fff" : "rgba(255,255,255,0.7)" }}
                    >
                      {link.label}
                    </button>
                  </Link>
                );
              })}
            </div>
            <Link href="/apply">
              <button
                className="flex items-center gap-1.5 bg-white text-black rounded-full px-4 py-1.5 text-sm font-medium hover:bg-white/90 transition-colors"
                style={barlow}
              >
                Apply Now <ArrowUpRight size={14} />
              </button>
            </Link>
          </div>
        )}

        {isMobile && (
          <div className="liquid-glass rounded-full flex items-center justify-end px-3 py-2 flex-1">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white p-1 flex items-center"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        )}
      </nav>

      {isMobile && menuOpen && (
        <div
          style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 49,
            background: "rgba(10,20,40,0.97)",
            backdropFilter: "blur(20px)",
            display: "flex", flexDirection: "column",
            paddingTop: "80px",
            overflowY: "auto",
          }}
          onClick={() => setMenuOpen(false)}
        >
          <div style={{ flex: 1, padding: "0 1.5rem" }} onClick={(e) => e.stopPropagation()}>
            {NAV_LINKS.map((link) => {
              const isActive = link.href === "/" ? location === "/" : location.startsWith(link.href.split("#")[0]) && link.href !== "/";
              return (
                <Link key={link.label} href={link.href}>
                  <div
                    onClick={() => setMenuOpen(false)}
                    style={{
                      ...barlow,
                      display: "flex", alignItems: "center",
                      padding: "18px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.08)",
                      color: isActive ? "#fff" : "rgba(255,255,255,0.72)",
                      fontWeight: isActive ? 700 : 500,
                      fontSize: "1.1rem",
                      cursor: "pointer",
                    }}
                  >
                    {link.label}
                  </div>
                </Link>
              );
            })}

            <div style={{ marginTop: 32 }}>
              <Link href="/apply">
                <button
                  onClick={() => setMenuOpen(false)}
                  style={{
                    ...barlow,
                    width: "100%",
                    background: "#fff", border: "none", cursor: "pointer",
                    color: "#000", fontWeight: 700, fontSize: "1rem",
                    padding: "16px 24px", borderRadius: "999px",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  }}
                >
                  Apply Now <ArrowUpRight size={16} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
