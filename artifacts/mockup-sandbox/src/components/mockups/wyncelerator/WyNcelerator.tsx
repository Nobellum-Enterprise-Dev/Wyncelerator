import { useState } from "react";
import {
  Globe, Network, Zap, Heart, Rocket, Lightbulb, ArrowUp,
  ArrowRight, ChevronDown, Users, TrendingUp, FileText,
  Linkedin, Twitter, Instagram, Mail, MapPin, Plus, Minus,
  CheckCircle,
} from "lucide-react";

const C = {
  blue: "#1F4E79",
  cream: "#F4EFE8",
  offWhite: "#FFF9F5",
  gray: "#5A5A5A",
  emerald: "#2E8B57",
  gold: "#C6A75C",
  border: "rgba(31,78,121,0.1)",
};

const serif = { fontFamily: "'Instrument Serif', serif" };
const sans = { fontFamily: "'Inter', sans-serif" };

/* ─── Reusable components ─── */

function Badge({ label, variant = "emerald" }: { label: string; variant?: "emerald" | "blue" | "gold" }) {
  const bg = variant === "blue" ? C.blue : variant === "gold" ? C.gold : C.emerald;
  const color = variant === "gold" ? C.blue : "#fff";
  return (
    <span style={{ background: bg, color, ...sans, fontSize: 11, fontWeight: 600, borderRadius: 999, padding: "4px 12px", display: "inline-block" }}>
      {label}
    </span>
  );
}

function PrimaryBtn({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <button style={{ background: C.blue, color: "#fff", border: `2px solid ${C.blue}`, borderRadius: 999, padding: "10px 28px", fontWeight: 600, fontSize: 15, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6, transition: "all 0.2s", ...sans, ...style }}>
      {children}
    </button>
  );
}

function OutlineBtn({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <button style={{ background: "transparent", color: C.blue, border: `2px solid ${C.blue}`, borderRadius: 999, padding: "10px 28px", fontWeight: 600, fontSize: 15, cursor: "pointer", transition: "all 0.2s", ...sans, ...style }}>
      {children}
    </button>
  );
}

function SectionHeader({ badge, heading, subheading, align = "center" }: { badge?: string; heading: string; subheading?: string; align?: "center" | "left" }) {
  return (
    <div style={{ textAlign: align, marginBottom: "3rem" }}>
      {badge && <div style={{ marginBottom: "1rem" }}><Badge label={badge} /></div>}
      <h2 style={{ ...serif, fontSize: "clamp(2rem,3.5vw,2.5rem)", color: C.blue, fontWeight: 400, fontStyle: "italic", margin: "0 0 1rem" }}>
        {heading}
      </h2>
      {subheading && (
        <p style={{ ...sans, fontSize: 16, color: C.gray, maxWidth: 680, margin: align === "center" ? "0 auto" : 0, lineHeight: 1.7 }}>
          {subheading}
        </p>
      )}
    </div>
  );
}

/* ─── NAVIGATION ─── */

function Nav() {
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(244,239,232,0.95)", backdropFilter: "blur(8px)", boxShadow: "0 2px 8px rgba(31,78,121,0.08)", padding: "0 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, background: C.blue, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Globe size={20} color="#fff" />
          </div>
          <span style={{ ...sans, fontWeight: 700, fontSize: 17, color: C.blue, letterSpacing: "-0.3px" }}>WyNcelerator</span>
        </div>
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {["Home", "About", "Programs", "Leadership", "Partners"].map((link, i) => (
            <a key={link} style={{ ...sans, fontSize: 14, color: i === 0 ? C.blue : C.gray, textDecoration: "none", fontWeight: i === 0 ? 600 : 400, cursor: "pointer" }}>
              {link}
            </a>
          ))}
        </div>
        <PrimaryBtn>Apply Now <ArrowRight size={15} /></PrimaryBtn>
      </div>
    </nav>
  );
}

/* ─── HERO ─── */

