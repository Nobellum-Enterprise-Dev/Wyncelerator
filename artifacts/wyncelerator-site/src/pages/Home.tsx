import { useState } from "react";
import { Link } from "wouter";
import type { ElementType } from "react";
import { ArrowUpRight, Plus, Minus, Linkedin, Twitter, Instagram, Globe, Globe2, Users, Zap, Heart, Rocket, Lightbulb, TrendingUp } from "lucide-react";
import { LaunchifyNav } from "@/components/LaunchifyNav";
import { useIsMobile } from "@/hooks/use-mobile";
import nurselPhoto from "@assets/Nursel_Atar_Headshot_1775165927155.jpeg";
import malcolmPhoto from "@assets/Malcolm_crop_1775165927154.jpg";
import sedefPhoto from "@assets/Sedef_A_Headshot_1775165927156.jpeg";
import bilgePhoto from "@assets/Bilge-OTBX_Buzz_1775165927156.jpg";

const NAV_BG = "#1F4E79";
const GOLD = "#C6A75C";
const CREAM = "#F4EFE8";
const EMERALD = "#2E8B57";
const inter = { fontFamily: "'Inter', sans-serif" };

/* ── Shared sub-components ─────────────────────────────────────── */

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  void light;
  return (
    <p style={{ ...inter, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.13em", color: GOLD, textTransform: "uppercase", marginBottom: 12 }}>
      {children}
    </p>
  );
}

function DarkBtn({ children, href }: { children: React.ReactNode; href?: string }) {
  const style: React.CSSProperties = {
    ...inter,
    display: "inline-flex", alignItems: "center", gap: 6,
    background: NAV_BG, color: "#fff",
    border: "none", borderRadius: 6,
    padding: "10px 18px", fontSize: "0.82rem", fontWeight: 600,
    cursor: "pointer", textDecoration: "none",
  };
  if (href) return <Link href={href} style={style}>{children}</Link>;
  return <button style={style}>{children}</button>;
}

function LimeBtn({ children, href }: { children: React.ReactNode; href?: string }) {
  const style: React.CSSProperties = {
    ...inter,
    display: "inline-flex", alignItems: "center", gap: 6,
    background: GOLD, color: NAV_BG,
    border: "none", borderRadius: 6,
    padding: "10px 20px", fontSize: "0.82rem", fontWeight: 700,
    cursor: "pointer", textDecoration: "none",
  };
  if (href) return <Link href={href} style={style}>{children}</Link>;
  return <button style={style}>{children}</button>;
}

function TextLink({ children, href }: { children: React.ReactNode; href?: string }) {
  const style: React.CSSProperties = {
    ...inter, display: "inline-flex", alignItems: "center", gap: 4,
    color: NAV_BG, fontSize: "0.82rem", fontWeight: 600,
    background: "none", border: "none", cursor: "pointer",
    textDecoration: "none",
  };
  if (href) return <Link href={href} style={style}>{children}</Link>;
  return <button style={style}>{children}</button>;
}

/* ── SVG Doodles ────────────────────────────────────────────────── */

function Doodle1({ style }: { style?: React.CSSProperties }) {
  return (
    <svg width="110" height="90" viewBox="0 0 110 90" fill="none" style={style}>
      <path d="M55 20 C75 10 95 30 85 50 C75 70 45 65 35 50 C25 35 35 15 55 20Z" stroke={EMERALD} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M30 72 Q55 60 80 72" stroke={EMERALD} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeDasharray="5 3" />
    </svg>
  );
}

function Doodle2({ style }: { style?: React.CSSProperties }) {
  return (
    <svg width="80" height="50" viewBox="0 0 80 50" fill="none" style={style}>
      <path d="M5 30 Q20 5 40 25 Q60 45 75 20" stroke={EMERALD} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* ── Hero ───────────────────────────────────────────────────────── */

function Hero() {
  const isMobile = useIsMobile();
  return (
    <div>
      <LaunchifyNav />
      {/* Hero image block */}
      <div style={{ position: "relative", height: isMobile ? 460 : 600, overflow: "hidden" }}>
        <img
          src="/home-hero.png"
          alt="WyNcelerator founders"
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center 30%",
            filter: "saturate(0.08) contrast(1.1) brightness(0.6)",
          }}
        />
        {/* Gradient to tie into dark editorial below */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 260,
          background: "linear-gradient(to bottom, transparent, #060f1c)",
          pointerEvents: "none",
        }} />

        {/* SVG doodles — hidden on mobile */}
        {!isMobile && <Doodle1 style={{ position: "absolute", top: 40, right: 80, opacity: 0.9, zIndex: 2 }} />}
        {!isMobile && <Doodle2 style={{ position: "absolute", top: 155, right: 55, opacity: 0.85, zIndex: 2 }} />}

        {/* Badge + Headline — grouped together at bottom-left */}
        <div style={{
          position: "absolute",
          left: isMobile ? 16 : 48,
          bottom: isMobile ? 100 : 160,
          zIndex: 3,
          maxWidth: isMobile ? "calc(100% - 32px)" : 700,
        }}>
          <div style={{ marginBottom: 14 }}>
            <span style={{
              ...inter,
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(10,30,50,0.75)", backdropFilter: "blur(10px)",
              border: `1px solid rgba(198,167,92,0.25)`,
              borderRadius: 999, padding: "7px 14px",
              fontSize: "0.73rem", color: "#fff",
            }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: EMERALD, display: "inline-block", boxShadow: `0 0 0 3px rgba(46,139,87,0.35)`, flexShrink: 0 }} />
              <span style={{ fontWeight: 700 }}>Cohort 2026</span>
              <span style={{ color: "rgba(255,255,255,0.35)" }}>·</span>
              <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 400 }}>Applications now open</span>
              <ArrowUpRight size={12} style={{ color: "rgba(255,255,255,0.5)", flexShrink: 0 }} />
            </span>
          </div>
          <h1 style={{
            ...inter,
            fontSize: isMobile ? "1.8rem" : "clamp(2.4rem, 5vw, 3.4rem)",
            fontWeight: 800, lineHeight: 1.1,
            color: "#fff", margin: 0,
            letterSpacing: "-0.03em",
          }}>
            From Canada to Global Markets —<br />
            Built by <span style={{ color: GOLD, fontStyle: "italic" }}>Women</span>, for <span style={{ color: GOLD, fontStyle: "italic" }}>Women</span>.
          </h1>
          <p style={{
            ...inter,
            fontSize: isMobile ? "0.9rem" : "1.05rem",
            color: "rgba(255,255,255,0.8)",
            marginTop: 20,
            lineHeight: 1.6,
            maxWidth: 600
          }}>
            Wyncelerator is a cross-border accelerator connecting women and youth entrepreneurs to education, mentorship, capital, and global opportunities.
          </p>
          <p style={{ ...inter, fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", marginTop: 16, maxWidth: 540 }}>
            Powered by diaspora networks and in collaboration with Canada Türkiye Business Council, we create real access to global business ecosystems — not just education.
          </p>
        </div>
      </div>

      {/* Card Tray (Restored) */}
      <div style={{
        background: CREAM,
        margin: isMobile ? "0 12px" : "0 32px",
        borderRadius: "16px 16px 0 0",
        position: "relative", zIndex: 4, marginTop: -48,
        border: "1px solid #D9CFC1",
        borderBottom: "none"
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
          gap: 0, padding: "0",
        }}>
          {[
            {
              title: "Programs",
              desc: "6 pathways: Mini Certificate, Accelerator, Mentorship, Capital, Trade Mission & Community.",
              cta: "To the programs",
              href: "/programs",
              primary: true,
            },
            {
              title: "Community",
              desc: "Discover our founders, global mentors, partner investors, and cross-border collaborators.",
              cta: "Discover community",
              href: "/community",
              primary: false,
            },
            {
              title: "Resources",
              desc: "Access workshops, press kit, founder stories, blog posts, and upcoming events.",
              cta: "Explore resources",
              href: "/resources",
              primary: false,
            },
          ].map((card, i) => (
            <div
              key={card.title}
              style={{
                padding: isMobile ? "24px 20px" : "32px 32px",
                borderRight: !isMobile && i < 2 ? "1px solid rgba(0,0,0,0.08)" : undefined,
                borderBottom: isMobile && i < 2 ? "1px solid rgba(0,0,0,0.08)" : undefined,
              }}
            >
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "1.1rem", color: "#0d1a0d", margin: "0 0 10px" }}>{card.title}</h3>
              <p style={{ ...inter, fontSize: "0.85rem", color: "#555", lineHeight: 1.6, margin: "0 0 20px" }}>{card.desc}</p>
              {card.primary
                ? <DarkBtn href={card.href}>{card.cta} <ArrowUpRight size={13} /></DarkBtn>
                : <TextLink href={card.href}>{card.cta} <ArrowUpRight size={13} /></TextLink>
              }
            </div>
          ))}
        </div>
      </div>

      {/* Social Proof Bar */}
      <div style={{ background: "#fff", padding: "20px 2.5rem", borderBottom: "1px solid #D9CFC1" }}>
         <p style={{ ...inter, fontSize: "0.85rem", color: "#888", textAlign: "center", margin: 0 }}>
           Join our pilot cohort of <span style={{ color: GOLD, fontWeight: 700 }}>41 selected participants</span> building global ventures.
         </p>
      </div>
    </div>
  );
}

