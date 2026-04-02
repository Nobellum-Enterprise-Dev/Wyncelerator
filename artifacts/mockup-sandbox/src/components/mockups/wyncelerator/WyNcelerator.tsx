import { useState } from "react";
import { motion } from "framer-motion";
import {
  Globe, Network, Zap, Heart, Rocket, Lightbulb, ArrowUp,
  ArrowUpRight, ChevronDown, Users, TrendingUp, FileText,
  Linkedin, Twitter, Instagram, Mail, MapPin, Plus, Minus,
  CheckCircle, ArrowRight,
} from "lucide-react";
import { HlsVideo } from "../agency-landing/HlsVideo";

/* ─── Shared style tokens ─── */
const serif = { fontFamily: "'Instrument Serif', serif", fontStyle: "italic" as const };
const barlow = { fontFamily: "'Barlow', sans-serif" };

/* ─── Video fade overlays (same as agency landing) ─── */
function VideoFades() {
  return (
    <>
      <div className="absolute top-0 left-0 right-0 z-[1] pointer-events-none"
        style={{ height: 200, background: "linear-gradient(to bottom, #000, transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 z-[1] pointer-events-none"
        style={{ height: 200, background: "linear-gradient(to top, #000, transparent)" }} />
    </>
  );
}

/* ─── Section Badge ─── */
function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white inline-block mb-4"
      style={barlow}>
      {children}
    </span>
  );
}

/* ─── Section Heading ─── */
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-[0.9]"
      style={serif}>
      {children}
    </h2>
  );
}

/* ─── Buttons ─── */
function PrimaryBtn({ children }: { children: React.ReactNode }) {
  return (
    <button
      className="liquid-glass-strong rounded-full flex items-center gap-2 px-6 py-3 text-white text-sm font-medium hover:opacity-90 transition-opacity"
      style={barlow}>
      {children}
    </button>
  );
}
function WhiteBtn({ children }: { children: React.ReactNode }) {
  return (
    <button
      className="bg-white text-black rounded-full px-6 py-3 text-sm font-medium hover:bg-white/90 transition-colors"
      style={barlow}>
      {children}
    </button>
  );
}

/* ─── NAVBAR ─── */
function Nav() {
  return (
    <nav className="fixed top-4 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 px-3 py-2"
      style={{ width: "calc(100% - 48px)", maxWidth: 960 }}>
      {/* Logo pill */}
      <div className="liquid-glass rounded-full flex items-center gap-2 px-4 py-2 shrink-0">
        <Globe size={16} className="text-white" />
        <span className="text-white text-sm font-semibold" style={barlow}>WyNcelerator</span>
      </div>
      {/* Nav links */}
      <div className="liquid-glass rounded-full flex items-center gap-1 px-3 py-2 flex-1 justify-between">
        <div className="flex items-center gap-1">
          {["Home", "About", "Programs", "Leadership", "Partners"].map((link, i) => (
            <button key={link}
              className="px-3.5 py-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors rounded-full"
              style={{ ...barlow, color: i === 0 ? "#fff" : undefined }}>
              {link}
            </button>
          ))}
        </div>
        <button
          className="flex items-center gap-1.5 bg-white text-black rounded-full px-4 py-1.5 text-sm font-medium hover:bg-white/90 transition-colors"
          style={barlow}>
          Apply Now <ArrowUpRight size={14} />
        </button>
      </div>
    </nav>
  );
}

