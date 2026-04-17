import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, ChevronDown, Menu, X, Target, Users, Handshake, Info, Rocket, Globe } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useIsMobile } from "@/hooks/use-mobile";

const NAV_BG = "#1F4E79";
const GOLD = "#C6A75C";

const inter = { fontFamily: "'Inter', sans-serif" };

const LINKS = [
  {
    label: "About",
    href: "/about",
    hasDropdown: true,
    dropdownItems: [
      { label: "What We Do", href: "/about#what-we-do", desc: "Our approach and impact model", icon: Info },
      { label: "Mission & Values", href: "/about#mission", desc: "The core principles that drive us", icon: Target },
      { label: "Meet the Team", href: "/about#leadership", desc: "The people behind the mission", icon: Users },
      { label: "Our Partners", href: "/about#partners", desc: "Global collaborators and supporters", icon: Handshake },
    ]
  },
  {
    label: "Programs",
    href: "/programs",
    hasDropdown: true,
    dropdownItems: [
      { label: "Mini Certificate", href: "/programs#mini-certificate", desc: "Business fundamentals for founders", icon: Rocket },
      { label: "Accelerator", href: "/programs#accelerator", desc: "Scaling high-potential ventures", icon: Target },
      { label: "Trade Missions", href: "/programs#trade-missions", desc: "Cross-border market expansion", icon: Globe },
    ]
  },
  { label: "Community", href: "/community" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export function LaunchifyNav() {
  const [location] = useLocation();
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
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
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "1.5rem" }}>
            {LINKS.map(({ label, href, hasDropdown, dropdownItems }) => {
              const isActive = href === "/" ? location === "/" : location.startsWith(href);
              const isDropdownActive = activeDropdown === label;

              return (
                <div
                  key={label}
                  style={{ position: "relative", height: "100%", display: "flex", alignItems: "center" }}
                  onMouseEnter={() => hasDropdown && setActiveDropdown(label)}
                  onMouseLeave={() => hasDropdown && setActiveDropdown(null)}
                >
                  <Link href={href}>
                    <button
                      style={{
                        ...inter,
                        background: "none", border: "none", cursor: "pointer",
                        color: isActive || isDropdownActive ? NAV_BG : "rgba(31,78,121,0.65)",
                        fontSize: "0.875rem", fontWeight: isActive || isDropdownActive ? 600 : 450,
                        display: "flex", alignItems: "center", gap: "3px",
                        padding: "18px 0",
                        borderBottom: isActive ? `2px solid ${GOLD}` : "2px solid transparent",
                        transition: "all 0.15s",
                      }}
                    >
                      {label}
                      {hasDropdown && (
                        <ChevronDown
                          size={13}
                          style={{
                            opacity: 0.6,
                            transform: isDropdownActive ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.2s"
                          }}
                        />
                      )}
                    </button>
                  </Link>

                  {/* Desktop Mega Dropdown */}
                  {hasDropdown && isDropdownActive && dropdownItems && (
                    <div
                      style={{
                        position: "fixed",
                        top: "60px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "calc(100vw - 40px)",
                        maxWidth: "1000px",
                        background: "#fff",
                        border: "1px solid #D9CFC1",
                        borderRadius: "0 0 12px 12px",
                        boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
                        padding: "24px",
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: "16px",
                        zIndex: 99,
                        animation: "navFadeIn 0.2s ease-out"
                      }}
                    >
                      <style>{`
                        @keyframes navFadeIn {
                          from { opacity: 0; transform: translateX(-50%) translateY(-8px); }
                          to { opacity: 1; transform: translateX(-50%) translateY(0); }
                        }
                      `}</style>
                      {dropdownItems.map((item) => (
                        <Link key={item.label} href={item.href}>
                          <div
                            style={{
                              display: "flex",
                              gap: "16px",
                              padding: "16px",
                              borderRadius: "8px",
                              cursor: "pointer",
                              transition: "background 0.2s",
                              color: "inherit",
                              textDecoration: "none"
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#F4EFE8")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            <div
                              style={{
                                width: "40px",
                                height: "40px",
                                background: "rgba(198,167,92,0.1)",
                                borderRadius: "8px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0
                              }}
                            >
                              <item.icon size={20} style={{ color: GOLD }} />
                            </div>
                            <div>
                              <div style={{ ...inter, fontWeight: 700, fontSize: "0.95rem", color: NAV_BG, marginBottom: "4px" }}>
                                {item.label}
                              </div>
                              <div style={{ ...inter, fontSize: "0.8rem", color: "rgba(31,78,121,0.6)" }}>
                                {item.desc}
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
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
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 149,
            background: "#F4EFE8",
            display: "flex", flexDirection: "column",
            paddingTop: "80px",
            overflowY: "auto",
          }}
          onClick={() => setMenuOpen(false)}
        >
          <div style={{ flex: 1, padding: "0 1.5rem" }} onClick={(e) => e.stopPropagation()}>
            {LINKS.map(({ label, href, hasDropdown, dropdownItems }) => {
              const isActive = href === "/" ? location === "/" : location.startsWith(href);
              const [isSubOpen, setIsSubOpen] = useState(false);

              return (
                <div key={label} style={{ borderBottom: "1px solid rgba(31,78,121,0.1)" }}>
                  <div
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "18px 0",
                      cursor: "pointer",
                    }}
                    onClick={() => hasDropdown ? setIsSubOpen(!isSubOpen) : (setMenuOpen(false), window.location.href = href)}
                  >
                    <span style={{
                      ...inter,
                      color: isActive ? NAV_BG : "rgba(31,78,121,0.75)",
                      fontWeight: isActive ? 700 : 500,
                      fontSize: "1.1rem",
                    }}>{label}</span>
                    {hasDropdown && (
                      <ChevronDown
                        size={18}
                        style={{
                          opacity: 0.5,
                          transform: isSubOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s"
                        }}
                      />
                    )}
                  </div>
                  {hasDropdown && isSubOpen && dropdownItems && (
                    <div style={{ paddingBottom: "12px", paddingLeft: "12px" }}>
                      {dropdownItems.map((sub) => (
                        <Link key={sub.label} href={sub.href}>
                          <div
                            onClick={() => setMenuOpen(false)}
                            style={{
                              ...inter,
                              padding: "12px 0",
                              fontSize: "0.95rem",
                              color: "rgba(31,78,121,0.65)",
                              fontWeight: 500,
                              display: "flex",
                              alignItems: "center",
                              gap: "10px"
                            }}
                          >
                            <sub.icon size={16} />
                            {sub.label}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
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
