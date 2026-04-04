import { ArrowUpRight, Calendar, Download, Mail } from "lucide-react";
import { Link } from "wouter";
import { LaunchifyNav } from "@/components/LaunchifyNav";
import { useIsMobile } from "@/hooks/use-mobile";

const NAV_BG = "#1F4E79";
const GOLD = "#C6A75C";
const CREAM = "#F4EFE8";
const inter = { fontFamily: "'Inter', sans-serif" };

const ARTICLES = [
  {
    category: "Strategy",
    categoryColor: "#2E5FA3",
    title: "From Idea to MVP: A Cross-Border Founder's Playbook",
    excerpt: "How to validate, build, and ship your first product without burning through your runway — from someone who's done it twice.",
    date: "Mar 28, 2026",
    readTime: "8 min read",
  },
  {
    category: "Legal",
    categoryColor: "#A0522D",
    title: "How to Navigate Canadian Business Registration as a Newcomer",
    excerpt: "A plain-language guide to setting up your Canadian entity, opening a business bank account, and staying compliant.",
    date: "Mar 14, 2026",
    readTime: "6 min read",
  },
  {
    category: "Funding",
    categoryColor: "#2A7D5E",
    title: "5 Grant Programs Every Woman Founder Should Know About",
    excerpt: "Non-dilutive funding is out there. We've compiled the top Canadian grant programs with eligibility criteria and application tips.",
    date: "Feb 28, 2026",
    readTime: "5 min read",
  },
  {
    category: "Marketing",
    categoryColor: "#7B5EA7",
    title: "Building Your Brand Across Two Markets",
    excerpt: "How to position your company for Canadian and international audiences without losing your authentic voice in translation.",
    date: "Feb 15, 2026",
    readTime: "7 min read",
  },
  {
    category: "Fundraising",
    categoryColor: "#1F4E79",
    title: "Investor Readiness: What Canadian VCs Actually Want to See",
    excerpt: "We talked to 12 Canadian investors. Here's what your deck, data room, and pitch need to show before you take the first meeting.",
    date: "Feb 1, 2026",
    readTime: "10 min read",
  },
  {
    category: "Culture",
    categoryColor: "#C6A75C",
    title: "The Diaspora Advantage: Turning Your Background into a Business Superpower",
    excerpt: "Your cross-cultural experience isn't a liability — it's a competitive edge most founders don't have. Here's how to leverage it.",
    date: "Jan 18, 2026",
    readTime: "9 min read",
  },
];

const WORKSHOPS = [
  {
    date: "Apr 22",
    title: "Financial Modeling for Non-Finance Founders",
    format: "Virtual · Zoom · 60 min",
    spots: "42 spots remaining",
  },
  {
    date: "May 3",
    title: "Pitch Clinic: Practice Your 5-Minute Pitch",
    format: "Virtual · Zoom · 90 min",
    spots: "18 spots remaining",
  },
  {
    date: "May 10",
    title: "Cross-Border Tax Basics for Startups",
    format: "Virtual · Zoom · 60 min",
    spots: "Open registration",
  },
];

