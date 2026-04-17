import type { ElementType } from "react";
import {
  Globe, Globe2, Wifi, ArrowUpRight, Target, Eye, Heart, Users, Zap, Shield,
  Award, TrendingUp, Linkedin, ArrowRight,
} from "lucide-react";
import { Link } from "wouter";
import { HlsVideo } from "@/components/HlsVideo";
import { LaunchifyNav } from "@/components/LaunchifyNav";
import nurselPhoto from "@assets/Nursel_Atar_Headshot_1775165927155.jpeg";
import malcolmPhoto from "@assets/Malcolm_crop_1775165927154.jpg";
import sedefPhoto from "@assets/Sedef_A_Headshot_1775165927156.jpeg";
import bilgePhoto from "@assets/Bilge-OTBX_Buzz_1775165927156.jpg";

const NAV_BG = "#1F4E79";
const GOLD = "#C6A75C";
const CREAM = "#F4EFE8";
const SAND = "#D9CFC1";
const inter = { fontFamily: "'Inter', sans-serif" };

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      ...inter, fontSize: "0.72rem", fontWeight: 700, color: GOLD,
      letterSpacing: "0.13em", textTransform: "uppercase" as const,
      marginBottom: 10, margin: "0 0 10px",
    }}>{children}</p>
  );
}

function Hero() {
  return (
    <div style={{ position: "relative", height: 520, overflow: "hidden" }}>
      <img
        src="/team/IMG_4011.jpg"
        alt="WyNcelerator team at BDC atrium"
        style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", objectPosition: "center 25%",
          filter: "saturate(0.07) brightness(0.62)",
        }}
      />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(15,30,60,0.55) 0%, rgba(6,15,28,0.7) 100%)",
      }} />
      {/* SVG doodle */}
      <svg viewBox="0 0 300 260" fill="none" style={{ position: "absolute", right: "5%", top: 70, width: 270, height: 230, pointerEvents: "none" }}>
        <path d="M225 32 C205 14, 176 48, 234 66 C276 80, 258 28, 225 32" stroke="#C6A75C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <line x1="233" y1="25" x2="248" y2="13" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
        <line x1="233" y1="25" x2="220" y2="14" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
        <path d="M70 175 Q105 152 142 175 Q172 195 208 162" stroke="#C6A75C" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="5 3" />
      </svg>
      <div style={{ position: "relative", zIndex: 10, paddingTop: 130, paddingLeft: "2.5rem", paddingRight: "2.5rem", maxWidth: 700 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(10,30,50,0.75)", backdropFilter: "blur(10px)",
          borderRadius: 999, padding: "6px 14px 6px 10px", marginBottom: 20,
          border: "1px solid rgba(198,167,92,0.2)",
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#2E8B57", flexShrink: 0, boxShadow: "0 0 0 3px rgba(46,139,87,0.25)" }} />
          <span style={{ ...inter, fontWeight: 600, fontSize: "0.78rem", color: "#fff" }}>Our Story</span>
          <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem" }}>·</span>
          <span style={{ ...inter, fontWeight: 450, fontSize: "0.78rem", color: "rgba(255,255,255,0.75)" }}>Mission, values & leadership</span>
          <ArrowUpRight size={13} style={{ color: "rgba(255,255,255,0.5)" }} />
        </div>
        <h1 style={{
          ...inter, fontWeight: 800,
          fontSize: "clamp(2.4rem, 5vw, 3.5rem)",
          lineHeight: 1.07, color: "#fff",
          letterSpacing: "-0.035em", margin: 0,
        }}>
          More than an accelerator.<br />
          <span style={{ color: GOLD, fontStyle: "italic" }}>A movement.</span>
        </h1>
        <p style={{ ...inter, fontWeight: 400, fontSize: "0.92rem", color: "rgba(255,255,255,0.7)", marginTop: 14, maxWidth: 500, lineHeight: 1.65 }}>
          WyNcelerator exists to close the gap between ambition and opportunity — for women founders, youth entrepreneurs, newcomers, and diaspora builders. We don't just educate. We open doors.
        </p>
      </div>
    </div>
  );
}