function Hero() {
  return (
    <section style={{ background: C.cream, position: "relative", minHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start" }}>
      {/* Background image placeholder with gradient */}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${C.cream} 0%, rgba(244,239,232,0.4) 50%, rgba(198,167,92,0.15) 100%)`, zIndex: 0 }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "45%", background: `linear-gradient(to left, rgba(31,78,121,0.05) 0%, transparent 100%)`, zIndex: 0 }} />
      {/* Decorative circles */}
      <div style={{ position: "absolute", right: "5%", top: "10%", width: 480, height: 480, background: `radial-gradient(circle, rgba(46,139,87,0.08) 0%, transparent 70%)`, borderRadius: "50%", zIndex: 0 }} />
      <div style={{ position: "absolute", left: "60%", bottom: "10%", width: 280, height: 280, background: `radial-gradient(circle, rgba(198,167,92,0.12) 0%, transparent 70%)`, borderRadius: "50%", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "6rem 2rem 4rem", width: "100%" }}>
        {/* Badge */}
        <div style={{ marginBottom: "1.5rem" }}>
          <span style={{ ...sans, fontSize: 12, fontWeight: 500, color: C.blue, background: "rgba(31,78,121,0.07)", border: `1px solid ${C.emerald}`, borderRadius: 999, padding: "5px 14px", display: "inline-flex", alignItems: "center", gap: 6 }}>
            🌍 Cross-border. Women &amp; Youth Powered.
          </span>
        </div>

        {/* Main heading */}
        <h1 style={{ ...serif, fontSize: "clamp(3rem,5.5vw,5rem)", color: C.blue, fontWeight: 400, fontStyle: "italic", letterSpacing: "-2px", lineHeight: 1.05, margin: "0 0 1.5rem", maxWidth: 700 }}>
          Building Global<br />Ventures, Together.
        </h1>

        <p style={{ ...sans, fontSize: 18, color: C.gray, maxWidth: 580, lineHeight: 1.7, margin: "0 0 2.5rem" }}>
          A cross-border accelerator empowering women and youth to launch, scale, and expand ventures internationally. Education. Mentorship. Capital. Network.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <PrimaryBtn>Apply Now <ArrowRight size={16} /></PrimaryBtn>
          <OutlineBtn>Explore Programs</OutlineBtn>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: "3rem", marginTop: "4rem", flexWrap: "wrap" }}>
          {[["200+", "Founders Supported"], ["6", "Program Pathways"], ["3+", "Countries Connected"], ["$2M+", "Capital Facilitated"]].map(([num, label]) => (
            <div key={label}>
              <div style={{ ...sans, fontSize: 26, fontWeight: 700, color: C.blue, lineHeight: 1 }}>{num}</div>
              <div style={{ ...sans, fontSize: 13, color: C.gray, marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", textAlign: "center", zIndex: 10 }}>
        <div style={{ ...sans, fontSize: 12, color: C.gray, marginBottom: 6 }}>Scroll to explore</div>
        <ChevronDown size={20} color={C.gray} style={{ animation: "bounce 1.5s infinite" }} />
      </div>

      <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)}50%{transform:translateY(6px)} }`}</style>
    </section>
  );
}

/* ─── VALUE PROPOSITION ─── */