/* ─── HERO ─── */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-black" style={{ minHeight: 920 }}>
      {/* Video background */}
      <video
        className="absolute w-full h-auto object-contain z-0"
        style={{ top: "18%" }}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
        autoPlay loop muted playsInline
      />
      <div className="absolute inset-0 bg-black/20 z-0" />
      <div className="absolute bottom-0 left-0 right-0 z-[1] pointer-events-none"
        style={{ height: 350, background: "linear-gradient(to bottom, transparent, #000)" }} />

      <div className="relative z-10 flex flex-col items-center justify-start text-center px-6"
        style={{ paddingTop: 160 }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full flex items-center gap-2 px-3 py-1.5 mb-8 text-sm"
          style={barlow}>
          <span className="bg-white text-black rounded-full px-2 py-0.5 text-xs font-medium">New</span>
          <span className="text-white/80">🌍 Cross-border. Women &amp; Youth Powered.</span>
        </motion.div>

        {/* Headline */}
        <h1 className="text-white tracking-[-3px] leading-[0.88]"
          style={{ ...serif, fontSize: "clamp(52px,7vw,88px)", maxWidth: 800 }}>
          Building Global<br />Ventures, Together.
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, filter: "blur(8px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 text-white/60 text-base max-w-md leading-relaxed"
          style={{ ...barlow, fontWeight: 300 }}>
          A cross-border accelerator empowering women and youth to launch, scale, and expand ventures internationally. Education. Mentorship. Capital. Network.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex items-center gap-4 mt-10 flex-wrap justify-center">
          <PrimaryBtn>Apply Now <ArrowUpRight size={16} /></PrimaryBtn>
          <button className="flex items-center gap-2 text-white/70 text-sm hover:text-white transition-colors"
            style={{ ...barlow, fontWeight: 300 }}>
            Explore Programs →
          </button>
        </motion.div>

        {/* Stats */}
        <div className="flex items-center gap-12 mt-16 flex-wrap justify-center">
          {[["200+", "Founders Supported"], ["6", "Program Pathways"], ["3+", "Countries Connected"], ["$2M+", "Capital Facilitated"]].map(([num, label]) => (
            <div key={label} className="text-center">
              <div className="text-white leading-none mb-1" style={{ ...serif, fontSize: 36 }}>{num}</div>
              <div className="text-white/50 text-xs" style={{ ...barlow, fontWeight: 300 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2">
          <span className="text-white/40 text-xs" style={barlow}>Scroll to explore</span>
          <ChevronDown size={18} className="text-white/40" style={{ animation: "wyn-bounce 1.5s infinite" }} />
        </div>
      </div>
      <style>{`@keyframes wyn-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}`}</style>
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
    <section className="py-24 px-6 md:px-16 bg-black">
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <Badge>What Makes Us Different</Badge>
        <SectionHeading>Closing the gap between potential and opportunity.</SectionHeading>
        <p className="mt-5 text-white/60 text-sm max-w-xl mx-auto leading-relaxed mt-6"
          style={{ ...barlow, fontWeight: 300 }}>
          WyNcelerator isn't just a program. It's an ecosystem platform bridging founders to markets, mentors, capital, and global opportunity.
        </p>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="liquid-glass rounded-2xl p-6">
            <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center mb-4">
              <Icon size={18} className="text-white" />
            </div>
            <h3 className="text-lg text-white mb-2" style={serif}>{title}</h3>
            <p className="text-white/60 text-sm leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>{desc}</p>
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto mt-10 text-center">
        <button className="liquid-glass-strong rounded-full px-6 py-3 text-white text-sm font-medium hover:opacity-90 transition-opacity"
          style={barlow}>
          Learn Our Story
        </button>
      </div>
    </section>
  );
}

/* ─── PROGRAMS ─── */
function Programs() {
  const programs = [
    { badge: "Entry Point", title: "Mini Business Certificate Program", duration: "9–12 weeks | Hybrid", desc: "Business fundamentals. Canadian market entry. Mentorship. Demo Day. Your first step into the WyNcelerator ecosystem.", features: ["Expert-led workshops", "Mentorship matching", "Peer learning community", "Demo Day with investors"], cta: "Apply Now", primary: true },
    { badge: "Core Program", title: "Accelerator Program", duration: "3–6 months | Structured", desc: "Investor readiness. Strategic advisory. Scaling support. For founders ready to take their venture to market.", features: ["Equity-free support", "Investor introductions", "Market entry strategy", "Business scaling"], cta: "Learn More", primary: false },
    { badge: "Global Connect", title: "Trade Missions & Delegations", duration: "Ongoing", desc: "Inbound founders to Canada. Outbound delegations to Türkiye and beyond. Business development at scale.", features: ["Ecosystem tours", "Investor exposure", "B2B meetings", "Conference attendance"], cta: "Explore", primary: false },
    { badge: "Advisory", title: "Mentorship Network", duration: "Ongoing", desc: "1:1 matching with diaspora leaders and industry experts. Cross-border guidance for real business challenges.", features: ["Expert matching", "Cross-border perspective", "Industry-specific advice", "Ongoing support"], cta: "Get Matched", primary: true },
    { badge: "Funding", title: "Capital Access", duration: "Ongoing", desc: "Demo Days. Investor roundtables. Grant navigation. Multiple pathways to funding.", features: ["Demo Days", "Investor network", "Grant guidance", "Funding pathways"], cta: "Get Started", primary: false },
    { badge: "Connection", title: "Community Platform", duration: "Ongoing", desc: "Founder network. Events and salons. Women leadership circles. Ongoing engagement and growth.", features: ["Private community", "Monthly events", "Leadership circles", "Peer support"], cta: "Join Community", primary: true },
  ];
  return (
    <section className="relative overflow-hidden bg-black" style={{ paddingTop: 128, paddingBottom: 128 }}>
      <HlsVideo
        src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/75 z-[1]" />
      <VideoFades />
      <div className="relative z-10 px-6 md:px-16">
        <div className="max-w-6xl mx-auto mb-16 text-center">
          <Badge>Six Integrated Pathways</Badge>
          <SectionHeading>Programs built for your stage.</SectionHeading>
          <p className="mt-5 text-white/60 text-sm max-w-lg mx-auto leading-relaxed"
            style={{ ...barlow, fontWeight: 300 }}>
            From founder education to accelerated scaling, WyNcelerator supports you at every step.
          </p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p) => (
            <div key={p.title} className="liquid-glass rounded-2xl overflow-hidden flex flex-col">
              <div className="px-6 pt-6 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <span className="liquid-glass rounded-full px-3 py-0.5 text-xs font-medium text-white inline-block mb-3" style={barlow}>
                  {p.badge}
                </span>
                <h3 className="text-white text-base font-medium mb-1" style={barlow}>{p.title}</h3>
                <div className="text-white/40 text-xs" style={barlow}>{p.duration}</div>
              </div>
              <div className="px-6 py-4 flex-1 flex flex-col">
                <p className="text-white/60 text-sm leading-relaxed mb-4" style={{ ...barlow, fontWeight: 300 }}>{p.desc}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-white/70 text-sm" style={barlow}>
                      <CheckCircle size={13} className="text-white/40 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                {p.primary
                  ? <button className="liquid-glass-strong rounded-full px-5 py-2 text-white text-sm font-medium self-start hover:opacity-90 transition-opacity" style={barlow}>{p.cta} →</button>
                  : <button className="text-white/60 text-sm hover:text-white transition-colors self-start" style={barlow}>{p.cta} →</button>}
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-6xl mx-auto mt-16 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "3rem" }}>
          <p className="text-white/50 text-sm mb-6" style={barlow}>New to WyNcelerator? Start with the Mini Business Certificate Program.</p>
          <PrimaryBtn>Explore Certificate Program <ArrowUpRight size={15} /></PrimaryBtn>
        </div>
      </div>
    </section>
  );
}

/* ─── WHO WE SERVE ─── */
function WhoWeServe() {
  const personas = [
    { icon: Rocket, title: "Women Founders", desc: "Leading ventures with vision and determination. Supported by a community that understands your unique journey." },
    { icon: Lightbulb, title: "Youth Entrepreneurs", desc: "Bringing fresh ideas to market. Building the future with confidence and ambition. Under 35 and unstoppable." },
    { icon: Globe, title: "Newcomers & Diaspora", desc: "Bridging cultures and markets. Leveraging your international networks to build global ventures." },
    { icon: ArrowUp, title: "Early-Stage Startups", desc: "0–2 years in. Ready to validate, scale, and access capital. We support you through every milestone." },
  ];
  return (
    <section className="py-24 px-6 md:px-16 bg-black">
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <Badge>Who This Is For</Badge>
        <SectionHeading>Built for ambitious founders.</SectionHeading>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {personas.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="liquid-glass rounded-2xl p-6 text-center">
            <div className="liquid-glass-strong rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
              <Icon size={20} className="text-white" />
            </div>
            <h3 className="text-white text-lg mb-2" style={serif}>{title}</h3>
            <p className="text-white/60 text-sm leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>{desc}</p>
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto mt-10 text-center">
        <p className="text-white/40 text-sm mb-4" style={barlow}>Don't fit neatly into one category? That's even better.</p>
        <PrimaryBtn>Start Your Journey <ArrowUpRight size={15} /></PrimaryBtn>
      </div>
    </section>
  );
}

/* ─── LEADERSHIP ─── */
function Leadership() {
  const team = [
    { name: "Nursel Atar", title: "Founder & Chair", role: "35 years international law | CTBC WoN Founder", bio: "Legal powerhouse with deep expertise in cross-border transactions. The visionary behind WyNcelerator's mission to empower women founders globally.", initials: "NA" },
    { name: "Malcolm Wright", title: "Vice Chair", role: "Co-Founder Nobellum | Founder Wrightway Education", bio: "Partnership architect focused on international collaboration and accessible learning. Brings strategic business development to every ecosystem he builds.", initials: "MW" },
    { name: "Sedef Akinli Kocak, PhD", title: "Director", role: "AI Director, Vector Institute | Adjunct Prof., Ontario Tech", bio: "Canada's Top 25 Women in AI. AI researcher and workforce capacity builder bringing cutting-edge tech insight and responsible innovation leadership.", initials: "SK" },
    { name: "Bilge Isikdogan", title: "Director", role: "Educator | Strategic Consultant | Community Builder", bio: "Toronto-based consultant at the intersection of international business and community. Passionate about accessible pathways and Canada–Türkiye business ties.", initials: "BI" },
  ];
  return (
    <section className="relative overflow-hidden bg-black" style={{ paddingTop: 128, paddingBottom: 128 }}>
      <HlsVideo
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ filter: "saturate(0)" }}
      />
      <div className="absolute inset-0 bg-black/75 z-[1]" />
      <VideoFades />
      <div className="relative z-10 px-6 md:px-16">
        <div className="max-w-6xl mx-auto mb-16 text-center">
          <Badge>Leadership</Badge>
          <SectionHeading>The team behind the mission.</SectionHeading>
          <p className="mt-5 text-white/60 text-sm max-w-md mx-auto leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
            Founders, operators, and ecosystem builders committed to empowering the next generation.
          </p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(({ name, title, role, bio, initials }) => (
            <div key={name} className="liquid-glass rounded-2xl overflow-hidden">
              <div className="p-6 flex flex-col items-center text-center" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="liquid-glass-strong rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-xl" style={barlow}>{initials}</span>
                </div>
                <div className="text-white text-sm font-semibold" style={barlow}>{name}</div>
                <div className="text-white/50 text-xs mt-1" style={barlow}>{title}</div>
              </div>
              <div className="p-5">
                <p className="text-white/40 text-xs font-medium mb-2 uppercase tracking-wide" style={barlow}>{role}</p>
                <p className="text-white/60 text-sm leading-relaxed mb-4" style={{ ...barlow, fontWeight: 300 }}>{bio}</p>
                <a className="flex items-center gap-1.5 text-white/50 text-xs hover:text-white transition-colors cursor-pointer" style={barlow}>
                  <Linkedin size={12} /> LinkedIn
                </a>
              </div>
            </div>
          ))}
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
  return (
    <section className="py-24 px-6 md:px-16 bg-black">
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <Badge>Global Network</Badge>
        <SectionHeading>Partners & collaborators.</SectionHeading>
        <p className="mt-5 text-white/60 text-sm max-w-lg mx-auto leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
          We work with leading organizations across Canada and globally to support founder success.
        </p>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {partners.map(({ name, desc, abbr }) => (
          <div key={name} className="liquid-glass rounded-2xl p-6 flex gap-4 items-start">
            <div className="liquid-glass-strong rounded-xl w-12 h-12 flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-xs text-center leading-tight" style={barlow}>{abbr}</span>
            </div>
            <div>
              <h3 className="text-white text-sm font-semibold mb-1" style={barlow}>{name}</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-3" style={{ ...barlow, fontWeight: 300 }}>{desc}</p>
              <button className="text-white/50 text-xs hover:text-white transition-colors flex items-center gap-1" style={barlow}>
                Learn More <ArrowRight size={11} />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto mt-10 text-center">
        <p className="text-white/40 text-sm mb-5" style={barlow}>Interested in partnering with WyNcelerator?</p>
        <PrimaryBtn>Get in Touch <ArrowUpRight size={15} /></PrimaryBtn>
      </div>
    </section>
  );
}

/* ─── HOW IT WORKS ─── */
function HowItWorks() {
  const steps = [
    { num: "01", icon: FileText, title: "Apply", desc: "Tell us about your vision. We review applications and select founders committed to building sustainable, ambitious ventures." },
    { num: "02", icon: Users, title: "Join the Community", desc: "Connect with mentors, peers, and our ecosystem. Attend workshops, events, and gain exposure to the WyNcelerator network." },
    { num: "03", icon: Zap, title: "Build & Scale", desc: "Develop your business with structured support, strategic advisory, and access to capital. We're with you every step." },
    { num: "04", icon: TrendingUp, title: "Launch & Grow", desc: "Take your venture to market. Access investors, partnerships, and new markets. Your success is our mission." },
  ];
  return (
    <section className="relative overflow-hidden bg-black" style={{ paddingTop: 128, paddingBottom: 128 }}>
      <HlsVideo
        src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/70 z-[1]" />
      <VideoFades />
      <div className="relative z-10 px-6 md:px-16">
        <div className="max-w-6xl mx-auto mb-16 text-center">
          <Badge>Your Journey</Badge>
          <SectionHeading>Your path to growth.</SectionHeading>
          <p className="mt-5 text-white/60 text-sm max-w-md mx-auto leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
            From application to scaling, we support every milestone.
          </p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ num, icon: Icon, title, desc }) => (
            <div key={num} className="liquid-glass rounded-2xl p-6 text-center">
              <div className="liquid-glass-strong rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Icon size={20} className="text-white" />
              </div>
              <div className="text-white/30 text-xs font-medium tracking-widest mb-2 uppercase" style={barlow}>{num}</div>
              <h3 className="text-white text-lg mb-2" style={serif}>{title}</h3>
              <p className="text-white/60 text-sm leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>{desc}</p>
            </div>
          ))}
        </div>
        <div className="max-w-6xl mx-auto mt-12 flex items-center justify-center gap-4">
          <PrimaryBtn>Apply Now <ArrowUpRight size={15} /></PrimaryBtn>
          <button className="text-white/60 text-sm hover:text-white transition-colors" style={barlow}>Schedule a Call →</button>
        </div>
      </div>
    </section>
  );
}