function Hero() {
  const isMobile = useIsMobile();
  return (
    <div style={{ position: "relative", height: isMobile ? 360 : 480, overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(/team/IMG_6619.jpg)",
        backgroundSize: "cover", backgroundPosition: "center 30%",
        filter: "saturate(0.06) brightness(0.62)",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(15,30,60,0.55) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.65) 100%)",
      }} />
      {!isMobile && (
        <svg viewBox="0 0 300 260" fill="none" style={{ position: "absolute", right: "5%", top: 70, width: 270, height: 230, pointerEvents: "none" }}>
          <path d="M225 32 C205 14, 176 48, 234 66 C276 80, 258 28, 225 32" stroke="#C6A75C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <line x1="233" y1="25" x2="248" y2="13" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
          <line x1="233" y1="25" x2="220" y2="14" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
          <path d="M70 175 Q105 152 142 175 Q172 195 208 162" stroke="#C6A75C" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="5 3" />
        </svg>
      )}
      <div style={{ position: "relative", zIndex: 10, paddingTop: isMobile ? 90 : 120, paddingLeft: isMobile ? "1rem" : "2.5rem", paddingRight: isMobile ? "1rem" : "2.5rem", maxWidth: 680 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(10,30,50,0.75)", backdropFilter: "blur(10px)", borderRadius: 999, padding: "6px 14px 6px 10px", marginBottom: 18,
          border: "1px solid rgba(198,167,92,0.2)",
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#2E8B57", flexShrink: 0, boxShadow: "0 0 0 3px rgba(46,139,87,0.25)" }} />
          <span style={{ ...inter, fontWeight: 600, fontSize: "0.78rem", color: "#fff" }}>Founder Library</span>
          <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem" }}>·</span>
          <span style={{ ...inter, fontWeight: 450, fontSize: "0.78rem", color: "rgba(255,255,255,0.75)" }}>Free for all founders</span>
          <ArrowUpRight size={13} style={{ color: "rgba(255,255,255,0.5)" }} />
        </div>
        <h1 style={{
          ...inter, fontWeight: 800,
          fontSize: isMobile ? "1.9rem" : "clamp(2.2rem, 4.5vw, 3.3rem)",
          lineHeight: 1.06, color: "#fff",
          letterSpacing: "-0.035em", margin: 0,
        }}>
          Tools, insights, and<br />
          <span style={{ color: GOLD }}>stories for founders.</span>
        </h1>
        <p style={{ ...inter, fontWeight: 400, fontSize: "0.92rem", color: "rgba(255,255,255,0.7)", marginTop: 14, maxWidth: 480, lineHeight: 1.65 }}>
          Practical guides, founder stories, and workshops built for the realities of cross-border entrepreneurship.
        </p>
      </div>
    </div>
  );
}