function ValueProposition() {
  const cards = [
    { icon: Globe, title: "Cross-Border by Design", desc: "Think and build internationally from day one. We connect founders to the Canadian market while fostering global collaboration." },
    { icon: Network, title: "Diaspora-Powered Network", desc: "Leverage connections across communities, industries, and geographies. Real relationships unlock real opportunities." },
    { icon: Zap, title: "Real Access, Not Just Education", desc: "Beyond learning, gain direct access to ecosystems, partners, and opportunities that drive measurable business growth." },
    { icon: Heart, title: "Integrated Support Model", desc: "Community + capital + mentorship working together. Holistic founder support that understands both ambition and humanity." },
  ];
  return (
    <section style={{ background: C.offWhite, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          heading="Closing the Gap Between Potential and Opportunity"
          subheading="WyNcelerator isn't just a program. It's an ecosystem platform bridging founders to markets, mentors, capital, and global opportunity."
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1.5rem" }}>
          {cards.map(({ icon: Icon, title, desc }) => (
            <div key={title} style={{ background: "#fff", borderRadius: 12, padding: "2rem", borderBottom: `3px solid ${C.gold}`, boxShadow: "0 2px 12px rgba(31,78,121,0.07)", transition: "box-shadow 0.2s" }}>
              <div style={{ marginBottom: "1rem" }}><Icon size={32} color={C.emerald} /></div>
              <h3 style={{ ...sans, fontSize: 16, fontWeight: 700, color: C.blue, margin: "0 0 0.75rem" }}>{title}</h3>
              <p style={{ ...sans, fontSize: 14, color: C.gray, lineHeight: 1.7, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <OutlineBtn>Learn Our Story</OutlineBtn>
        </div>
      </div>
    </section>
  );
}

/* ─── PROGRAMS ─── */

function Programs() {
  const programs = [
    { badge: "Entry Point", badgeVariant: "emerald" as const, title: "Mini Business Certificate Program", duration: "9–12 weeks | Hybrid", desc: "Business fundamentals. Canadian market entry. Mentorship. Demo Day. Your first step into the WyNcelerator ecosystem.", features: ["Expert-led workshops", "Mentorship matching", "Peer learning community", "Demo Day with investors"], cta: "Apply Now", ctaType: "primary" as const },
    { badge: "Core Program", badgeVariant: "blue" as const, title: "Accelerator Program", duration: "3–6 months | Structured", desc: "Investor readiness. Strategic advisory. Scaling support. For founders ready to take their venture to market.", features: ["Equity-free support", "Investor introductions", "Market entry strategy", "Business scaling"], cta: "Learn More", ctaType: "outline" as const },
    { badge: "Global Connect", badgeVariant: "gold" as const, title: "Trade Missions & Delegations", duration: "Ongoing", desc: "Inbound founders to Canada. Outbound delegations to Türkiye and beyond. Business development at scale.", features: ["Ecosystem tours", "Investor exposure", "B2B meetings", "Conference attendance"], cta: "Explore", ctaType: "outline" as const },
    { badge: "Advisory", badgeVariant: "emerald" as const, title: "Mentorship Network", duration: "Ongoing", desc: "1:1 matching with diaspora leaders and industry experts. Cross-border guidance for real business challenges.", features: ["Expert matching", "Cross-border perspective", "Industry-specific advice", "Ongoing support"], cta: "Get Matched", ctaType: "primary" as const },
    { badge: "Funding", badgeVariant: "blue" as const, title: "Capital Access", duration: "Ongoing", desc: "Demo Days. Investor roundtables. Grant navigation. (Future) micro-fund. Multiple pathways to funding.", features: ["Demo Days", "Investor network", "Grant guidance", "Funding pathways"], cta: "Get Started", ctaType: "outline" as const },
    { badge: "Connection", badgeVariant: "gold" as const, title: "Community Platform", duration: "Ongoing", desc: "Founder network. Events and salons. Women leadership circles. Ongoing engagement and growth.", features: ["Private community", "Monthly events", "Leadership circles", "Peer support"], cta: "Join Community", ctaType: "primary" as const },
  ];

  return (
    <section style={{ background: C.cream, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader badge="Six Integrated Pathways" heading="Programs Built for Your Stage" subheading="From founder education to accelerated scaling, WyNcelerator supports you at every step." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
          {programs.map((p) => (
            <div key={p.title} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 16px rgba(31,78,121,0.08)", display: "flex", flexDirection: "column" }}>
              <div style={{ background: C.cream, padding: "1.5rem 1.5rem 1rem", borderBottom: `1px solid ${C.border}` }}>
                <div style={{ marginBottom: 10 }}><Badge label={p.badge} variant={p.badgeVariant} /></div>
                <h3 style={{ ...sans, fontSize: 16, fontWeight: 700, color: C.blue, margin: "0 0 0.25rem" }}>{p.title}</h3>
                <div style={{ ...sans, fontSize: 12, color: C.emerald, fontWeight: 500 }}>{p.duration}</div>
              </div>
              <div style={{ padding: "1.25rem 1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
                <p style={{ ...sans, fontSize: 13.5, color: C.gray, lineHeight: 1.6, margin: "0 0 1rem" }}>{p.desc}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem", flex: 1 }}>
                  {p.features.map((f) => (
                    <li key={f} style={{ ...sans, fontSize: 13, color: C.blue, display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
                      <CheckCircle size={13} color={C.emerald} /> {f}
                    </li>
                  ))}
                </ul>
                {p.ctaType === "primary"
                  ? <PrimaryBtn style={{ alignSelf: "flex-start", fontSize: 13, padding: "8px 20px" }}>{p.cta}</PrimaryBtn>
                  : <OutlineBtn style={{ alignSelf: "flex-start", fontSize: 13, padding: "8px 20px" }}>{p.cta}</OutlineBtn>}
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3.5rem", paddingTop: "2rem", borderTop: `1px solid ${C.border}` }}>
          <p style={{ ...sans, fontSize: 15, color: C.gray, marginBottom: "1.25rem" }}>New to WyNcelerator? Start with the Mini Business Certificate Program.</p>
          <PrimaryBtn>Explore Certificate Program <ArrowRight size={15} /></PrimaryBtn>
        </div>
      </div>
    </section>
  );
}

/* ─── WHO WE SERVE ─── */

function WhoWeServe() {
  const personas = [
    { icon: Rocket, title: "Women Founders", desc: "Leading ventures with vision and determination. Supported by a community that understands your unique journey." },
    { icon: Lightbulb, title: "Youth Entrepreneurs (Under 35)", desc: "Bringing fresh ideas to market. Building the future with confidence and ambition." },
    { icon: Globe, title: "Newcomers & Diaspora", desc: "Bridging cultures and markets. Leveraging your international networks to build global ventures." },
    { icon: ArrowUp, title: "Early-Stage Startups", desc: "0–2 years in. Ready to validate, scale, and access capital. We support you through every milestone." },
  ];
  return (
    <section style={{ background: C.offWhite, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader heading="Who This Is For" subheading="WyNcelerator welcomes founders at every stage, from every background." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1.5rem" }}>
          {personas.map(({ icon: Icon, title, desc }) => (
            <div key={title} style={{ background: "#fff", borderRadius: 12, padding: "2rem", textAlign: "center", border: `1px solid ${C.border}`, boxShadow: "0 2px 10px rgba(31,78,121,0.05)", transition: "box-shadow 0.2s" }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: `rgba(46,139,87,0.1)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem" }}>
                <Icon size={28} color={C.emerald} />
              </div>
              <h3 style={{ ...sans, fontSize: 15, fontWeight: 700, color: C.blue, margin: "0 0 0.75rem" }}>{title}</h3>
              <p style={{ ...sans, fontSize: 13.5, color: C.gray, lineHeight: 1.6, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <p style={{ ...sans, fontSize: 14, color: C.gray, marginBottom: "1.25rem" }}>Don't fit neatly into one category? That's even better.</p>
          <PrimaryBtn>Start Your Journey <ArrowRight size={15} /></PrimaryBtn>
        </div>
      </div>
    </section>
  );
}

/* ─── LEADERSHIP ─── */

function Leadership() {
  const team = [
    { name: "Nursel Atar", title: "Founder & Chair", role: "35 years international law | CTBC Women's Network Founder", bio: "Nursel is a legal powerhouse with deep expertise in cross-border transactions. She founded CTBC WoN to advance women's economic participation and is the visionary behind WyNcelerator.", initials: "NA" },
    { name: "Malcolm Wright", title: "Vice Chair", role: "Co-Founder Nobellum | Founder Wrightway Education", bio: "Malcolm is a partnership architect with a gift for building ecosystems. He focuses on international collaboration and accessible learning, bringing strategic business development to WyNcelerator.", initials: "MW" },
    { name: "Sedef Akinli Kocak, PhD", title: "Director", role: "Director AI Prof. Development at Vector Institute | Adjunct Professor Ontario Tech", bio: "Sedef is an accomplished AI researcher recognized as one of Canada's Top 25 Women in AI. She co-founded the Sustainability Design Alliance and brings cutting-edge tech insight.", initials: "SK" },
    { name: "Bilge Isikdogan", title: "Director", role: "Educator | Strategic Consultant | Community Builder", bio: "Bilge is a Toronto-based educator and consultant working at the intersection of international business and community development. She's passionate about accessible pathways for underrepresented founders.", initials: "BI" },
  ];
  const avatarColors = [C.blue, C.emerald, "#5B4FCF", C.gold];
  return (
    <section style={{ background: C.cream, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader heading="Leadership" subheading="Founders, operators, and ecosystem builders committed to empowering the next generation." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1.5rem" }}>
          {team.map(({ name, title, role, bio, initials }, i) => (
            <div key={name} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 14px rgba(31,78,121,0.08)" }}>
              {/* Avatar */}
              <div style={{ background: `linear-gradient(135deg, ${avatarColors[i]}22 0%, ${avatarColors[i]}44 100%)`, padding: "2rem", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: avatarColors[i], display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem", border: "3px solid rgba(255,255,255,0.8)" }}>
                  <span style={{ ...sans, color: "#fff", fontWeight: 700, fontSize: 22 }}>{initials}</span>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ ...sans, fontWeight: 700, fontSize: 15, color: C.blue }}>{name}</div>
                  <div style={{ ...sans, fontSize: 12, color: C.emerald, fontWeight: 600, marginTop: 2 }}>{title}</div>
                </div>
              </div>
              <div style={{ padding: "1.25rem 1.5rem" }}>
                <p style={{ ...sans, fontSize: 11.5, color: C.gold, fontWeight: 600, marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>{role}</p>
                <p style={{ ...sans, fontSize: 13, color: C.gray, lineHeight: 1.65, margin: "0 0 1rem" }}>{bio}</p>
                <a style={{ display: "inline-flex", alignItems: "center", gap: 4, color: C.blue, fontSize: 13, fontWeight: 600, textDecoration: "none", cursor: "pointer" }}>
                  <Linkedin size={14} /> LinkedIn
                </a>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "3rem", padding: "2rem", background: "#fff", borderRadius: 16, border: `1px solid ${C.border}`, textAlign: "center" }}>
          <h3 style={{ ...sans, fontSize: 18, fontWeight: 700, color: C.blue, margin: "0 0 0.75rem" }}>Building Together</h3>
          <p style={{ ...sans, fontSize: 14, color: C.gray, maxWidth: 620, margin: "0 auto", lineHeight: 1.7 }}>Our board brings diverse expertise — from law to technology, from education to business development. We're united by one mission: empowering founders to build global ventures.</p>
        </div>
      </div>
    </section>
  );
}

/* ─── PARTNERS ─── */

function Partners() {
  const partners = [
    { name: "CTBC Women's Network", desc: "Advancing women's economic participation and cross-border business collaboration between Canada and Türkiye.", abbr: "CTBC WoN" },
    { name: "Legisterra", desc: "International business consulting connecting Turkish companies with the Canadian market.", abbr: "LEG" },
    { name: "Nobellum", desc: "Strategic partnerships and ecosystem development for innovative ventures.", abbr: "NOB" },
    { name: "Vector Institute", desc: "Canada's AI hub. Building workforce capacity in artificial intelligence and advanced technologies.", abbr: "VEC" },
    { name: "DMZ", desc: "Canada's largest startup incubator and innovation hub in downtown Toronto.", abbr: "DMZ" },
    { name: "Turkish Consulate", desc: "Supporting diplomatic ties and business relations between Canada and Türkiye.", abbr: "TC" },
  ];
  const logoColors = [C.blue, C.emerald, "#5B4FCF", "#E55B30", C.blue, C.gold];
  return (
    <section style={{ background: C.offWhite, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader badge="Global Network" heading="Partners & Collaborators" subheading="We work with leading organizations across Canada and globally to support founder success." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
          {partners.map(({ name, desc, abbr }, i) => (
            <div key={name} style={{ background: "#fff", borderRadius: 12, padding: "1.75rem", border: `1px solid ${C.border}`, display: "flex", gap: "1rem", alignItems: "flex-start" }}>
              <div style={{ width: 52, height: 52, borderRadius: 10, background: logoColors[i], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ ...sans, color: "#fff", fontWeight: 700, fontSize: 10, textAlign: "center", lineHeight: 1.2 }}>{abbr}</span>
              </div>
              <div>
                <h3 style={{ ...sans, fontSize: 15, fontWeight: 700, color: C.blue, margin: "0 0 0.5rem" }}>{name}</h3>
                <p style={{ ...sans, fontSize: 13, color: C.gray, lineHeight: 1.6, margin: "0 0 0.75rem" }}>{desc}</p>
                <a style={{ ...sans, fontSize: 13, color: C.emerald, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, textDecoration: "none" }}>
                  Learn More <ArrowRight size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <p style={{ ...sans, fontSize: 15, color: C.gray, marginBottom: "1.25rem" }}>Interested in partnering with WyNcelerator?</p>
          <PrimaryBtn>Get in Touch <ArrowRight size={15} /></PrimaryBtn>
        </div>
      </div>
    </section>
  );
}

/* ─── HOW IT WORKS ─── */

function HowItWorks() {
  const steps = [
    { num: "01", icon: FileText, title: "Apply", desc: "Tell us about your vision. We review applications and select founders who share our commitment to building sustainable, ambitious ventures." },
    { num: "02", icon: Users, title: "Join Our Community", desc: "Connect with mentors, peers, and our ecosystem. Attend workshops, events, and gain exposure to the WyNcelerator network." },
    { num: "03", icon: Zap, title: "Build & Scale", desc: "Develop your business with structured support, strategic advisory, and access to capital. We're with you every step." },
    { num: "04", icon: TrendingUp, title: "Launch & Grow", desc: "Take your venture to market. Access investors, partnerships, and new markets. Your success is our mission." },
  ];
  return (
    <section style={{ background: C.cream, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader heading="Your Path to Growth" subheading="From application to scaling, we support every milestone." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1.5rem", position: "relative" }}>
          {/* Connector line */}
          <div style={{ position: "absolute", top: 36, left: "12%", right: "12%", height: 2, background: `linear-gradient(to right, ${C.emerald}, ${C.gold})`, zIndex: 0 }} />
          {steps.map(({ num, icon: Icon, title, desc }) => (
            <div key={num} style={{ background: "#fff", borderRadius: 16, padding: "2rem 1.5rem", textAlign: "center", position: "relative", zIndex: 1, boxShadow: "0 2px 14px rgba(31,78,121,0.08)" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: C.blue, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem", border: "3px solid #fff", boxShadow: `0 0 0 3px ${C.emerald}` }}>
                <Icon size={22} color="#fff" />
              </div>
              <div style={{ ...sans, fontSize: 11, fontWeight: 700, color: C.gold, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 6 }}>{num}</div>
              <h3 style={{ ...sans, fontSize: 16, fontWeight: 700, color: C.blue, margin: "0 0 0.75rem" }}>{title}</h3>
              <p style={{ ...sans, fontSize: 13.5, color: C.gray, lineHeight: 1.65, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <PrimaryBtn style={{ marginRight: "1rem" }}>Apply Now <ArrowRight size={15} /></PrimaryBtn>
          <a style={{ ...sans, fontSize: 15, color: C.blue, fontWeight: 600, cursor: "pointer", textDecoration: "none" }}>Schedule a Call →</a>
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ─── */

function Testimonials() {
  const testimonials = [
    { quote: "WyNcelerator gave me more than education — it gave me a network. The mentorship from diaspora leaders who understand cross-border challenges was invaluable. In three months, I went from idea to investor-ready pitch.", name: "Aisha Khan", title: "Founder, TechStart Solutions", initials: "AK" },
    { quote: "As a young female founder from Türkiye, I was unsure about entering the Canadian market. WyNcelerator's trade mission connected me with the right partners and investors. We're scaling faster than I imagined possible.", name: "Zeynep Ürün", title: "CEO, GlobalTech Ventures", initials: "ZU" },
    { quote: "The integrated support model — community, capital, mentorship — is what sets WyNcelerator apart. They didn't just teach us business; they believed in our vision when we doubted ourselves.", name: "Marcus Johnson", title: "Co-Founder, Innovation Labs", initials: "MJ" },
  ];
  return (
    <section style={{ background: C.offWhite, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader heading="Community Voices" subheading="Hear from founders who&apos;ve built with WyNcelerator." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
          {testimonials.map(({ quote, name, title, initials }) => (
            <div key={name} style={{ background: "#fff", borderRadius: 16, padding: "2rem", boxShadow: "0 2px 14px rgba(31,78,121,0.07)", borderTop: `3px solid ${C.gold}` }}>
              <p style={{ ...sans, fontSize: 14.5, color: C.gray, lineHeight: 1.75, fontStyle: "italic", margin: "0 0 1.5rem" }}>"{quote}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: C.blue, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ ...sans, color: "#fff", fontWeight: 700, fontSize: 14 }}>{initials}</span>
                </div>
                <div>
                  <div style={{ ...sans, fontSize: 14, fontWeight: 700, color: C.blue }}>{name}</div>
                  <div style={{ ...sans, fontSize: 12, color: C.gray }}>{title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <p style={{ ...sans, fontSize: 15, color: C.gray, marginBottom: "1.25rem" }}>Join 200+ founders building global ventures with WyNcelerator.</p>
          <PrimaryBtn>Become Part of Our Community <ArrowRight size={15} /></PrimaryBtn>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${q.replace(/\s+/g, "-").slice(0, 32)}`;
  return (
    <div style={{ borderBottom: `1px solid ${C.border}`, padding: "1.25rem 0" }}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={id}
        style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 0 }}
      >
        <span style={{ ...sans, fontSize: 15, fontWeight: 600, color: C.blue }}>{q}</span>
        <span aria-hidden style={{ flexShrink: 0, marginLeft: 12 }}>
          {open ? <Minus size={18} color={C.emerald} /> : <Plus size={18} color={C.emerald} />}
        </span>
      </button>
      <div
        id={id}
        role="region"
        style={{
          overflow: "hidden",
          maxHeight: open ? 400 : 0,
          opacity: open ? 1 : 0,
          transition: "max-height 0.28s ease, opacity 0.2s ease",
        }}
      >
        <p style={{ ...sans, fontSize: 14, color: C.gray, lineHeight: 1.7, margin: "0.75rem 0 0", maxWidth: "92%" }}>{a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  const faqs = [
    { q: "Who can apply to WyNcelerator?", a: "We welcome women founders, youth entrepreneurs (under 35), early-stage startups (0-2 years), newcomers, diaspora entrepreneurs, and international founders entering the Canadian market. If you're ambitious and committed to building a sustainable venture, we want to hear from you." },
    { q: "What's the cost to participate in programs?", a: "The Mini Business Certificate Program has a program fee (details available upon inquiry). The Accelerator Program, mentorship matching, and community access are offered on flexible terms. We believe in accessibility — reach out to discuss options that work for you." },
    { q: "How long does each program take?", a: "The Mini Certificate is 9-12 weeks (hybrid). The Accelerator is 3-6 months of structured support. Mentorship, capital access, and community are ongoing. Programs are designed around your timeline." },
    { q: "What if I'm not based in Canada?", a: "Perfect. WyNcelerator is a cross-border platform. Many of our founders are international. Most programs are hybrid or fully virtual, and we offer in-person Toronto immersion optionally." },
    { q: "Do you take equity in founder companies?", a: "No. WyNcelerator programs are equity-free. We support your venture without claiming ownership. You build what's yours." },
    { q: "How do I apply?", a: "Fill out the application form on our Apply page. We review applications on a rolling basis. Cohorts launch quarterly. You'll hear back within 2-3 weeks." },
    { q: "Can I participate in multiple programs?", a: "Absolutely. Many founders start with the Mini Certificate and transition into the Accelerator. You can also join the Mentorship Network and Community Platform simultaneously." },
    { q: "What happens after my program ends?", a: "You remain part of the WyNcelerator community forever. Access to networks, events, capital opportunities, and peer support continues. Alumni stay connected and support each other." },
  ];
  return (
    <section style={{ background: C.cream, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <SectionHeader heading="Questions?" subheading="We're here to help." />
        <div style={{ background: "#fff", borderRadius: 16, padding: "0.5rem 2rem 1rem", boxShadow: "0 2px 14px rgba(31,78,121,0.07)" }}>
          {faqs.map(({ q, a }) => <FAQItem key={q} q={q} a={a} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <PrimaryBtn style={{ marginRight: "1rem" }}>Contact Us</PrimaryBtn>
          <a style={{ ...sans, fontSize: 15, color: C.blue, fontWeight: 600, cursor: "pointer" }}>Schedule a Call →</a>
        </div>
      </div>
    </section>
  );
}

/* ─── FINAL CTA ─── */

function FinalCTA() {
  return (
    <section style={{ background: `linear-gradient(135deg, ${C.cream} 0%, #EDE5D8 100%)`, padding: "6rem 2rem", textAlign: "center" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h2 style={{ ...serif, fontSize: "clamp(2.5rem,4vw,3.5rem)", color: C.blue, fontWeight: 400, fontStyle: "italic", margin: "0 0 1.25rem", letterSpacing: "-1px" }}>
          Your Next Chapter Starts Here
        </h2>
        <p style={{ ...sans, fontSize: 17, color: C.gray, maxWidth: 600, margin: "0 auto 2.5rem", lineHeight: 1.7 }}>
          Join a community of ambitious women and youth founders building global ventures. Get mentorship, access capital, and scale internationally.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <PrimaryBtn>Apply Now <ArrowRight size={16} /></PrimaryBtn>
          <OutlineBtn>Schedule a Free Call</OutlineBtn>
        </div>
        <p style={{ ...sans, fontSize: 14, color: C.gray, marginTop: "2.5rem" }}>
          Curious? <a style={{ color: C.blue, fontWeight: 600, cursor: "pointer" }}>Explore Programs →</a>
        </p>
      </div>
    </section>
  );
}

/* ─── FOOTER ─── */

function Footer() {
  const explore = ["Home", "About", "Programs", "Leadership", "Partners", "Apply"];
  const programLinks = ["Mini Business Certificate", "Accelerator Program", "Mentorship Network", "Trade Missions", "Capital Access", "Community Platform"];
  return (
    <footer style={{ background: C.blue, padding: "4rem 2rem 0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 2fr", gap: "3rem", paddingBottom: "3rem" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
              <div style={{ width: 36, height: 36, background: "rgba(255,255,255,0.15)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Globe size={18} color="#fff" />
              </div>
              <span style={{ ...sans, fontWeight: 700, fontSize: 17, color: "#fff" }}>WyNcelerator</span>
            </div>
            <p style={{ ...sans, fontSize: 14, color: "rgba(255,255,255,0.7)", lineHeight: 1.7, margin: "0 0 1.5rem", maxWidth: 240 }}>Building global ventures. Together.</p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a key={i} style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <Icon size={16} color="#fff" />
                </a>
              ))}
            </div>
          </div>
          {/* Explore */}
          <div>
            <h4 style={{ ...sans, fontSize: 13, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "1rem" }}>Explore</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {explore.map((link) => (
                <li key={link} style={{ marginBottom: "0.5rem" }}>
                  <a style={{ ...sans, fontSize: 14, color: "rgba(255,255,255,0.7)", cursor: "pointer", textDecoration: "none" }}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
          {/* Programs */}
          <div>
            <h4 style={{ ...sans, fontSize: 13, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "1rem" }}>Programs</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {programLinks.map((link) => (
                <li key={link} style={{ marginBottom: "0.5rem" }}>
                  <a style={{ ...sans, fontSize: 13, color: "rgba(255,255,255,0.7)", cursor: "pointer", textDecoration: "none" }}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
          {/* Connect */}
          <div>
            <h4 style={{ ...sans, fontSize: 13, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "1rem" }}>Connect</h4>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "0.75rem" }}>
              <Mail size={14} color={C.gold} />
              <span style={{ ...sans, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>contact@wyncelerator.com</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1.5rem" }}>
              <MapPin size={14} color={C.gold} />
              <span style={{ ...sans, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>Toronto, Canada</span>
            </div>
            {/* Newsletter */}
            <div>
              <p style={{ ...sans, fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: "0.75rem" }}>Get updates</p>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input type="email" placeholder="Your email" style={{ ...sans, flex: 1, padding: "8px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.1)", color: "#fff", fontSize: 13, outline: "none" }} />
                <button style={{ background: C.gold, color: C.blue, border: "none", borderRadius: 8, padding: "8px 14px", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Go</button>
              </div>
            </div>
          </div>
        </div>
        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "1.5rem 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <span style={{ ...sans, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>© 2026 WyNcelerator. All rights reserved.</span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Privacy Policy", "Terms of Service", "Contact"].map((link) => (
              <a key={link} style={{ ...sans, fontSize: 12, color: "rgba(255,255,255,0.5)", cursor: "pointer", textDecoration: "none" }}>{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── ROOT ─── */

export function WyNcelerator() {
  return (
    <div style={{ ...sans, minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <ValueProposition />
      <Programs />
      <WhoWeServe />
      <Leadership />
      <Partners />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
