import { ArrowUpRight, ChevronDown } from "lucide-react";

const NAV_BG = "#1B2D1B";
const LIME = "#C8F135";
const RED_DOODLE = "#E53E3E";

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2C6.5 2 3 6 3 11s3.5 9 8 9 8-4 8-9-3.5-9-8-9z" fill={LIME} opacity="0.9" />
        <path d="M8 11l2 2 4-4" stroke={NAV_BG} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#fff", letterSpacing: "-0.02em" }}>
        WyNcelerator
      </span>
    </div>
  );
}

function NavLink({ label, hasDropdown }: { label: string; hasDropdown?: boolean }) {
  return (
    <button
      style={{
        background: "none", border: "none", cursor: "pointer",
        color: "rgba(255,255,255,0.82)", fontSize: "0.875rem",
        fontFamily: "'Inter', sans-serif", fontWeight: 450,
        display: "flex", alignItems: "center", gap: "3px",
        padding: "4px 0",
      }}
    >
      {label}
      {hasDropdown && <ChevronDown size={13} style={{ opacity: 0.7 }} />}
    </button>
  );
}

function Navbar() {
  return (
    <nav style={{
      position: "absolute", top: 0, left: 0, right: 0, zIndex: 20,
      background: NAV_BG,
      display: "flex", alignItems: "center",
      padding: "0 2rem",
      height: "60px",
    }}>
      <Logo />
      <div style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
        gap: "2rem",
      }}>
        <NavLink label="About" />
        <NavLink label="Programs" hasDropdown />
        <NavLink label="Community" hasDropdown />
        <NavLink label="Resources" hasDropdown />
        <NavLink label="Contact" />
      </div>
      <button style={{
        background: LIME, border: "none", cursor: "pointer",
        color: "#1a2e1a", fontFamily: "'Inter', sans-serif",
        fontWeight: 700, fontSize: "0.82rem",
        padding: "9px 18px", borderRadius: "4px",
        display: "flex", alignItems: "center", gap: "5px",
        letterSpacing: "-0.01em",
      }}>
        Application <ArrowUpRight size={14} strokeWidth={2.5} />
      </button>
    </nav>
  );
}

function RedDoodles() {
  return (
    <svg
      viewBox="0 0 300 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", right: "4%", top: "50px", width: "300px", height: "260px", pointerEvents: "none" }}
    >
      <path
        d="M240 20 C220 10, 200 40, 250 60 C290 75, 270 30, 240 20"
        stroke={RED_DOODLE} strokeWidth="2.2" fill="none" strokeLinecap="round"
      />
      <line x1="248" y1="15" x2="262" y2="5" stroke={RED_DOODLE} strokeWidth="2" strokeLinecap="round" />
      <line x1="248" y1="15" x2="237" y2="4" stroke={RED_DOODLE} strokeWidth="2" strokeLinecap="round" />
      <line x1="248" y1="15" x2="258" y2="23" stroke={RED_DOODLE} strokeWidth="2" strokeLinecap="round" />

      <path
        d="M60 180 Q90 160 120 185 Q150 210 180 175 Q210 140 240 170"
        stroke={RED_DOODLE} strokeWidth="2.2" fill="none" strokeLinecap="round"
      />
      <path
        d="M240 170 Q270 155 260 190 Q250 215 280 210"
        stroke={RED_DOODLE} strokeWidth="2.2" fill="none" strokeLinecap="round"
      />

      <path
        d="M150 120 Q170 100 200 115 Q230 130 210 150"
        stroke={RED_DOODLE} strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="4 3"
      />
    </svg>
  );
}

function HeroBadge() {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: "8px",
      background: NAV_BG, borderRadius: "999px",
      padding: "6px 14px 6px 10px",
      marginBottom: "24px",
    }}>
      <span style={{
        width: "8px", height: "8px", borderRadius: "50%",
        background: RED_DOODLE, flexShrink: 0,
        boxShadow: `0 0 0 3px rgba(229,62,62,0.25)`,
      }} />
      <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.78rem", color: "#fff" }}>
        Cohort 2026
      </span>
      <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.78rem" }}>·</span>
      <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 450, fontSize: "0.78rem", color: "rgba(255,255,255,0.75)" }}>
        Applications now open
      </span>
      <ArrowUpRight size={13} style={{ color: "rgba(255,255,255,0.55)" }} />
    </div>
  );
}