function MissionVision() {
  return (
    <section id="mission" style={{ background: CREAM, padding: "72px 2.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>What We Stand For</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: NAV_BG, lineHeight: 1.12, letterSpacing: "-0.02em", margin: "0 0 40px", maxWidth: 560 }}>
          Purpose-driven from day one.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {[
            {
              icon: Target,
              label: "Our Mission",
              title: "Empower. Connect. Launch.",
              desc: "WyNcelerator empowers women and youth entrepreneurs — including newcomers and diaspora — to build sustainable, internationally competitive ventures through education, mentorship, capital access, and cross-border network development. We are Canada's cross-border accelerator for the ambitious.",
            },
            {
              icon: Eye,
              label: "Our Vision",
              title: "A world without borders for founders.",
              desc: "A world where geography, gender, background, and access to capital are no longer barriers to building world-class ventures. Where every ambitious founder — regardless of where they start — has a pathway to global markets, meaningful partnerships, and sustainable growth.",
            },
          ].map((item) => (
            <div key={item.label} style={{
              background: "#fff", borderRadius: 14, padding: "32px 28px",
              border: `1px solid ${SAND}`,
            }}>
              <div style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 44, height: 44, borderRadius: 10, background: "rgba(198,167,92,0.12)", marginBottom: 16,
              }}>
                <item.icon size={22} style={{ color: GOLD }} />
              </div>
              <div style={{ ...inter, fontSize: "0.7rem", fontWeight: 700, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 10 }}>{item.label}</div>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "1.15rem", color: NAV_BG, margin: "0 0 12px", lineHeight: 1.25 }}>{item.title}</h3>
              <p style={{ ...inter, fontSize: "0.85rem", color: "#555", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatWeDo() {
  return (
    <section id="what-we-do" style={{ background: "#fff", padding: "72px 2.5rem", borderTop: `1px solid ${SAND}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>What is Wyncelerator?</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: NAV_BG, lineHeight: 1.12, letterSpacing: "-0.02em", margin: "0 0 24px", maxWidth: 640 }}>
          A multi-layered ecosystem designed to support founders at every stage.
        </h2>
        <p style={{ ...inter, fontSize: "1rem", color: "#555", lineHeight: 1.7, marginBottom: 40, maxWidth: 700 }}>
          Wyncelerator is not a single program — it is a dedicated platform connecting women and youth entrepreneurs to education, mentorship, capital, and global opportunities.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {[
            { title: "Practical Education", desc: "Mini Certificate Programs designed to build real-world business skills for the Canadian market." },
            { title: "Accelerator Pathways", desc: "Incubation and structured support for early-stage startups ready to scale their ventures." },
            { title: "Mentorship & Advisory", desc: "1:1 matching with diaspora leaders and industry experts who understand cross-border challenges." },
            { title: "Access to Capital", desc: "Direct connections to investors, Demo Days, and grant navigation to fuel business growth." },
            { title: "Trade Missions", desc: "Cross-border business opportunities connecting founders to international markets and partners." },
            { title: "Founder Community", desc: "A long-term, growing network of peers and supporters that doesn't end after graduation." },
          ].map((item) => (
            <div key={item.title} style={{ padding: "24px", background: CREAM, borderRadius: 12, border: `1px solid ${SAND}` }}>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "1rem", color: NAV_BG, marginBottom: 8 }}>{item.title}</h3>
              <p style={{ ...inter, fontSize: "0.85rem", color: "#666", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, padding: "24px", background: "rgba(31,78,121,0.03)", borderRadius: 12, border: `1px dashed ${NAV_BG}` }}>
          <p style={{ ...inter, fontSize: "0.95rem", color: NAV_BG, fontWeight: 600, margin: 0, textAlign: "center" }}>
            👉 Unlike traditional accelerators, we focus on access, continuity, and global connection.
          </p>
        </div>
      </div>
    </section>
  );
}

function WhatYouGain() {
  return (
    <section id="what-you-gain" style={{ background: CREAM, padding: "72px 2.5rem", borderTop: `1px solid ${SAND}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>What You Gain</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: NAV_BG, lineHeight: 1.12, letterSpacing: "-0.02em", margin: "0 0 32px" }}>
          The Wyncelerator Advantage.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {[
            { icon: Users, title: "Expert Mentorship", desc: "Access to mentors and industry experts who provide high-level strategic guidance." },
            { icon: Rocket, title: "Business Knowledge", desc: "Master the fundamentals: finance, strategy, marketing, and legal frameworks." },
            { icon: Handshake, title: "Powerful Networking", desc: "Build meaningful relationships with founders, professionals, and global leaders." },
            { icon: Globe, title: "Market Exposure", desc: "Direct pathways to both Canadian and international market opportunities." },
            { icon: Target, title: "Funding Ready", desc: "Clear pathways to capital access, grant navigation, and investment readiness." },
            { icon: Heart, title: "Long-term Support", desc: "Stay connected through an ecosystem that supports you beyond the program cycle." },
          ].map((item) => (
            <div key={item.title} style={{ display: "flex", gap: 16 }}>
              <div style={{ color: GOLD, flexShrink: 0 }}><item.icon size={24} /></div>
              <div>
                <h3 style={{ ...inter, fontWeight: 700, fontSize: "0.95rem", color: NAV_BG, marginBottom: 4 }}>{item.title}</h3>
                <p style={{ ...inter, fontSize: "0.82rem", color: "#666", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyWyncelerator() {
  const cards = [
    { icon: Globe, title: "Cross-Border Advantage", desc: "We connect founders to real international opportunities — not just local ecosystems." },
    { icon: Users, title: "Diaspora-Powered Network", desc: "We leverage strong diaspora communities to create trust, access, and opportunity." },
    { icon: Zap, title: "Beyond Education", desc: "We don’t stop at training — we support real business outcomes and market entry." },
    { icon: Heart, title: "Community, Not Just Cohorts", desc: "You don’t graduate and leave — you stay part of the ecosystem for long-term growth." },
  ];
  return (
    <section style={{ background: "#fff", padding: "80px 2.5rem", borderTop: `1px solid ${SAND}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Why Wyncelerator?</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.8rem)", color: NAV_BG, maxWidth: 560, lineHeight: 1.15, letterSpacing: "-0.02em", margin: "0 0 32px" }}>
          Closing the gap between potential and opportunity.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {cards.map((c) => (
            <div key={c.title} style={{
              background: CREAM, borderRadius: 12, padding: "28px 28px",
              border: `1px solid ${SAND}`,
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

function OurStory() {
  const timeline = [
    { year: "2018", title: "The Spark", desc: "Nursel Atar founds the Canada-Turkey Business Council Women's Network (CTBC WoN), connecting women entrepreneurs across two countries and cultures." },
    { year: "2020", title: "Cross-Border Begins", desc: "First cohort of cross-border founder exchanges between Canada and Türkiye. The model works — founders gain networks and markets they couldn't access alone." },
    { year: "2022", title: "WyNcelerator is Born", desc: "The accelerator is formally launched. The team grows to include Malcolm Wright, Dr. Sedef Akinli Kocak, and Bilge Isikdogan — bringing AI, education, and business strategy to the mission." },
    { year: "2023", title: "Ecosystem Expands", desc: "Partnerships with Vector Institute, DMZ, and the Turkish Consulate formalized. Trade missions to Türkiye launch. Capital access programs begin." },
    { year: "2024", title: "200+ Founders", desc: "The community surpasses 200 supported founders across six programs. $2M+ in capital facilitated. WyNcelerator becomes recognized as a leading cross-border accelerator." },
    { year: "2025+", title: "Going Global", desc: "New markets, new programs, new cohorts. The next phase: scaling the model to more countries, more capital, and more doors opened for underrepresented founders worldwide." },
  ];
  return (
    <section style={{ background: "#fff", padding: "72px 2.5rem", borderTop: `1px solid ${SAND}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel>Our Story</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: NAV_BG, lineHeight: 1.12, letterSpacing: "-0.02em", margin: "0 0 14px", maxWidth: 520 }}>
          Built from conviction, not convention.
        </h2>
        <p style={{ ...inter, fontSize: "0.88rem", color: "#888", lineHeight: 1.65, margin: "0 0 44px", maxWidth: 520 }}>
          WyNcelerator didn't begin as a business plan. It began as a belief that the right connection, at the right moment, changes everything.
        </p>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{
            position: "absolute", left: 27, top: 8, bottom: 8, width: 1,
            background: SAND,
          }} />
          {timeline.map(({ year, title, desc }) => (
            <div key={year} style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
              <div style={{
                flexShrink: 0, minWidth: 56, background: GOLD,
                borderRadius: 999, padding: "5px 10px", textAlign: "center",
                zIndex: 1,
              }}>
                <span style={{ ...inter, fontWeight: 700, fontSize: "0.7rem", color: NAV_BG }}>{year}</span>
              </div>
              <div style={{
                background: CREAM, borderRadius: 12, padding: "18px 22px", flex: 1,
                border: `1px solid ${SAND}`,
              }}>
                <h4 style={{ ...inter, fontWeight: 700, fontSize: "0.95rem", color: NAV_BG, margin: "0 0 6px" }}>{title}</h4>
                <p style={{ ...inter, fontSize: "0.83rem", color: "#555", lineHeight: 1.65, margin: 0 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Values() {
  const values = [
    { icon: Users, title: "Community First", desc: "Every program, every resource, every partnership exists to strengthen our founder community. Connection is the foundation of everything we build." },
    { icon: Globe, title: "Cross-Border by Design", desc: "We don't just think locally. We build bridges between markets, cultures, and communities from day one." },
    { icon: Heart, title: "Inclusive by Default", desc: "WyNcelerator was built for those the mainstream ecosystem overlooks. Women, youth, newcomers — your background is a feature, not a barrier." },
    { icon: Zap, title: "Real Access, Not Just Advice", desc: "We open doors. Introductions to investors. Introductions to partners. Real opportunities, not just workshops and certificates." },
    { icon: Shield, title: "Equity-Free Support", desc: "We believe founders should build what's theirs. Our support model is designed to help you grow without giving up ownership." },
    { icon: Award, title: "Accountability & Excellence", desc: "We hold ourselves to the same standard we set for founders. We deliver on commitments. We celebrate milestones. We learn and iterate." },
  ];
  return (
    <section style={{ background: CREAM, padding: "72px 2.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 40, textAlign: "center" }}>
          <SectionLabel>What We Stand For</SectionLabel>
          <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: NAV_BG, lineHeight: 1.12, letterSpacing: "-0.02em", margin: "0 0 14px" }}>
            Values that guide every decision.
          </h2>
          <p style={{ ...inter, fontSize: "0.88rem", color: "#888", lineHeight: 1.65, margin: "0 auto", maxWidth: 500 }}>
            These aren't aspirational words on a wall. They're the principles we use to decide who we support, how we work, and what success looks like.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} style={{
              background: "#fff", borderRadius: 12, padding: "26px 24px",
              border: `1px solid ${SAND}`,
            }}>
              <div style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 40, height: 40, borderRadius: 10, background: "rgba(198,167,92,0.12)", marginBottom: 14,
              }}>
                <Icon size={20} style={{ color: GOLD }} />
              </div>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "0.95rem", color: NAV_BG, margin: "0 0 8px" }}>{title}</h3>
              <p style={{ ...inter, fontSize: "0.82rem", color: "#555", lineHeight: 1.65, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CohortPhotoStrip() {
  const photos = [
    { src: "/team/IMG_4011.jpg", alt: "WyNcelerator team at BDC atrium" },
    { src: "/team/IMG_6619.jpg", alt: "Event with agenda on screen" },
    { src: "/team/IMG_6621.jpg", alt: "Cohort in workshop session" },
  ];
  return (
    <section style={{ background: "#0d1a0d", padding: "56px 2.5rem", overflow: "hidden" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 8, textAlign: "center" }}>Cohort in Action</p>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.7rem,2.8vw,2.3rem)", color: "#fff", letterSpacing: "-0.03em", margin: "0 0 32px", textAlign: "center", lineHeight: 1.1 }}>
          Where the work happens.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {photos.map((photo, i) => (
            <div key={i} style={{ borderRadius: 12, overflow: "hidden", aspectRatio: "4/3" }}>
              <img
                src={photo.src} alt={photo.alt}
                style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.08) brightness(0.72)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Impact() {
  const stats = [
    { value: "200+", label: "Founders Supported" },
    { value: "$2M+", label: "Capital Facilitated" },
    { value: "6", label: "Program Pathways" },
    { value: "3+", label: "Countries Connected" },
    { value: "50+", label: "Mentor Network" },
    { value: "98%", label: "Would Recommend" },
  ];
  return (
    <section style={{ background: "#fff", padding: "72px 2.5rem", borderTop: `1px solid ${SAND}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        <SectionLabel>Our Impact</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: NAV_BG, lineHeight: 1.12, letterSpacing: "-0.02em", margin: "0 0 40px" }}>
          The numbers speak for themselves.
        </h2>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          gap: 0, background: "#fff", borderRadius: 14, border: `1px solid ${SAND}`, overflow: "hidden",
          maxWidth: 800, margin: "0 auto",
        }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{
              padding: "32px 24px", textAlign: "center",
              borderRight: i % 3 < 2 ? `1px solid ${SAND}` : undefined,
              borderBottom: i < 3 ? `1px solid ${SAND}` : undefined,
            }}>
              <div style={{ ...inter, fontWeight: 800, fontSize: "2rem", color: GOLD, letterSpacing: "-0.03em", lineHeight: 1 }}>{s.value}</div>
              <div style={{ ...inter, fontSize: "0.75rem", color: "#888", marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GlobalPresence() {
  const regions: { flag: string | ElementType; country: string; role: string; desc: string }[] = [
    { flag: "🇨🇦", country: "Canada", role: "Headquarters", desc: "Toronto-based operations, DMZ partnership, and the heart of our founder community. Canada is the anchor." },
    { flag: "🇹🇷", country: "Türkiye", role: "Strategic Partner", desc: "Annual trade missions, government relations through the Turkish Consulate, and a pipeline of ambitious founders entering Canada." },
    { flag: Globe2, country: "Global Diaspora", role: "Distributed Network", desc: "Founders and mentors connected across time zones. The diaspora is our greatest asset — bringing cultural intelligence and global reach." },
    { flag: Wifi, country: "Virtual First", role: "Borderless Programs", desc: "Hybrid and fully virtual programming means any founder, anywhere, can access WyNcelerator's ecosystem and community." },
  ];
  return (
    <section style={{ background: CREAM, padding: "72px 2.5rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <SectionLabel>Where We Operate</SectionLabel>
          <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: NAV_BG, lineHeight: 1.12, letterSpacing: "-0.02em", margin: "0 0 14px" }}>
            Cross-border, by design.
          </h2>
          <p style={{ ...inter, fontSize: "0.88rem", color: "#888", lineHeight: 1.65, margin: "0 auto", maxWidth: 480 }}>
            WyNcelerator is rooted in Canada but built for the world. Our programs, networks, and partnerships span borders.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 16 }}>
          {regions.map(({ flag: FlagOrIcon, country, role, desc }) => (
            <div key={country} style={{
              background: "#fff", borderRadius: 12, padding: "28px 22px",
              border: `1px solid ${SAND}`, textAlign: "center",
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                {typeof FlagOrIcon === "string" ? (
                  <span style={{ fontSize: "2.4rem", lineHeight: 1 }}>{FlagOrIcon}</span>
                ) : (
                  <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: 10, background: "rgba(198,167,92,0.12)" }}>
                    <FlagOrIcon size={24} style={{ color: GOLD }} />
                  </div>
                )}
              </div>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "0.97rem", color: NAV_BG, margin: "0 0 4px" }}>{country}</h3>
              <div style={{ ...inter, fontSize: "0.68rem", fontWeight: 700, color: "#888", letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: 10 }}>{role}</div>
              <p style={{ ...inter, fontSize: "0.80rem", color: "#555", lineHeight: 1.65, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  const team = [
    { name: "Nursel Atar", title: "Founder & Chair", role: "35 yrs international law | CTBC WoN Founder", bio: "Legal powerhouse with deep expertise in cross-border transactions. The visionary behind WyNcelerator's mission to empower women founders globally.", photo: nurselPhoto },
    { name: "Malcolm Wright", title: "Vice Chair", role: "Co-Founder Nobellum | Founder Wrightway Education", bio: "Partnership architect focused on international collaboration and accessible learning. Brings strategic business development to every ecosystem he builds.", photo: malcolmPhoto },
    { name: "Sedef Akinli Kocak, PhD", title: "Director", role: "AI Director, Vector Institute | Adjunct Prof., Ontario Tech", bio: "Canada's Top 25 Women in AI. AI researcher and workforce capacity builder bringing cutting-edge tech insight and responsible innovation leadership.", photo: sedefPhoto },
    { name: "Bilge Isikdogan", title: "Director", role: "Educator | Strategic Consultant | Community Builder", bio: "Toronto-based consultant at the intersection of international business and community. Passionate about accessible pathways for underrepresented founders.", photo: bilgePhoto },
  ];
  return (
    <section id="leadership" style={{ background: "#fff", padding: "72px 2.5rem", borderTop: `1px solid ${SAND}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <SectionLabel>Leadership</SectionLabel>
          <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: NAV_BG, lineHeight: 1.12, letterSpacing: "-0.02em", margin: "0 0 14px" }}>
            The people behind the mission.
          </h2>
          <p style={{ ...inter, fontSize: "0.88rem", color: "#888", lineHeight: 1.65, margin: "0 auto", maxWidth: 460 }}>
            Lawyers, educators, AI researchers, and business builders — united by a belief that founders deserve better.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20, marginBottom: 24 }}>
          {team.map(({ name, title, role, bio, photo }) => (
            <div key={name} style={{ background: CREAM, borderRadius: 14, overflow: "hidden", border: `1px solid ${SAND}` }}>
              <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid ${SAND}`, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
                <div style={{
                  width: 80, height: 80, borderRadius: "50%", overflow: "hidden", marginBottom: 14,
                  border: `2px solid ${SAND}`,
                }}>
                  <img src={photo} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                </div>
                <div style={{ ...inter, fontWeight: 700, fontSize: "0.92rem", color: NAV_BG, marginBottom: 3 }}>{name}</div>
                <div style={{ ...inter, fontSize: "0.75rem", color: "#888" }}>{title}</div>
              </div>
              <div style={{ padding: "16px 20px 20px" }}>
                <p style={{ ...inter, fontSize: "0.7rem", fontWeight: 700, color: GOLD, marginBottom: 8, textTransform: "uppercase" as const, letterSpacing: "0.07em" }}>{role}</p>
                <p style={{ ...inter, fontSize: "0.8rem", color: "#555", lineHeight: 1.65, margin: "0 0 14px" }}>{bio}</p>
                <a style={{ display: "flex", alignItems: "center", gap: 5, color: "#888", fontSize: "0.75rem", cursor: "pointer", textDecoration: "none", ...inter }}>
                  <Linkedin size={13} style={{ color: NAV_BG }} /> LinkedIn
                </a>
              </div>
            </div>
          ))}
        </div>
        <div style={{
          background: CREAM, borderRadius: 14, padding: "32px 28px",
          border: `1px solid ${SAND}`, textAlign: "center",
        }}>
          <TrendingUp size={26} style={{ color: GOLD, marginBottom: 12 }} />
          <h3 style={{ ...inter, fontWeight: 700, fontSize: "1.2rem", color: NAV_BG, margin: "0 0 10px" }}>Advisory &amp; Extended Team</h3>
          <p style={{ ...inter, fontSize: "0.85rem", color: "#555", lineHeight: 1.7, margin: "0 auto 20px", maxWidth: 560 }}>
            WyNcelerator is supported by an extended network of advisors, mentors, and ecosystem partners from law, technology, finance, and education. Together we bring 100+ years of combined experience to the founders we serve.
          </p>
          <Link href="/contact">
            <button style={{
              ...inter, background: NAV_BG, border: "none", cursor: "pointer",
              color: "#fff", fontWeight: 700, fontSize: "0.85rem",
              padding: "11px 22px", borderRadius: 5,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              Join Our Mentor Network <ArrowRight size={14} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function PartnersSection() {
  const partners = ["CTBC Women's Network", "Legisterra", "Nobellum", "Vector Institute", "DMZ", "Turkish Consulate"];
  return (
    <section id="partners" style={{ background: CREAM, padding: "72px 2.5rem", borderTop: `1px solid ${SAND}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        <SectionLabel>Our Ecosystem</SectionLabel>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: NAV_BG, lineHeight: 1.12, letterSpacing: "-0.02em", margin: "0 0 14px" }}>
          Backed by the best.
        </h2>
        <p style={{ ...inter, fontSize: "0.88rem", color: "#888", lineHeight: 1.65, margin: "0 auto 36px", maxWidth: 480 }}>
          Our partners are leaders in innovation, education, law, and ecosystem development across Canada and globally.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 10 }}>
          {partners.map((p) => (
            <div key={p} style={{
              background: "#fff", borderRadius: 999, padding: "10px 22px",
              border: `1px solid ${SAND}`,
            }}>
              <span style={{ ...inter, fontSize: "0.85rem", color: NAV_BG, fontWeight: 500 }}>{p}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28 }}>
          <Link href="/contact">
            <button style={{
              ...inter, background: "none", border: "none", cursor: "pointer",
              color: NAV_BG, fontWeight: 600, fontSize: "0.85rem",
              display: "inline-flex", alignItems: "center", gap: 4,
            }}>
              Interested in partnering? Get in touch <ArrowUpRight size={14} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTAFooter() {
  return (
    <section style={{
      background: NAV_BG, padding: "80px 2.5rem",
      textAlign: "center",
    }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h2 style={{ ...inter, fontWeight: 800, fontSize: "clamp(2rem,4vw,3rem)", color: "#fff", lineHeight: 1.1, letterSpacing: "-0.03em", margin: "0 0 16px" }}>
          Ready to build<br />
          <span style={{ color: GOLD, fontStyle: "italic" }}>your future?</span>
        </h2>
        <p style={{ ...inter, fontSize: "0.9rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.65, margin: "0 auto 32px", maxWidth: 440 }}>
          Join a community of ambitious founders building global ventures with WyNcelerator's support, network, and capital access.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/apply">
            <button style={{
              ...inter, background: GOLD, border: "none", cursor: "pointer",
              color: NAV_BG, fontWeight: 700, fontSize: "0.9rem",
              padding: "13px 28px", borderRadius: 5,
              display: "inline-flex", alignItems: "center", gap: 7,
            }}>
              Apply Now <ArrowUpRight size={15} strokeWidth={2.5} />
            </button>
          </Link>
          <Link href="/programs">
            <button style={{
              ...inter, background: "none", border: "1.5px solid rgba(255,255,255,0.25)", cursor: "pointer",
              color: "rgba(255,255,255,0.85)", fontWeight: 600, fontSize: "0.9rem",
              padding: "13px 28px", borderRadius: 5,
              display: "inline-flex", alignItems: "center", gap: 7,
            }}>
              Explore Programs
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function FooterBar() {
  return (
    <footer style={{
      background: "#0d1a0d", padding: "16px 2.5rem",
      display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
      borderTop: "1px solid rgba(255,255,255,0.06)",
    }}>
      <span style={{ ...inter, fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>WyNcelerator</span>
      <span style={{ ...inter, fontSize: "0.75rem", color: "rgba(255,255,255,0.3)" }}>© 2026 WyNcelerator. All rights reserved.</span>
      <div style={{ display: "flex", gap: 16 }}>
        {["Privacy", "Terms", "Contact"].map((l) => (
          <Link key={l} href={l === "Contact" ? "/contact" : "#"}>
            <span style={{ ...inter, fontSize: "0.75rem", color: "rgba(255,255,255,0.3)", cursor: "pointer" }}>{l}</span>
          </Link>
        ))}
      </div>
    </footer>
  );
}

export default function About() {
  return (
    <div style={{ ...inter, background: CREAM, minHeight: "100vh" }}>
      <LaunchifyNav />
      <div style={{ paddingTop: 60 }}>
        <Hero />
        <WhatWeDo />
        <MissionVision />
        <WhyWyncelerator />
        <WhatYouGain />
        <OurStory />
        <Values />
        <CohortPhotoStrip />
        <Impact />
        <GlobalPresence />
        <Leadership />
        <PartnersSection />
        <CTAFooter />
        <FooterBar />
      </div>
    </div>
  );
}