function ArticleGrid() {
  const isMobile = useIsMobile();
  return (
    <div style={{ background: CREAM, padding: isMobile ? "48px 1rem" : "72px 2.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Articles & Guides</p>
        <h2 style={{ ...inter, fontSize: "clamp(1.7rem,2.8vw,2.3rem)", fontWeight: 800, color: "#0d1a0d", letterSpacing: "-0.03em", margin: "0 0 32px", lineHeight: 1.1 }}>
          From the WyNcelerator blog.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 20 }}>
          {ARTICLES.map((a) => (
            <div key={a.title} style={{
              background: "#fff", borderRadius: 10, padding: "24px 22px",
              border: "1px solid rgba(0,0,0,0.08)",
              display: "flex", flexDirection: "column", gap: 12,
              boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
              cursor: "pointer",
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{
                  ...inter, fontSize: "0.68rem", fontWeight: 700, color: "#fff",
                  background: a.categoryColor, borderRadius: 999, padding: "3px 10px",
                  letterSpacing: "0.04em",
                }}>
                  {a.category}
                </span>
                <span style={{ ...inter, fontSize: "0.7rem", color: "#bbb" }}>{a.readTime}</span>
              </div>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "0.97rem", color: "#0d1a0d", margin: 0, lineHeight: 1.3, flex: 1 }}>
                {a.title}
              </h3>
              <p style={{ ...inter, fontSize: "0.8rem", color: "#666", margin: 0, lineHeight: 1.6 }}>
                {a.excerpt}
              </p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: 10 }}>
                <span style={{ ...inter, fontSize: "0.7rem", color: "#aaa" }}>{a.date}</span>
                <button style={{
                  ...inter, background: "none", border: "none", cursor: "pointer",
                  color: NAV_BG, fontWeight: 700, fontSize: "0.75rem",
                  display: "inline-flex", alignItems: "center", gap: 4, padding: 0,
                }}>
                  Read more <ArrowUpRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Workshops() {
  const isMobile = useIsMobile();
  return (
    <div style={{ background: "#fff", padding: isMobile ? "48px 1rem" : "72px 2.5rem", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.5fr", gap: isMobile ? 36 : 64, alignItems: "start" }}>
        <div>
          <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Workshops & Webinars</p>
          <h2 style={{ ...inter, fontSize: "clamp(1.7rem,2.5vw,2.1rem)", fontWeight: 800, color: "#0d1a0d", letterSpacing: "-0.03em", margin: "0 0 14px", lineHeight: 1.1 }}>
            Live sessions,<br />practical learning.
          </h2>
          <p style={{ ...inter, fontSize: "0.88rem", color: "#555", lineHeight: 1.7, margin: "0 0 20px" }}>
            Free virtual workshops open to all WyNcelerator founders, applicants, and community members. No commitment required.
          </p>
          <Link href="/apply">
            <button style={{
              ...inter, background: NAV_BG, border: "none", cursor: "pointer",
              color: "#fff", fontWeight: 700, fontSize: "0.82rem",
              padding: "11px 20px", borderRadius: 4,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              Join the community <ArrowUpRight size={13} />
            </button>
          </Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {WORKSHOPS.map((w) => (
            <div key={w.title} style={{
              background: CREAM, borderRadius: 8, padding: "18px 18px",
              border: "1px solid rgba(0,0,0,0.07)",
              display: "flex", alignItems: "center", gap: 16,
            }}>
              <div style={{
                background: NAV_BG, borderRadius: 6, padding: "10px 12px",
                display: "flex", flexDirection: "column", alignItems: "center",
                flexShrink: 0, minWidth: 52, textAlign: "center",
              }}>
                <span style={{ ...inter, fontWeight: 800, fontSize: "0.9rem", color: GOLD, lineHeight: 1 }}>{w.date}</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ ...inter, fontWeight: 700, fontSize: "0.88rem", color: "#0d1a0d" }}>{w.title}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 4 }}>
                  <Calendar size={11} style={{ color: "#999" }} />
                  <span style={{ ...inter, fontSize: "0.72rem", color: "#888" }}>{w.format}</span>
                </div>
                <span style={{ ...inter, fontSize: "0.7rem", color: "#2A7D5E", fontWeight: 600, marginTop: 2, display: "block" }}>{w.spots}</span>
              </div>
              <button style={{
                ...inter, background: "none", border: `1.5px solid ${NAV_BG}`, borderRadius: 4,
                padding: "8px 12px", cursor: "pointer", color: NAV_BG, fontWeight: 600, fontSize: "0.72rem",
                flexShrink: 0, whiteSpace: "nowrap" as const,
              }}>
                Register
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PressMedia() {
  const isMobile = useIsMobile();
  return (
    <div style={{ background: "#fff", padding: isMobile ? "48px 1rem" : "72px 2.5rem", borderTop: "1px solid #D9CFC1" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 36 : 60, alignItems: "center" }}>
        <div>
          <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Press & Media</p>
          <h2 style={{ ...inter, fontSize: "clamp(1.7rem,2.5vw,2.1rem)", fontWeight: 800, color: NAV_BG, letterSpacing: "-0.03em", margin: "0 0 14px", lineHeight: 1.1 }}>
            Covering WyNcelerator?
          </h2>
          <p style={{ ...inter, fontSize: "0.88rem", color: "#555", lineHeight: 1.7, margin: "0 0 24px" }}>
            Our press kit includes logos, brand assets, founder bios, program descriptions, and key statistics. For interview requests or media inquiries, reach out directly.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button style={{
              ...inter, background: GOLD, border: "none", cursor: "pointer",
              color: NAV_BG, fontWeight: 700, fontSize: "0.82rem",
              padding: "11px 20px", borderRadius: 4,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              <Download size={14} /> Download Press Kit
            </button>
            <Link href="/contact">
              <button style={{
                ...inter, background: "none", border: `1.5px solid ${NAV_BG}`, borderRadius: 4,
                padding: "11px 20px", cursor: "pointer", color: NAV_BG, fontWeight: 600, fontSize: "0.82rem",
                display: "inline-flex", alignItems: "center", gap: 6,
              }}>
                <Mail size={14} /> Media Inquiry
              </button>
            </Link>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { label: "Founded", value: "2024" },
            { label: "Founders in network", value: "200+" },
            { label: "Program pathways", value: "6" },
            { label: "Countries connected", value: "3+" },
          ].map(({ label, value }) => (
            <div key={label} style={{
              background: CREAM, borderRadius: 6,
              border: "1px solid #D9CFC1",
              padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ ...inter, fontSize: "0.82rem", color: "#888" }}>{label}</span>
              <span style={{ ...inter, fontWeight: 800, fontSize: "1.2rem", color: GOLD }}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Resources() {
  const isMobile = useIsMobile();
  return (
    <div style={{ ...inter, background: CREAM, minHeight: "100vh" }}>
      <LaunchifyNav />
      <div style={{ paddingTop: 60 }}>
        <Hero />
        <ArticleGrid />
        <Workshops />
        <PressMedia />
        <footer style={{
          background: "#0d1a0d", padding: isMobile ? "16px 1rem" : "16px 2.5rem",
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
          borderTop: "1px solid rgba(255,255,255,0.06)",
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
