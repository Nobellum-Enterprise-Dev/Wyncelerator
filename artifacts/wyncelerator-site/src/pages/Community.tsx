import { ArrowUpRight, Calendar, Users } from "lucide-react";
import { Link } from "wouter";
import { LaunchifyNav } from "@/components/LaunchifyNav";
import { useIsMobile } from "@/hooks/use-mobile";

const NAV_BG = "#1F4E79";
const GOLD = "#C6A75C";
const CREAM = "#F4EFE8";
const inter = { fontFamily: "'Inter', sans-serif" };

const TESTIMONIALS = [
  {
    photo: "/testimonial-ayasha.png",
    initials: "AP",
    color: "#2E5FA3",
    name: "Ayasha Patel",
    venture: "Founder, EcoVera",
    location: "Toronto, ON",
    quote:
      "WyNcelerator didn't just give me a mentor. It gave me a whole ecosystem — founders who understood my cross-border challenges, investors who actually showed up, and a community that pushed me forward when I wasn't sure I could.",
  },
  {
    photo: "/testimonial-fatima.png",
    initials: "FA",
    color: "#7B5EA7",
    name: "Fatima Al-Rashid",
    venture: "Co-founder, Mosaic Health",
    location: "İstanbul → Toronto",
    quote:
      "The trade mission to Toronto completely changed the trajectory of our company. In five days I had more qualified meetings than I had arranged in twelve months of outreach on my own. That's the WyN network working.",
  },
  {
    photo: "/testimonial-priya.png",
    initials: "PS",
    color: "#2A7D5E",
    name: "Priya Sharma",
    venture: "CEO, GreenLeaf Organics",
    location: "Mississauga, ON",
    quote:
      "The community calls alone were worth more than any accelerator I'd been through. Founders who get it, mentors who've done it, and a team that genuinely wants to see you win. This isn't a program — it's a family.",
  },
];

const MENTORS = [
  { initials: "AO", color: "#2E5FA3", name: "Dr. Amara Osei", domain: "Legal & Compliance", org: "Partner, Fraser LLP" },
  { initials: "MC", color: "#1F4E79", name: "Marcus Chen", domain: "Venture Capital", org: "Principal, Relay Ventures" },
  { initials: "EY", color: "#7B5EA7", name: "Elif Yıldız", domain: "International Expansion", org: "CEO, TradeLink Advisory" },
  { initials: "SM", color: "#A0522D", name: "Sandra Morrison", domain: "Marketing & Brand", org: "Founder, True North Creative" },
  { initials: "KM", color: "#2A7D5E", name: "Kofi Mensah", domain: "Operations & Scale", org: "COO, BuildRight Inc." },
  { initials: "LN", color: "#C6A75C", name: "Leila Nazari", domain: "Technology & Product", org: "CTO, Kestrel Technologies" },
];

const EVENTS = [
  {
    date: "Apr 18",
    year: "2026",
    title: "Founder Salon — Toronto Spring Edition",
    format: "In-person · The DMZ, Toronto",
    desc: "An evening for WyNcelerator founders and alumni to connect, share, and build. Keynote + open networking.",
    cta: "Reserve Spot",
  },
  {
    date: "Apr 25",
    year: "2026",
    title: "Global Expansion Masterclass",
    format: "Virtual · Zoom",
    desc: "Deep-dive webinar on entering the Canadian market from abroad. Trade compliance, banking, and entity setup.",
    cta: "Register Free",
  },
  {
    date: "May 15",
    year: "2026",
    title: "WyN Demo Day 2026",
    format: "Hybrid · Toronto + Live Stream",
    desc: "The flagship pitch event of the Cohort 2026. Founders pitch to a room of investors, partners, and supporters.",
    cta: "Join as Supporter",
  },
];