/* ─── STATS ─── */
function Stats() {
  const stats = [
    { value: "200+", label: "Founders Supported" },
    { value: "6", label: "Program Pathways" },
    { value: "3+", label: "Countries Connected" },
    { value: "$2M+", label: "Capital Facilitated" },
  ];
  return (
    <section className="relative overflow-hidden bg-black py-24 px-6">
      <HlsVideo
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ filter: "saturate(0)" }}
      />
      <div className="absolute inset-0 bg-black/60 z-[1]" />
      <VideoFades />
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="liquid-glass rounded-3xl p-12 md:p-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.value}>
                <div className="text-white leading-none mb-2" style={{ ...serif, fontSize: "clamp(2.5rem,5vw,3.5rem)" }}>
                  {s.value}
                </div>
                <div className="text-white/60 text-sm" style={{ ...barlow, fontWeight: 300 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ─── */
function Testimonials() {
  const testimonials = [
    { quote: "WyNcelerator gave me more than education — it gave me a network. The mentorship from diaspora leaders who understand cross-border challenges was invaluable. In three months, I went from idea to investor-ready pitch.", name: "Aisha Khan", role: "Founder, TechStart Solutions" },
    { quote: "As a young female founder from Türkiye, I was unsure about entering the Canadian market. WyNcelerator's trade mission connected me with the right partners and investors. We're scaling faster than I imagined possible.", name: "Zeynep Ürün", role: "CEO, GlobalTech Ventures" },
    { quote: "The integrated support model — community, capital, mentorship — is what sets WyNcelerator apart. They didn't just teach us business; they believed in our vision when we doubted ourselves.", name: "Marcus Johnson", role: "Co-Founder, Innovation Labs" },
  ];
  return (
    <section className="py-24 px-6 md:px-16 bg-black">
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <Badge>Community Voices</Badge>
        <SectionHeading>Don't take our word for it.</SectionHeading>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.name} className="liquid-glass rounded-2xl p-8">
            <p className="text-white/80 text-sm leading-relaxed italic mb-6" style={{ ...barlow, fontWeight: 300 }}>
              "{t.quote}"
            </p>
            <div>
              <div className="text-white text-sm font-medium" style={barlow}>{t.name}</div>
              <div className="text-white/50 text-xs" style={{ ...barlow, fontWeight: 300 }}>{t.role}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto mt-10 text-center">
        <p className="text-white/40 text-sm mb-5" style={barlow}>Join 200+ founders building global ventures with WyNcelerator.</p>
        <PrimaryBtn>Become Part of Our Community <ArrowUpRight size={15} /></PrimaryBtn>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${q.replace(/\s+/g, "-").slice(0, 32)}`;
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "1.25rem 0" }}>
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id}
        className="w-full flex justify-between items-center bg-transparent border-0 cursor-pointer text-left p-0">
        <span className="text-white text-sm font-medium" style={barlow}>{q}</span>
        <span aria-hidden className="text-white/40 ml-3 shrink-0">
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      <div id={id} role="region" style={{ overflow: "hidden", maxHeight: open ? 400 : 0, opacity: open ? 1 : 0, transition: "max-height 0.28s ease, opacity 0.2s ease" }}>
        <p className="text-white/60 text-sm leading-relaxed mt-3" style={{ ...barlow, fontWeight: 300, maxWidth: "92%" }}>{a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  const faqs = [
    { q: "Who can apply to WyNcelerator?", a: "We welcome women founders, youth entrepreneurs (under 35), early-stage startups (0-2 years), newcomers, diaspora entrepreneurs, and international founders entering the Canadian market." },
    { q: "What's the cost to participate in programs?", a: "The Mini Business Certificate Program has a program fee (details available upon inquiry). The Accelerator Program, mentorship matching, and community access are offered on flexible terms." },
    { q: "How long does each program take?", a: "The Mini Certificate is 9-12 weeks (hybrid). The Accelerator is 3-6 months. Mentorship, capital access, and community are ongoing." },
    { q: "What if I'm not based in Canada?", a: "Perfect. WyNcelerator is a cross-border platform. Most programs are hybrid or fully virtual, with optional in-person Toronto immersion." },
    { q: "Do you take equity in founder companies?", a: "No. WyNcelerator programs are equity-free. We support your venture without claiming ownership. You build what's yours." },
    { q: "How do I apply?", a: "Fill out the application form on our Apply page. We review on a rolling basis with quarterly cohort launches. You'll hear back within 2-3 weeks." },
    { q: "Can I participate in multiple programs?", a: "Absolutely. Many founders start with the Mini Certificate then transition into the Accelerator, while simultaneously joining the Mentorship Network." },
    { q: "What happens after my program ends?", a: "You remain part of the WyNcelerator community forever. Access to networks, events, capital opportunities, and peer support continues." },
  ];
  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <Badge>FAQ</Badge>
          <SectionHeading>Questions? We're here.</SectionHeading>
        </div>
        <div className="liquid-glass rounded-2xl px-8 py-2">
          {faqs.map(({ q, a }) => <FAQItem key={q} q={q} a={a} />)}
        </div>
        <div className="mt-10 flex items-center justify-center gap-4">
          <PrimaryBtn>Contact Us</PrimaryBtn>
          <button className="text-white/60 text-sm hover:text-white transition-colors" style={barlow}>Schedule a Call →</button>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA FOOTER ─── */
function CTAFooter() {
  return (
    <section className="relative overflow-hidden bg-black pb-0">
      <HlsVideo
        src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/65 z-[1]" />
      <VideoFades />
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-32">
        <h2 className="text-white tracking-tight leading-[0.9] mb-6"
          style={{ ...serif, fontSize: "clamp(2.5rem,6vw,5rem)" }}>
          Your next chapter starts here.
        </h2>
        <p className="text-white/60 text-base mb-10 max-w-md leading-relaxed"
          style={{ ...barlow, fontWeight: 300 }}>
          Join a community of ambitious women and youth founders building global ventures. Get mentorship, access capital, and scale internationally.
        </p>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <PrimaryBtn>Apply Now <ArrowUpRight size={16} /></PrimaryBtn>
          <WhiteBtn>Schedule a Free Call</WhiteBtn>
        </div>
        <p className="text-white/30 text-sm mt-8" style={barlow}>
          Curious? <a className="text-white/50 hover:text-white transition-colors cursor-pointer">Explore Programs →</a>
        </p>
      </div>
      {/* Footer bar */}
      <div className="relative z-10 mt-16 pt-6 px-6 pb-6 flex items-center justify-between flex-wrap gap-3"
        style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <div className="flex items-center gap-2">
          <Globe size={14} className="text-white/40" />
          <span className="text-white/40 text-xs" style={barlow}>WyNcelerator</span>
        </div>
        <span className="text-white/30 text-xs" style={barlow}>© 2026 WyNcelerator. All rights reserved.</span>
        <div className="flex items-center gap-4">
          {[Linkedin, Twitter, Instagram].map((Icon, i) => (
            <a key={i} className="text-white/40 hover:text-white/70 transition-colors cursor-pointer"><Icon size={14} /></a>
          ))}
          {["Privacy", "Terms", "Contact"].map((link) => (
            <button key={link} className="text-white/40 text-xs hover:text-white/70 transition-colors" style={barlow}>{link}</button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── ROOT ─── */
export function WyNcelerator() {
  return (
    <div className="bg-black overflow-x-hidden" style={{ overflowY: "auto" }}>
      <Nav />
      <Hero />
      <ValueProposition />
      <Programs />
      <WhoWeServe />
      <Leadership />
      <Partners />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <FAQ />
      <CTAFooter />
    </div>
  );
}
