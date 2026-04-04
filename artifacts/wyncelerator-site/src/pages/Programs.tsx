import { useState } from "react";
import { ArrowUpRight, Clock, Users, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { LaunchifyNav } from "@/components/LaunchifyNav";
import { useIsMobile } from "@/hooks/use-mobile";

const NAV_BG = "#1F4E79";
const GOLD = "#C6A75C";
const CREAM = "#F4EFE8";
const inter = { fontFamily: "'Inter', sans-serif" };

const programs = [
  {
    id: "mini-certificate",
    number: "01",
    name: "Mini Business Certificate",
    tag: "Foundation",
    tagColor: "#2E5FA3",
    format: "Hybrid (Virtual + Toronto in-person)",
    timeline: "9–12 weeks",
    who: "Early-stage women entrepreneurs, newcomers, first-time founders",
    description:
      "Our flagship entry-point program. Learn business fundamentals, Canadian market entry, and funding readiness through a structured curriculum with weekly live sessions, peer cohorts, and 1:1 mentorship. Culminates in a Demo Day pitch.",
    cta: "Enroll Now",
  },
  {
    id: "accelerator",
    number: "02",
    name: "Accelerator Program",
    tag: "Core Program",
    tagColor: "#1F4E79",
    format: "Virtual-first with Toronto immersion",
    timeline: "3–6 months",
    who: "Post-certificate founders & direct high-potential applicants",
    description:
      "WyNcelerator's core growth engine. 3-6 months of intensive support covering investor readiness, strategic advisory, and cross-border market entry. Selective intake. Built for founders ready to move fast.",
    cta: "Apply to Accelerate",
  },
  {
    id: "trade-missions",
    number: "03",
    name: "Trade Missions & Delegations",
    tag: "Global Access",
    tagColor: "#7B5EA7",
    format: "In-person (inbound + outbound)",
    timeline: "Multi-day delegations",
    who: "Founders ready for cross-border market expansion",
    description:
      "Inbound: bring international founders to Toronto — ecosystem tours (DMZ, Vector Institute), investor exposure, and corporate partner meetings. Outbound: Canadian delegations to Türkiye, conferences like PDAC, and global tech summits.",
    cta: "Join a Mission",
  },
  {
    id: "mentorship",
    number: "04",
    name: "Mentorship Network",
    tag: "Advisory",
    tagColor: "#2A7D5E",
    format: "Virtual 1:1 matching",
    timeline: "Ongoing — 3-month cycles",
    who: "All WyNcelerator founders and alumni",
    description:
      "Cross-border mentor pool of diaspora leaders and industry experts. 1:1 advisory matching across legal, finance, technology, and business development. Mentors who understand the cross-border experience because they've lived it.",
    cta: "Get Matched",
  },
  {
    id: "capital",
    number: "05",
    name: "Capital Access",
    tag: "Funding",
    tagColor: "#A0522D",
    format: "Events + Investor Advisory",
    timeline: "Quarterly cohorts + rolling",
    who: "Founders actively fundraising or grant-seeking",
    description:
      "Demo Days, investor roundtables, and grant navigation. Direct access to angels, VCs, and grant programs supporting women and newcomer founders. A future WyNcelerator micro-fund is in development.",
    cta: "Access Capital",
  },
  {
    id: "community",
    number: "06",
    name: "Community Platform",
    tag: "Network",
    tagColor: "#C6A75C",
    format: "Virtual + Toronto events",
    timeline: "Year-round, always open",
    who: "All founders, alumni, supporters, and collaborators",
    description:
      "Women leadership circles, founder salons, networking events, and peer support. Your network before, during, and after your program. Join 200+ founders building across borders. Once a WyNcelerator founder, always part of this community.",
    cta: "Join Community",
  },
];

function ProgramCard({ program, index }: { program: typeof programs[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#fff" : CREAM,
        border: `1px solid rgba(0,0,0,0.10)`,
        borderRadius: "10px",
        padding: "28px 24px",
        display: "flex", flexDirection: "column", gap: "14px",
        transition: "background 0.18s, box-shadow 0.18s",
        boxShadow: hovered ? "0 8px 40px rgba(0,0,0,0.09)" : "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <span style={{ ...inter, fontSize: "0.7rem", fontWeight: 700, color: "rgba(0,0,0,0.3)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          {program.number}
        </span>
        <span style={{
          ...inter, fontSize: "0.7rem", fontWeight: 600,
          color: "#fff",
          background: program.tagColor,
          borderRadius: "999px", padding: "3px 10px",
          letterSpacing: "0.03em",
        }}>
          {program.tag}
        </span>
      </div>

      <h3 style={{ ...inter, fontSize: "1.15rem", fontWeight: 700, color: "#0d1a0d", margin: 0, lineHeight: 1.2 }}>
        {program.name}
      </h3>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Clock size={12} style={{ color: "#666", flexShrink: 0 }} />
          <span style={{ ...inter, fontSize: "0.75rem", color: "#555" }}>{program.timeline}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Users size={12} style={{ color: "#666", flexShrink: 0 }} />
          <span style={{ ...inter, fontSize: "0.75rem", color: "#555" }}>{program.format}</span>
        </div>
      </div>

      <p style={{ ...inter, fontSize: "0.8rem", fontWeight: 500, color: "#333", margin: 0, lineHeight: 1.4 }}>
        <span style={{ color: "#888", fontWeight: 400 }}>For: </span>{program.who}
      </p>

      <p style={{ ...inter, fontSize: "0.82rem", color: "#555", margin: 0, lineHeight: 1.6, fontWeight: 400, flex: 1 }}>
        {program.description}
      </p>

      <Link href="/apply">
        <button
          style={{
            ...inter,
            display: "inline-flex", alignItems: "center", gap: "6px",
            background: hovered ? NAV_BG : "transparent",
            color: hovered ? "#fff" : NAV_BG,
            border: `1.5px solid ${NAV_BG}`,
            borderRadius: "4px",
            padding: "9px 16px", cursor: "pointer",
            fontWeight: 600, fontSize: "0.8rem", alignSelf: "flex-start",
            transition: "background 0.18s, color 0.18s",
            marginTop: "4px",
          }}
        >
          {program.cta} <ArrowUpRight size={13} />
        </button>
      </Link>
    </div>
  );
}

function Hero() {
  const isMobile = useIsMobile();
  return (
    <div style={{ position: "relative", height: isMobile ? 380 : 520, overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(/team/IMG_6621.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center 35%",
        filter: "saturate(0.06) brightness(0.65)",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(15,30,60,0.5) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.6) 100%)",
      }} />
      {!isMobile && (
        <svg
          viewBox="0 0 280 240" fill="none"
          style={{ position: "absolute", right: "5%", top: 80, width: 280, height: 240, pointerEvents: "none" }}
        >
          <path d="M220 30 C200 15, 175 45, 230 65 C270 78, 255 28, 220 30" stroke="#C6A75C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <line x1="228" y1="24" x2="242" y2="14" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
          <line x1="228" y1="24" x2="218" y2="13" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
          <path d="M80 170 Q110 148 145 172 Q175 196 210 162" stroke="#C6A75C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M210 162 Q240 148 232 182" stroke="#C6A75C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      )}
      <div style={{ position: "relative", zIndex: 10, paddingTop: isMobile ? 80 : 116, paddingLeft: isMobile ? "1rem" : "2.5rem", paddingRight: isMobile ? "1rem" : "2.5rem", maxWidth: 680 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(10,30,50,0.75)", backdropFilter: "blur(10px)", borderRadius: 999, padding: "6px 14px 6px 10px", marginBottom: 18,
          border: "1px solid rgba(198,167,92,0.2)",
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#2E8B57", flexShrink: 0, boxShadow: "0 0 0 3px rgba(46,139,87,0.25)" }} />
          <span style={{ ...inter, fontWeight: 600, fontSize: "0.78rem", color: "#fff" }}>6 Pathways</span>
          <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem" }}>·</span>
          <span style={{ ...inter, fontWeight: 450, fontSize: "0.78rem", color: "rgba(255,255,255,0.75)" }}>All equity-free</span>
          <ArrowUpRight size={13} style={{ color: "rgba(255,255,255,0.5)" }} />
        </div>
        <h1 style={{
          ...inter, fontWeight: 800,
          fontSize: isMobile ? "2rem" : "clamp(2.4rem, 5vw, 3.5rem)",
          lineHeight: 1.06, color: "#fff",
          letterSpacing: "-0.035em", margin: 0,
        }}>
          Six pathways.<br />
          <span style={{ color: GOLD }}>One mission.</span>
        </h1>
        <p style={{
          ...inter, fontWeight: 400, fontSize: "0.97rem",
          color: "rgba(255,255,255,0.72)", marginTop: 14, maxWidth: 480, lineHeight: 1.65,
        }}>
          Choose the program that fits your stage. Every pathway is equity-free, cross-border by design, and built to help you build global ventures.
        </p>
      </div>
    </div>
  );
}

function EquityFreeBanner() {
  const isMobile = useIsMobile();
  return (
    <div style={{
      background: "#fff", padding: isMobile ? "32px 1rem" : "48px 2.5rem",
      borderTop: "1px solid #D9CFC1", borderBottom: "1px solid #D9CFC1",
      display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 20,
    }}>
      <div style={{ display: "flex", gap: isMobile ? 16 : 32, flexWrap: "wrap", justifyContent: "center", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "center" }}>
        {["Equity-free — we never take a stake in your company", "Cross-border by design — built for international founders", "Rolling applications — no fixed intake deadline"].map((t) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ ...inter, color: GOLD, fontSize: "1.1rem", lineHeight: 1 }}>✓</span>
            <span style={{ ...inter, fontSize: "0.85rem", color: NAV_BG, fontWeight: 500, textAlign: "left" }}>{t}</span>
          </div>
        ))}
      </div>
      <Link href="/apply">
        <button style={{
          ...inter,
          background: GOLD, border: "none", cursor: "pointer",
          color: NAV_BG, fontWeight: 700, fontSize: "0.9rem",
          padding: "13px 28px", borderRadius: "5px",
          display: "inline-flex", alignItems: "center", gap: 6,
          marginTop: 8,
        }}>
          Apply to any program <ArrowUpRight size={15} strokeWidth={2.5} />
        </button>
      </Link>
    </div>
  );
}

export default function Programs() {
  const isMobile = useIsMobile();
  return (
    <div style={{ ...inter, background: CREAM, minHeight: "100vh" }}>
      <LaunchifyNav />

      <div style={{ paddingTop: 60 }}>
        <Hero />

        <div style={{ background: CREAM, padding: isMobile ? "40px 1rem" : "72px 2.5rem" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ marginBottom: 36, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
              <div>
                <p style={{ ...inter, fontSize: "0.75rem", fontWeight: 700, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>
                  All Programs
                </p>
                <h2 style={{ ...inter, fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 800, color: "#0d1a0d", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                  Find your pathway.
                </h2>
              </div>
              <Link href="/apply">
                <button style={{
                  ...inter, display: "inline-flex", alignItems: "center", gap: 6,
                  background: "none", border: `1.5px solid ${NAV_BG}`, borderRadius: 4,
                  padding: "10px 18px", cursor: "pointer",
                  color: NAV_BG, fontWeight: 600, fontSize: "0.82rem",
                }}>
                  Not sure? <ChevronRight size={14} /> Talk to us
                </button>
              </Link>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(440px, 1fr))",
              gap: 20,
            }}>
              {programs.map((program, i) => (
                <ProgramCard key={program.id} program={program} index={i} />
              ))}
            </div>
          </div>
        </div>

        <EquityFreeBanner />

        <div style={{ background: CREAM, padding: isMobile ? "40px 1rem" : "56px 2.5rem", textAlign: "center" }}>
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            <h3 style={{ ...inter, fontSize: "1.5rem", fontWeight: 800, color: "#0d1a0d", margin: "0 0 12px", letterSpacing: "-0.02em" }}>
              Still deciding? We're here to help.
            </h3>
            <p style={{ ...inter, fontSize: "0.9rem", color: "#555", lineHeight: 1.65, margin: "0 0 24px" }}>
              Book a free 20-minute call with our team. We'll help you figure out which pathway fits your stage, goals, and background.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/apply">
                <button style={{
                  ...inter, background: NAV_BG, border: "none", cursor: "pointer",
                  color: "#fff", fontWeight: 700, fontSize: "0.85rem",
                  padding: "12px 24px", borderRadius: 4,
                  display: "inline-flex", alignItems: "center", gap: 6,
                }}>
                  Apply Now <ArrowUpRight size={14} />
                </button>
              </Link>
              <Link href="/contact">
                <button style={{
                  ...inter, background: "none", border: `1.5px solid ${NAV_BG}`, cursor: "pointer",
                  color: NAV_BG, fontWeight: 600, fontSize: "0.85rem",
                  padding: "12px 24px", borderRadius: 4,
                }}>
                  Schedule a Call
                </button>
              </Link>
            </div>
          </div>
        </div>

        <footer style={{
          background: NAV_BG, padding: isMobile ? "16px 1rem" : "16px 2.5rem",
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}>
          <span style={{ ...inter, fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>WyNcelerator</span>
          <span style={{ ...inter, fontSize: "0.75rem", color: "rgba(255,255,255,0.3)" }}>© 2026 WyNcelerator. All rights reserved.</span>
          <div style={{ display: "flex", gap: 16 }}>
            {["Privacy", "Terms", "Contact"].map((l) => (
              <Link key={l} href={l === "Contact" ? "/contact" : "#"}>
                <button style={{ ...inter, background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", fontSize: "0.75rem" }}>{l}</button>
              </Link>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}