function CardTray() {
  const cards = [
    {
      title: "Programs",
      desc: "6 pathways: Mini Certificate, Accelerator, Mentorship, Capital, Trade Mission & Community.",
      cta: { label: "To the programs", isPrimary: true },
    },
    {
      title: "Community",
      desc: "Discover our founders, global mentors, partner investors, and cross-border collaborators.",
      cta: { label: "Discover community", isPrimary: false },
    },
    {
      title: "Resources",
      desc: "Access workshops, press kit, founder stories, blog posts, and upcoming events.",
      cta: { label: "Explore resources", isPrimary: false },
    },
  ];

  return (
    <div style={{
      position: "absolute", bottom: 0, left: "50%",
      transform: "translateX(-50%)",
      width: "min(900px, 88%)",
      background: "#F5F2ED",
      borderRadius: "6px 6px 0 0",
      display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
      overflow: "hidden",
      boxShadow: "0 -4px 40px rgba(0,0,0,0.18)",
      zIndex: 10,
    }}>
      {cards.map((card, i) => (
        <div
          key={card.title}
          style={{
            padding: "28px 28px 28px",
            borderLeft: i > 0 ? "1px solid rgba(0,0,0,0.12)" : "none",
            display: "flex", flexDirection: "column", gap: "10px",
          }}
        >
          <h3 style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 700,
            fontSize: "1.05rem", color: "#111", margin: 0,
          }}>
            {card.title}
          </h3>
          <p style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 400,
            fontSize: "0.82rem", color: "#555", lineHeight: 1.55,
            margin: 0, flex: 1,
          }}>
            {card.desc}
          </p>
          {card.cta.isPrimary ? (
            <button style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              background: NAV_BG, color: "#fff",
              border: "none", borderRadius: "4px",
              padding: "10px 16px", cursor: "pointer",
              fontFamily: "'Inter', sans-serif", fontWeight: 600,
              fontSize: "0.82rem", alignSelf: "flex-start",
              marginTop: "4px",
            }}>
              {card.cta.label} <ArrowUpRight size={14} />
            </button>
          ) : (
            <button style={{
              display: "inline-flex", alignItems: "center", gap: "5px",
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Inter', sans-serif", fontWeight: 600,
              fontSize: "0.82rem", color: "#111",
              padding: 0, marginTop: "4px", alignSelf: "flex-start",
            }}>
              {card.cta.label} <ArrowUpRight size={14} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export function WyNceleratorLaunchifyHero() {
  const HERO_H = 840;
  const CARD_H = 170;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#0e1a0e", minHeight: "100vh" }}>
      <div style={{ position: "relative", height: HERO_H, overflow: "hidden" }}>
        <Navbar />

        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(/__mockup/images/wyn-hero-bg.png)",
          backgroundSize: "cover",
          backgroundPosition: "center 20%",
          filter: "saturate(0.08) brightness(0.75)",
        }} />

        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(27,45,27,0.35) 0%, rgba(0,0,0,0.1) 55%, rgba(0,0,0,0.55) 100%)",
        }} />

        <div style={{
          position: "relative", zIndex: 10,
          paddingTop: "120px", paddingLeft: "2.5rem",
          maxWidth: "620px",
        }}>
          <HeroBadge />
          <h1 style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.6rem, 5vw, 3.7rem)",
            lineHeight: 1.08,
            color: "#ffffff",
            letterSpacing: "-0.035em",
            margin: 0,
          }}>
            The accelerator that helps women founders<br />
            <span style={{ color: LIME }}>build global</span> ventures.
          </h1>
        </div>

        <RedDoodles />
        <CardTray />
      </div>
    </div>
  );
}