function Hero() {
  const isMobile = useIsMobile();
  return (
    <div style={{ position: "relative", height: isMobile ? 380 : 500, overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(/team/IMG_6620.jpg)",
        backgroundSize: "cover", backgroundPosition: "center 30%",
        filter: "saturate(0.06) brightness(0.62)",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(15,30,60,0.55) 0%, rgba(0,0,0,0.18) 50%, rgba(0,0,0,0.65) 100%)",
      }} />
      {!isMobile && (
        <svg viewBox="0 0 300 260" fill="none" style={{ position: "absolute", right: "5%", top: 70, width: 280, height: 240, pointerEvents: "none" }}>
          <path d="M230 28 C210 12, 182 44, 238 64 C278 78, 262 26, 230 28" stroke="#C6A75C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <line x1="238" y1="21" x2="252" y2="10" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
          <line x1="238" y1="21" x2="226" y2="10" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
          <path d="M60 185 Q95 162 132 184 Q165 204 200 170" stroke="#C6A75C" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="5 3" />
        </svg>
      )}
      <div style={{ position: "relative", zIndex: 10, paddingTop: isMobile ? 90 : 120, paddingLeft: isMobile ? "1rem" : "2.5rem", paddingRight: isMobile ? "1rem" : "2.5rem", maxWidth: 680 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: NAV_BG, borderRadius: 999, padding: "6px 14px 6px 10px", marginBottom: 18,
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#2E8B57", flexShrink: 0, boxShadow: "0 0 0 3px rgba(46,139,87,0.25)" }} />
          <span style={{ ...inter, fontWeight: 600, fontSize: "0.78rem", color: "#fff" }}>200+ Founders</span>
          <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem" }}>·</span>
          <span style={{ ...inter, fontWeight: 450, fontSize: "0.78rem", color: "rgba(255,255,255,0.75)" }}>3 countries & growing</span>
          <ArrowUpRight size={13} style={{ color: "rgba(255,255,255,0.5)" }} />
        </div>
        <h1 style={{
          ...inter, fontWeight: 800,
          fontSize: isMobile ? "2rem" : "clamp(2.4rem, 5vw, 3.5rem)",
          lineHeight: 1.06, color: "#fff",
          letterSpacing: "-0.035em", margin: 0,
        }}>
          A network built<br />
          <span style={{ color: GOLD }}>for builders.</span>
        </h1>
        <p style={{ ...inter, fontWeight: 400, fontSize: "0.92rem", color: "rgba(255,255,255,0.7)", marginTop: 14, maxWidth: 480, lineHeight: 1.65 }}>
          Founders who've been there. Mentors who've done it. A community that holds you accountable and celebrates your wins.
        </p>
      </div>
    </div>
  );
}

function PhotoGallery() {
  const isMobile = useIsMobile();
  const photos = [
    { src: "/team/IMG_6620.jpg", alt: "Large WyNcelerator cohort group event" },
    { src: "/team/IMG_6621.jpg", alt: "Cohort workshop and classroom session" },
    { src: "/team/IMG_6622.jpg", alt: "Celebratory group with hands raised" },
    { src: "/team/IMG_6623.jpg", alt: "WyNcelerator community event" },
    { src: "/team/IMG_6619.jpg", alt: "Event with agenda presentation on screen" },
    { src: "/team/IMG_6615.jpg", alt: "Women's group with certificate celebration" },
  ];
  return (
    <div style={{ background: "#0d1a0d", padding: isMobile ? "48px 1rem" : "72px 2.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Community in Action</p>
        <h2 style={{ ...inter, fontSize: "clamp(1.7rem,2.8vw,2.3rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", margin: "0 0 32px", lineHeight: 1.1 }}>
          Real founders. Real moments.
        </h2>
        <style>{`
          .wyn-gallery-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
          @media (min-width: 640px) { .wyn-gallery-grid { grid-template-columns: repeat(2, 1fr); } }
          @media (min-width: 900px) { .wyn-gallery-grid { grid-template-columns: repeat(3, 1fr); } }
        `}</style>
        <div className="wyn-gallery-grid">
          {photos.map((photo, i) => (
            <div key={i} style={{
              borderRadius: 10, overflow: "hidden",
              aspectRatio: "4/3",
              position: "relative",
            }}>
              <img
                src={photo.src}
                alt={photo.alt}
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover",
                  display: "block",
                  filter: "saturate(0.12) contrast(1.05) brightness(0.85)",
                  transition: "filter 0.3s, transform 0.3s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLImageElement).style.filter = "saturate(0.5) contrast(1.05) brightness(0.9)";
                  (e.currentTarget as HTMLImageElement).style.transform = "scale(1.03)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLImageElement).style.filter = "saturate(0.12) contrast(1.05) brightness(0.85)";
                  (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  const isMobile = useIsMobile();
  return (
    <div style={{ background: CREAM, padding: isMobile ? "48px 1rem" : "72px 2.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Founder Voices</p>
        <h2 style={{ ...inter, fontSize: "clamp(1.7rem,2.8vw,2.3rem)", fontWeight: 800, color: "#0d1a0d", letterSpacing: "-0.03em", margin: "0 0 32px", lineHeight: 1.1 }}>
          Hear it from the community.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 20 }}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} style={{
              background: "#fff", borderRadius: 10, padding: "28px 24px",
              border: "1px solid rgba(0,0,0,0.08)", display: "flex", flexDirection: "column", gap: 18,
              boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            }}>
              <p style={{ ...inter, fontSize: "0.95rem", color: "#222", lineHeight: 1.65, fontStyle: "italic", margin: 0, flex: 1 }}>
                "{t.quote}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: 14 }}>
                <img
                  src={t.photo}
                  alt={t.name}
                  style={{
                    width: 42, height: 42, borderRadius: "50%",
                    objectFit: "cover", flexShrink: 0,
                    filter: "saturate(0.15) contrast(1.05)",
                  }}
                />
                <div>
                  <div style={{ ...inter, fontWeight: 700, fontSize: "0.85rem", color: "#0d1a0d" }}>{t.name}</div>
                  <div style={{ ...inter, fontSize: "0.75rem", color: "#666" }}>{t.venture}</div>
                  <div style={{ ...inter, fontSize: "0.72rem", color: "#aaa", marginTop: 1 }}>{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MentorNetwork() {
  const isMobile = useIsMobile();
  return (
    <div style={{ background: "#fff", padding: isMobile ? "48px 1rem" : "72px 2.5rem", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <div>
            <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Mentor Network</p>
            <h2 style={{ ...inter, fontSize: "clamp(1.7rem,2.8vw,2.3rem)", fontWeight: 800, color: "#0d1a0d", letterSpacing: "-0.03em", margin: 0, lineHeight: 1.1 }}>
              Guided by those<br />who've been there.
            </h2>
          </div>
          <Link href="/apply">
            <button style={{
              ...inter, background: "none", border: `1.5px solid ${NAV_BG}`, borderRadius: 4,
              padding: "10px 18px", cursor: "pointer", color: NAV_BG, fontWeight: 600, fontSize: "0.82rem",
              display: "inline-flex", alignItems: "center", gap: 5,
            }}>
              Get matched <ArrowUpRight size={13} />
            </button>
          </Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
          {MENTORS.map((m) => (
            <div key={m.name} style={{
              background: CREAM, borderRadius: 8, padding: "20px 18px",
              border: "1px solid rgba(0,0,0,0.07)",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: "50%",
                background: m.color, display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <span style={{ ...inter, fontWeight: 700, fontSize: "0.85rem", color: "#fff" }}>{m.initials}</span>
              </div>
              <div>
                <div style={{ ...inter, fontWeight: 700, fontSize: "0.88rem", color: "#0d1a0d" }}>{m.name}</div>
                <div style={{ ...inter, fontSize: "0.73rem", fontWeight: 600, color: "#555", marginTop: 2 }}>{m.domain}</div>
                <div style={{ ...inter, fontSize: "0.7rem", color: "#999", marginTop: 2 }}>{m.org}</div>
              </div>
            </div>
          ))}
        </div>
        <p style={{ ...inter, fontSize: "0.78rem", color: "#aaa", marginTop: 18, textAlign: "center" }}>
          30+ mentors across legal, finance, technology, marketing, and international trade.
        </p>
      </div>
    </div>
  );
}

function Events() {
  const isMobile = useIsMobile();
  return (
    <div style={{ background: NAV_BG, padding: isMobile ? "48px 1rem" : "72px 2.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Upcoming Events</p>
        <h2 style={{ ...inter, fontSize: "clamp(1.7rem,2.8vw,2.3rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", margin: "0 0 32px", lineHeight: 1.1 }}>
          Mark your calendar.
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {EVENTS.map((ev) => (
            <div key={ev.title} style={{
              background: "rgba(255,255,255,0.06)", borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.1)",
              padding: isMobile ? "18px 16px" : "24px 28px",
              display: "flex", alignItems: isMobile ? "flex-start" : "center", gap: isMobile ? 16 : 28, flexWrap: isMobile ? "nowrap" : "wrap",
              flexDirection: isMobile ? "column" : "row",
            }}>
              <div style={{
                background: GOLD, borderRadius: 6, padding: "10px 14px",
                display: "flex", flexDirection: "row", alignItems: "center", gap: 6,
                flexShrink: 0,
              }}>
                <span style={{ ...inter, fontWeight: 800, fontSize: "1rem", color: NAV_BG, lineHeight: 1 }}>{ev.date}</span>
                <span style={{ ...inter, fontWeight: 600, fontSize: "0.65rem", color: NAV_BG }}>{ev.year}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ ...inter, fontWeight: 700, fontSize: "1rem", color: "#fff", marginBottom: 4 }}>{ev.title}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 6 }}>
                  <Calendar size={12} style={{ color: "rgba(255,255,255,0.4)" }} />
                  <span style={{ ...inter, fontSize: "0.75rem", color: "rgba(255,255,255,0.55)" }}>{ev.format}</span>
                </div>
                <p style={{ ...inter, fontSize: "0.82rem", color: "rgba(255,255,255,0.62)", margin: 0, lineHeight: 1.5 }}>{ev.desc}</p>
              </div>
              <button style={{
                ...inter, background: "none", border: "1.5px solid rgba(255,255,255,0.25)", borderRadius: 4,
                padding: "9px 16px", cursor: "pointer", color: "rgba(255,255,255,0.85)", fontWeight: 600, fontSize: "0.78rem",
                flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 5,
                alignSelf: isMobile ? "flex-start" : "center",
              }}>
                {ev.cta} <ArrowUpRight size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function JoinCTA() {
  const isMobile = useIsMobile();
  return (
    <div style={{ background: CREAM, padding: isMobile ? "48px 1rem" : "80px 2.5rem", textAlign: "center" }}>
      <div style={{ maxWidth: 580, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 20, gap: -8 }}>
          {["#2E5FA3", "#7B5EA7", "#2A7D5E", "#A0522D"].map((c, i) => (
            <div key={c} style={{
              width: 40, height: 40, borderRadius: "50%", background: c,
              border: "2px solid #F4EFE8", marginLeft: i > 0 ? -10 : 0,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Users size={14} style={{ color: "rgba(255,255,255,0.85)" }} />
            </div>
          ))}
        </div>
        <h2 style={{ ...inter, fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 800, color: "#0d1a0d", letterSpacing: "-0.03em", margin: "0 0 14px" }}>
          Ready to find<br />your people?
        </h2>
        <p style={{ ...inter, fontSize: "0.9rem", color: "#555", lineHeight: 1.65, margin: "0 0 24px" }}>
          Join a community of women and youth founders building cross-border ventures. You don't need a finished product. You just need the drive.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/apply">
            <button style={{
              ...inter, background: NAV_BG, border: "none", cursor: "pointer",
              color: "#fff", fontWeight: 700, fontSize: "0.88rem",
              padding: "13px 26px", borderRadius: 4,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              Apply to join <ArrowUpRight size={14} strokeWidth={2.5} />
            </button>
          </Link>
          <Link href="/programs">
            <button style={{
              ...inter, background: "none", border: `1.5px solid ${NAV_BG}`, borderRadius: 4,
              padding: "13px 26px", cursor: "pointer", color: NAV_BG, fontWeight: 600, fontSize: "0.88rem",
            }}>
              Explore programs
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Community() {
  const isMobile = useIsMobile();
  return (
    <div style={{ ...inter, background: "#0d1a0d", minHeight: "100vh" }}>
      <LaunchifyNav />
      <div style={{ paddingTop: 60 }}>
        <Hero />
        <PhotoGallery />
        <Testimonials />
        <MentorNetwork />
        <Events />
        <JoinCTA />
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