function WhatIsWyncelerator() {
  const isMobile = useIsMobile();
  return (
    <section style={{ background: CREAM, padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>What is Wyncelerator?</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, maxWidth: 640, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 20px" }}>
          A multi-layered ecosystem designed to support founders at every stage.
        </h2>
        <p style={{ ...inter, fontSize: "1rem", color: "#555", lineHeight: 1.7, marginBottom: 40, maxWidth: 700 }}>
          Wyncelerator is not a single program — it is a platform connecting women and youth entrepreneurs to education, mentorship, capital, and global opportunities.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
          {[
            { title: "Practical Education", desc: "Mini Certificate Programs helping founders build real-world business skills for the Canadian market." },
            { title: "Accelerator Pathways", desc: "Structured support for early-stage startups ready to scale their ventures and operations." },
            { title: "Mentorship & Advisory", desc: "1:1 matching with diaspora leaders and industry experts who understand cross-border challenges." },
          ].map((item) => (
            <div key={item.title} style={{ padding: "24px", background: "#fff", borderRadius: 12, border: "1px solid #D9CFC1" }}>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "1rem", color: NAV_BG, marginBottom: 8 }}>{item.title}</h3>
              <p style={{ ...inter, fontSize: "0.85rem", color: "#666", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, textAlign: "right" }}>
          <TextLink href="/about#what-we-do">Learn more about our approach <ArrowUpRight size={14} /></TextLink>
        </div>
      </div>
    </section>
  );
}

function WhyWyncelerator() {
  const isMobile = useIsMobile();
  const cards: { icon: ElementType; title: string; desc: string }[] = [
    { icon: Globe, title: "Cross-Border Advantage", desc: "We connect founders to real international opportunities — not just local ecosystems." },
    { icon: Users, title: "Diaspora-Powered Network", desc: "We leverage strong diaspora communities to create trust, access, and opportunity." },
    { icon: Zap, title: "Beyond Education", desc: "We don’t stop at training — we support real business outcomes and market entry." },
    { icon: Heart, title: "Community, Not Just Cohorts", desc: "You don’t graduate and leave — you stay part of the ecosystem for long-term growth." },
  ];
  return (
    <section style={{ background: CREAM, padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Why Wyncelerator?</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, maxWidth: 560, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 32px" }}>
          Closing the gap between potential and opportunity.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: 16 }}>
          {cards.map((c) => (
            <div key={c.title} style={{
              background: "#fff", borderRadius: 12, padding: "28px 28px",
              border: "1px solid #D9CFC1",
            }}>
              <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, borderRadius: 10, background: `rgba(198,167,92,0.12)`, marginBottom: 14 }}>
                <c.icon size={22} style={{ color: GOLD }} />
              </div>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "1rem", color: NAV_BG, margin: "0 0 8px" }}>{c.title}</h3>
              <p style={{ ...inter, fontSize: "0.83rem", color: "#555", lineHeight: 1.65, margin: 0 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramPathways() {
  const isMobile = useIsMobile();
  const programs = [
    { title: "Mini Business Certificate", badge: "Education", desc: "9–12 weeks hybrid program for business fundamentals and Canadian market entry." },
    { title: "Accelerator Program", badge: "Core", desc: "3–6 months for investor readiness, strategic advisory, and scaling support." },
    { title: "Trade Missions", badge: "Global", desc: "Connecting founders to international markets including Canada–Türkiye collaboration." },
  ];
  return (
    <section style={{ background: CREAM, padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Our Ecosystem</SectionLabel>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0, maxWidth: 420 }}>
            Choose the pathway that fits your stage.
          </h2>
          <LimeBtn href="/programs">See all programs <ArrowUpRight size={14} /></LimeBtn>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
          {programs.map((p) => (
            <div key={p.title} style={{
              background: "#fff", borderRadius: 12, padding: "24px 24px",
              border: "1px solid rgba(0,0,0,0.07)",
            }}>
              <span style={{
                ...inter, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em",
                textTransform: "uppercase", color: NAV_BG,
                background: `${GOLD}55`, borderRadius: 4, padding: "3px 8px",
                display: "inline-block", marginBottom: 12
              }}>{p.badge}</span>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "0.97rem", color: "#0d1a0d", margin: "0 0 8px" }}>{p.title}</h3>
              <p style={{ ...inter, fontSize: "0.82rem", color: "#555", lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Stats ──────────────────────────────────────────────────────── */

function Stats() {
  const isMobile = useIsMobile();
  const items = [
    { value: "200+", label: "Founders Supported" },
    { value: "6", label: "Program Pathways" },
    { value: "3+", label: "Countries Connected" },
    { value: "0%", label: "Equity Taken" },
  ];
  return (
    <section style={{ background: CREAM, padding: isMobile ? "20px 16px 32px" : "40px 48px 56px" }}>
      <div style={{
        maxWidth: 900, margin: "0 auto",
        background: "#fff", borderRadius: 14,
        border: "1px solid #D9CFC1",
        display: "grid",
        gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
        overflow: "hidden",
      }}>
        {items.map((s, i) => (
          <div key={s.label} style={{
            padding: isMobile ? "20px 16px" : "32px 24px", textAlign: "center",
            borderRight: isMobile
              ? (i % 2 === 0 ? "1px solid #D9CFC1" : undefined)
              : (i < 3 ? "1px solid #D9CFC1" : undefined),
            borderBottom: isMobile && i < 2 ? "1px solid #D9CFC1" : undefined,
          }}>
            <div style={{ ...inter, fontWeight: 800, fontSize: isMobile ? "1.8rem" : "2.2rem", color: GOLD, letterSpacing: "-0.03em", lineHeight: 1 }}>{s.value}</div>
            <div style={{ ...inter, fontSize: "0.75rem", color: "#888", marginTop: 6 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Value Proposition ──────────────────────────────────────────── */

function ValueProposition() {
  const isMobile = useIsMobile();
  const cards: { icon: ElementType; title: string; desc: string }[] = [
    { icon: Globe, title: "Cross-Border by Design", desc: "Think and build internationally from day one. We connect founders to the Canadian market while fostering global collaboration." },
    { icon: Users, title: "Diaspora-Powered Network", desc: "Leverage connections across communities, industries, and geographies. Real relationships unlock real opportunities." },
    { icon: Zap, title: "Real Access, Not Just Education", desc: "Beyond learning, gain direct access to ecosystems, partners, and opportunities that drive measurable business growth." },
    { icon: Heart, title: "Integrated Support Model", desc: "Community + capital + mentorship working together. Holistic founder support that understands both ambition and humanity." },
  ];
  return (
    <section style={{ background: CREAM, padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>What Makes Us Different</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, maxWidth: 560, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 32px" }}>
          Closing the gap between potential and opportunity.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: 16 }}>
          {cards.map((c) => (
            <div key={c.title} style={{
              background: "#fff", borderRadius: 12, padding: "28px 28px",
              border: "1px solid #D9CFC1",
            }}>
              <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, borderRadius: 10, background: `rgba(198,167,92,0.12)`, marginBottom: 14 }}>
                <c.icon size={22} style={{ color: GOLD }} />
              </div>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "1rem", color: NAV_BG, margin: "0 0 8px" }}>{c.title}</h3>
              <p style={{ ...inter, fontSize: "0.83rem", color: "#555", lineHeight: 1.65, margin: 0 }}>{c.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32 }}>
          <DarkBtn href="/about">
            <span style={{ color: GOLD }}>Learn Our Story</span> <ArrowUpRight size={14} style={{ color: GOLD }} />
          </DarkBtn>
        </div>
      </div>
    </section>
  );
}

/* ── Programs ───────────────────────────────────────────────────── */

function Programs() {
  const isMobile = useIsMobile();
  const programs = [
    { badge: "Entry Point", title: "Mini Business Certificate", duration: "9–12 weeks · Hybrid", desc: "Business fundamentals. Canadian market entry. Mentorship. Demo Day. Your first step into the WyNcelerator ecosystem." },
    { badge: "Core Program", title: "Accelerator Program", duration: "3–6 months · Structured", desc: "Investor readiness. Strategic advisory. Scaling support. For founders ready to take their venture to market." },
    { badge: "Global Connect", title: "Trade Missions", duration: "Ongoing", desc: "Inbound founders to Canada. Outbound delegations to Türkiye and beyond. Business development at scale." },
    { badge: "Advisory", title: "Mentorship Network", duration: "Ongoing", desc: "1:1 matching with diaspora leaders and industry experts. Cross-border guidance for real business challenges." },
    { badge: "Funding", title: "Capital Access", duration: "Ongoing", desc: "Demo Days. Investor roundtables. Grant navigation. Multiple pathways to the funding you need." },
    { badge: "Connection", title: "Community Platform", duration: "Ongoing", desc: "Founder network. Events and salons. Women leadership circles. Ongoing engagement and growth." },
  ];
  return (
    <section style={{ background: CREAM, padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Six Integrated Pathways</SectionLabel>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0, maxWidth: 420 }}>
            Programs built for your stage.
          </h2>
          <LimeBtn href="/programs">See all programs <ArrowUpRight size={14} /></LimeBtn>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
          {programs.map((p) => (
            <div key={p.title} style={{
              background: "#fff", borderRadius: 12, padding: "24px 24px",
              border: "1px solid rgba(0,0,0,0.07)",
              display: "flex", flexDirection: "column", gap: 10,
            }}>
              <span style={{
                ...inter, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em",
                textTransform: "uppercase", color: NAV_BG,
                background: `${GOLD}55`, borderRadius: 4, padding: "3px 8px",
                display: "inline-block", alignSelf: "flex-start",
              }}>{p.badge}</span>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "0.97rem", color: "#0d1a0d", margin: 0 }}>{p.title}</h3>
              <div style={{ ...inter, fontSize: "0.72rem", color: "#999" }}>{p.duration}</div>
              <p style={{ ...inter, fontSize: "0.82rem", color: "#555", lineHeight: 1.6, margin: 0, flex: 1 }}>{p.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28, padding: "20px 24px", background: `${GOLD}22`, borderRadius: 10, display: "flex", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", flexWrap: "wrap", gap: 12, flexDirection: isMobile ? "column" : "row" }}>
          <p style={{ ...inter, fontSize: "0.84rem", color: NAV_BG, fontWeight: 600, margin: 0 }}>All WyNcelerator programs are 100% equity-free. We support your venture without claiming ownership.</p>
          <DarkBtn href="/apply">Apply for Cohort 2026 <ArrowUpRight size={13} /></DarkBtn>
        </div>
      </div>
    </section>
  );
}

/* ── Who We Serve ───────────────────────────────────────────────── */

function WhoWeServe() {
  const isMobile = useIsMobile();
  const personas: { icon: ElementType; title: string; desc: string }[] = [
    { icon: Rocket, title: "Women Founders", desc: "Leading ventures with vision and determination. Supported by a community that understands your unique journey." },
    { icon: Lightbulb, title: "Youth Entrepreneurs", desc: "Bringing fresh ideas to market. Building the future with confidence and ambition. Under 35 and unstoppable." },
    { icon: Globe2, title: "Newcomers & Diaspora", desc: "Bridging cultures and markets. Leveraging your international networks to build global ventures." },
    { icon: TrendingUp, title: "Early-Stage Startups", desc: "0–2 years in. Ready to validate, scale, and access capital. We support you through every milestone." },
  ];
  return (
    <section style={{ background: "#fff", padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Who This Is For</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 32px", maxWidth: 480 }}>
          Built for ambitious founders.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)", gap: 12 }}>
          {personas.map((p) => (
            <div key={p.title} style={{
              background: CREAM, borderRadius: 12, padding: isMobile ? "20px 16px" : "26px 22px",
              border: "1px solid #D9CFC1",
            }}>
              <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, background: `rgba(198,167,92,0.12)`, marginBottom: 12 }}>
                <p.icon size={20} style={{ color: GOLD }} />
              </div>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "0.9rem", color: NAV_BG, margin: "0 0 6px" }}>{p.title}</h3>
              <p style={{ ...inter, fontSize: "0.78rem", color: "#555", lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32 }}>
          <LimeBtn href="/apply">Start Your Journey <ArrowUpRight size={14} /></LimeBtn>
        </div>
      </div>
    </section>
  );
}

/* ── Leadership ─────────────────────────────────────────────────── */

function Leadership() {
  const isMobile = useIsMobile();
  const team = [
    { name: "Nursel Atar", title: "Founder & Chair", role: "35 years international law · CTBC WoN Founder", photo: nurselPhoto },
    { name: "Malcolm Wright", title: "Vice Chair", role: "Co-Founder Nobellum · Founder Wrightway Education", photo: malcolmPhoto },
    { name: "Sedef Akinli Kocak, PhD", title: "Director", role: "AI Director, Vector Institute · Canada's Top 25 Women in AI", photo: sedefPhoto },
    { name: "Bilge Isikdogan", title: "Director", role: "Educator · Strategic Consultant · Community Builder", photo: bilgePhoto },
  ];
  return (
    <section style={{ background: CREAM, padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Leadership</SectionLabel>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0, maxWidth: 420 }}>
            The team behind the mission.
          </h2>
          <TextLink href="/about">Meet the full team <ArrowUpRight size={13} /></TextLink>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)", gap: isMobile ? 12 : 20 }}>
          {team.map(({ name, title, role, photo }) => (
            <div key={name} style={{ background: "#fff", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(0,0,0,0.07)" }}>
              <img
                src={photo}
                alt={name}
                style={{
                  width: "100%", height: isMobile ? 140 : 180, objectFit: "cover", objectPosition: "center top",
                  filter: "saturate(0.15) contrast(1.05)",
                  display: "block",
                }}
              />
              <div style={{ padding: isMobile ? "12px 12px" : "16px 18px" }}>
                <div style={{ ...inter, fontWeight: 700, fontSize: isMobile ? "0.82rem" : "0.9rem", color: NAV_BG }}>{name}</div>
                <div style={{ ...inter, fontSize: "0.72rem", color: "#2E8B57", fontWeight: 600, marginTop: 2 }}>{title}</div>
                <div style={{ ...inter, fontSize: "0.68rem", color: "#888", marginTop: 4, lineHeight: 1.5 }}>{role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Partners ───────────────────────────────────────────────────── */

function Partners() {
  const isMobile = useIsMobile();
  const partners = [
    { name: "CTBC Women's Network", abbr: "CTBC WoN", desc: "Canada–Türkiye business collaboration and women's economic participation." },
    { name: "Legisterra", abbr: "LEG", desc: "International business consulting connecting Turkish companies with the Canadian market." },
    { name: "Nobellum", abbr: "NOB", desc: "Strategic partnerships and ecosystem development for innovative ventures." },
    { name: "Vector Institute", abbr: "VEC", desc: "Canada's AI hub. Building workforce capacity in artificial intelligence." },
    { name: "DMZ", abbr: "DMZ", desc: "Canada's largest startup incubator and innovation hub in downtown Toronto." },
    { name: "Turkish Consulate", abbr: "TC", desc: "Supporting diplomatic ties and business relations between Canada and Türkiye." },
  ];
  return (
    <section style={{ background: CREAM, padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Global Network</SectionLabel>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0, maxWidth: 400 }}>
            Partners & collaborators.
          </h2>
          {!isMobile && <p style={{ ...inter, fontSize: "0.82rem", color: "#888", margin: 0, maxWidth: 280 }}>Working with leading organizations across Canada and globally.</p>}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 12 }}>
          {partners.map(({ name, abbr, desc }) => (
            <div key={name} style={{
              background: "#fff", borderRadius: 12, padding: "20px 20px",
              border: "1px solid #D9CFC1",
              display: "flex", gap: 14, alignItems: "flex-start",
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 8, flexShrink: 0,
                background: `rgba(198,167,92,0.1)`, display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ ...inter, fontWeight: 700, fontSize: "0.65rem", color: GOLD, textAlign: "center", lineHeight: 1.2 }}>{abbr}</span>
              </div>
              <div>
                <div style={{ ...inter, fontWeight: 700, fontSize: "0.88rem", color: NAV_BG, marginBottom: 5 }}>{name}</div>
                <p style={{ ...inter, fontSize: "0.78rem", color: "#555", lineHeight: 1.6, margin: 0 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, textAlign: "center" }}>
          <p style={{ ...inter, fontSize: "0.82rem", color: "#888", marginBottom: 14 }}>Interested in partnering with WyNcelerator?</p>
          <LimeBtn href="/contact">Get in Touch <ArrowUpRight size={14} /></LimeBtn>
        </div>
      </div>
    </section>
  );
}

/* ── How It Works ───────────────────────────────────────────────── */

function HowItWorks() {
  const isMobile = useIsMobile();
  const steps = [
    { num: "01", title: "Apply", desc: "Tell us about your vision. We review applications and select founders committed to building sustainable, ambitious ventures." },
    { num: "02", title: "Join the Community", desc: "Connect with mentors, peers, and our ecosystem. Attend workshops, events, and gain exposure to the WyNcelerator network." },
    { num: "03", title: "Build & Scale", desc: "Develop your business with structured support, strategic advisory, and access to capital. We're with you every step." },
    { num: "04", title: "Launch & Grow", desc: "Take your venture to market. Access investors, partnerships, and new markets. Your success is our mission." },
  ];
  return (
    <section style={{ background: CREAM, padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Your Journey</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 32px", maxWidth: 420 }}>
          Your path to growth.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)", gap: 16 }}>
          {steps.map((s, i) => (
            <div key={s.num} style={{ position: "relative" }}>
              {!isMobile && i < 3 && (
                <div style={{
                  position: "absolute", top: 20, left: "calc(100% + 8px)", width: "calc(100% - 16px)",
                  height: 1, background: "rgba(0,0,0,0.12)", zIndex: 0,
                }} />
              )}
              <div style={{
                width: 40, height: 40, borderRadius: "50%",
                background: NAV_BG, display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 14, position: "relative", zIndex: 1,
              }}>
                <span style={{ ...inter, fontWeight: 700, fontSize: "0.75rem", color: GOLD }}>{s.num}</span>
              </div>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "0.92rem", color: NAV_BG, margin: "0 0 8px" }}>{s.title}</h3>
              <p style={{ ...inter, fontSize: "0.78rem", color: "#555", lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 36, display: "flex", gap: 14, flexWrap: "wrap" }}>
          <LimeBtn href="/apply">Apply Now <ArrowUpRight size={14} /></LimeBtn>
          <DarkBtn href="/contact">Schedule a Call <ArrowUpRight size={13} /></DarkBtn>
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ───────────────────────────────────────────────── */

function Testimonials() {
  const isMobile = useIsMobile();
  const testimonials = [
    { quote: "WyNcelerator gave me more than education — it gave me a network. The mentorship from diaspora leaders who understand cross-border challenges was invaluable.", name: "Aisha Khan", role: "Founder, TechStart Solutions" },
    { quote: "As a young female founder from Türkiye, I was unsure about entering the Canadian market. WyNcelerator's trade mission connected me with the right partners and investors.", name: "Zeynep Ürün", role: "CEO, GlobalTech Ventures" },
    { quote: "The integrated support model — community, capital, mentorship — is what sets WyNcelerator apart. They believed in our vision when we doubted ourselves.", name: "Marcus Johnson", role: "Co-Founder, Innovation Labs" },
  ];
  return (
    <section style={{ background: "#fff", padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Community Voices</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 32px", maxWidth: 420 }}>
          Don't take our word for it.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 16 }}>
          {testimonials.map((t) => (
            <div key={t.name} style={{
              background: CREAM, borderRadius: 12, padding: "24px 22px",
              border: "1px solid #D9CFC1",
              display: "flex", flexDirection: "column", gap: 16,
            }}>
              <p style={{ ...inter, fontSize: "0.88rem", color: "#444", lineHeight: 1.7, fontStyle: "italic", margin: 0, flex: 1 }}>
                "{t.quote}"
              </p>
              <div style={{ borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: 14 }}>
                <div style={{ ...inter, fontWeight: 700, fontSize: "0.84rem", color: NAV_BG }}>{t.name}</div>
                <div style={{ ...inter, fontSize: "0.75rem", color: "#888", marginTop: 3 }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, textAlign: "center" }}>
          <p style={{ ...inter, fontSize: "0.82rem", color: "#888", marginBottom: 14 }}>Join 200+ founders building global ventures with WyNcelerator.</p>
          <LimeBtn href="/community">Explore Our Community <ArrowUpRight size={14} /></LimeBtn>
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ────────────────────────────────────────────────────────── */

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(0,0,0,0.08)", padding: "18px 0" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
          background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 0,
        }}
      >
        <span style={{ ...inter, fontWeight: 600, fontSize: "0.9rem", color: NAV_BG }}>{q}</span>
        <span style={{ color: NAV_BG, marginLeft: 16, flexShrink: 0 }}>
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      <div style={{ overflow: "hidden", maxHeight: open ? 400 : 0, opacity: open ? 1 : 0, transition: "max-height 0.28s ease, opacity 0.2s ease" }}>
        <p style={{ ...inter, fontSize: "0.84rem", color: "#555", lineHeight: 1.7, margin: "14px 0 4px", maxWidth: "92%" }}>{a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  const isMobile = useIsMobile();
  const faqs = [
    { q: "Who can apply to WyNcelerator?", a: "We welcome women founders, youth entrepreneurs (under 35), early-stage startups (0–2 years), newcomers, diaspora entrepreneurs, and international founders entering the Canadian market." },
    { q: "What's the cost to participate in programs?", a: "The Mini Business Certificate Program has a program fee (details available upon inquiry). The Accelerator Program, mentorship matching, and community access are offered on flexible terms." },
    { q: "How long does each program take?", a: "The Mini Certificate is 9–12 weeks (hybrid). The Accelerator is 3–6 months. Mentorship, capital access, and community are ongoing." },
    { q: "What if I'm not based in Canada?", a: "Perfect. WyNcelerator is a cross-border platform. Most programs are hybrid or fully virtual, with optional in-person Toronto immersion." },
    { q: "Do you take equity in founder companies?", a: "No. WyNcelerator programs are equity-free. We support your venture without claiming ownership. You build what's yours." },
    { q: "How do I apply?", a: "Fill out the application form on our Apply page. We review on a rolling basis with quarterly cohort launches. You'll hear back within 2–3 weeks." },
    { q: "Can I participate in multiple programs?", a: "Absolutely. Many founders start with the Mini Certificate then transition into the Accelerator, while simultaneously joining the Mentorship Network." },
    { q: "What happens after my program ends?", a: "You remain part of the WyNcelerator community forever. Access to networks, events, capital opportunities, and peer support continues." },
  ];
  return (
    <section id="faq" style={{ background: CREAM, padding: isMobile ? "48px 16px" : "80px 48px" }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        <SectionLabel>FAQ</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 32px" }}>
          Questions? We're here.
        </h2>
        <div style={{ background: "#fff", borderRadius: 14, padding: "0 20px", border: "1px solid rgba(0,0,0,0.07)" }}>
          {faqs.map(({ q, a }) => <FAQItem key={q} q={q} a={a} />)}
        </div>
        <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
          <DarkBtn href="/contact">Contact Us <ArrowUpRight size={13} /></DarkBtn>
          <TextLink href="/contact">Schedule a Call <ArrowUpRight size={13} /></TextLink>
        </div>
      </div>
    </section>
  );
}

/* ── CTA + Footer ───────────────────────────────────────────────── */

function CTAFooter() {
  const isMobile = useIsMobile();
  return (
    <footer style={{ background: NAV_BG }}>
      {/* CTA */}
      <div style={{ padding: isMobile ? "48px 16px" : "80px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        {!isMobile && <Doodle1 style={{ position: "absolute", top: 32, right: 80, opacity: 0.5 }} />}
        {!isMobile && <Doodle2 style={{ position: "absolute", bottom: 48, left: 60, opacity: 0.4 }} />}
        <SectionLabel light>Ready to Build?</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(2rem,4vw,3.2rem)", color: "#fff", lineHeight: 1.1, letterSpacing: "-0.02em", margin: "0 0 20px", position: "relative", zIndex: 1 }}>
          Your next chapter<br />starts here.
        </h2>
        <p style={{ ...inter, fontSize: "0.9rem", color: "rgba(255,255,255,0.55)", maxWidth: 460, margin: "0 auto 32px", lineHeight: 1.7, position: "relative", zIndex: 1 }}>
          Join a community of ambitious women and youth founders building global ventures. Get mentorship, access capital, and scale internationally.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", position: "relative", zIndex: 1 }}>
          <LimeBtn href="/apply">Apply Now <ArrowUpRight size={14} /></LimeBtn>
          <button style={{
            ...inter, background: "rgba(255,255,255,0.1)", color: "#fff",
            border: "1px solid rgba(255,255,255,0.2)", borderRadius: 6,
            padding: "10px 20px", fontSize: "0.82rem", fontWeight: 600, cursor: "pointer",
          }}>
            Schedule a Free Call
          </button>
        </div>
      </div>

      {/* Footer bar */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: isMobile ? "16px" : "20px 48px",
        display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: GOLD, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ ...inter, fontWeight: 800, fontSize: "0.55rem", color: NAV_BG }}>W</span>
          </div>
          <span style={{ ...inter, fontWeight: 700, fontSize: "0.85rem", color: "#fff" }}>WyNcelerator</span>
        </div>
        <span style={{ ...inter, fontSize: "0.72rem", color: "rgba(255,255,255,0.35)" }}>© 2026 WyNcelerator. All rights reserved.</span>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {[Linkedin, Twitter, Instagram].map((Icon, i) => (
            <a key={i} style={{ color: "rgba(255,255,255,0.4)", cursor: "pointer" }}><Icon size={14} /></a>
          ))}
          {["Privacy", "Terms", "Contact"].map((link) => (
            <span key={link} style={{ ...inter, fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", cursor: "pointer" }}>{link}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ── Page ───────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <div style={{ background: CREAM, overflowX: "hidden" }}>
      <Hero />
      <Stats />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTAFooter />
    </div>
  );
}
