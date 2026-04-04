import type { ElementType } from "react";
import { motion } from "framer-motion";
import {
  Globe, Globe2, Wifi, ArrowUpRight, Target, Eye, Heart, Users, Zap, Shield,
  Linkedin, ArrowRight, Award, TrendingUp,
} from "lucide-react";
import { HlsVideo } from "@/components/HlsVideo";
import nurselPhoto from "@assets/Nursel_Atar_Headshot_1775165927155.jpeg";
import malcolmPhoto from "@assets/Malcolm_crop_1775165927154.jpg";
import sedefPhoto from "@assets/Sedef_A_Headshot_1775165927156.jpeg";
import bilgePhoto from "@assets/Bilge-OTBX_Buzz_1775165927156.jpg";

const serif = { fontFamily: "'Instrument Serif', serif", fontStyle: "italic" as const };
const barlow = { fontFamily: "'Barlow', sans-serif" };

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

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white inline-block mb-4" style={barlow}>
      {children}
    </span>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-[0.9]" style={serif}>
      {children}
    </h2>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-black" style={{ minHeight: 780 }}>
      <img
        src="/team/IMG_4011.jpg"
        alt="WyNcelerator team at BDC atrium"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ filter: "saturate(0.08) brightness(0.6)" }}
      />
      <div className="absolute inset-0 bg-black/55 z-[1]" />
      <VideoFades />
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 min-h-[780px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full flex items-center gap-2 px-3 py-1.5 mb-8 text-sm" style={barlow}
        >
          <span className="bg-white text-black rounded-full px-2 py-0.5 text-xs font-medium">About</span>
          <span className="text-white/80">Our mission, story, and values</span>
        </motion.div>

        <h1 className="text-white tracking-[-3px] leading-[0.88] mb-6"
          style={{ ...serif, fontSize: "clamp(52px,7vw,88px)", maxWidth: 840 }}>
          More than an accelerator.<br />A movement.
        </h1>

        <motion.p
          initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-white/60 text-base max-w-xl leading-relaxed mb-10"
          style={{ ...barlow, fontWeight: 300 }}
        >
          WyNcelerator exists to close the gap between ambition and opportunity — for women founders, youth entrepreneurs, newcomers, and diaspora builders. We don't just educate. We open doors.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1 }}
          className="flex items-center gap-4 flex-wrap justify-center"
        >
          <button className="liquid-glass-strong rounded-full flex items-center gap-2 px-6 py-3 text-white text-sm font-medium hover:opacity-90 transition-opacity" style={barlow}>
            Meet the Team <ArrowUpRight size={16} />
          </button>
          <button className="text-white/60 text-sm hover:text-white transition-colors" style={{ ...barlow, fontWeight: 300 }}>
            Read Our Story →
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function MissionVision() {
  return (
    <section className="py-24 px-6 md:px-16 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="liquid-glass rounded-2xl p-10">
            <div className="liquid-glass-strong rounded-full w-12 h-12 flex items-center justify-center mb-6">
              <Target size={20} className="text-white" />
            </div>
            <div className="text-white/40 text-xs font-medium tracking-widest uppercase mb-3" style={barlow}>Our Mission</div>
            <h3 className="text-white mb-4" style={{ ...serif, fontSize: "clamp(1.6rem,3vw,2.5rem)" }}>
              Empower. Connect. Launch.
            </h3>
            <p className="text-white/60 text-sm leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
              WyNcelerator empowers women and youth entrepreneurs — including newcomers and diaspora — to build sustainable, internationally competitive ventures through education, mentorship, capital access, and cross-border network development. We are Canada's cross-border accelerator for the ambitious.
            </p>
          </div>

          <div className="liquid-glass rounded-2xl p-10">
            <div className="liquid-glass-strong rounded-full w-12 h-12 flex items-center justify-center mb-6">
              <Eye size={20} className="text-white" />
            </div>
            <div className="text-white/40 text-xs font-medium tracking-widest uppercase mb-3" style={barlow}>Our Vision</div>
            <h3 className="text-white mb-4" style={{ ...serif, fontSize: "clamp(1.6rem,3vw,2.5rem)" }}>
              A world without borders for founders.
            </h3>
            <p className="text-white/60 text-sm leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
              A world where geography, gender, background, and access to capital are no longer barriers to building world-class ventures. Where every ambitious founder — regardless of where they start — has a pathway to global markets, meaningful partnerships, and sustainable growth.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <blockquote className="text-white/40 text-xl max-w-2xl mx-auto leading-relaxed" style={serif}>
            "We believe the most powerful thing we can do is give a founder the right door at the right time."
          </blockquote>
          <div className="text-white/30 text-sm mt-4" style={barlow}>— Nursel Atar, Founder &amp; Chair</div>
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
    <section className="relative overflow-hidden bg-black" style={{ paddingTop: 128, paddingBottom: 128 }}>
      <HlsVideo
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ filter: "saturate(0)" }}
      />
      <div className="absolute inset-0 z-[1]" style={{ background: "rgba(0,0,0,0.78)" }} />
      <VideoFades />
      <div className="relative z-10 px-6 md:px-16">
        <div className="max-w-6xl mx-auto mb-16 text-center">
          <Badge>Our Story</Badge>
          <SectionHeading>Built from conviction, not convention.</SectionHeading>
          <p className="mt-5 text-white/60 text-sm max-w-lg mx-auto leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
            WyNcelerator didn't begin as a business plan. It began as a belief that the right connection, at the right moment, changes everything.
          </p>
        </div>
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-[72px] top-6 bottom-6 w-px bg-white/10 hidden md:block" />
          <div className="flex flex-col gap-6">
            {timeline.map(({ year, title, desc }) => (
              <div key={year} className="flex items-start gap-6">
                <div className="liquid-glass rounded-full px-3 py-1.5 shrink-0 min-w-[58px] text-center" style={{ marginTop: 2 }}>
                  <span className="text-white text-xs font-semibold" style={barlow}>{year}</span>
                </div>
                <div className="liquid-glass rounded-2xl p-6 flex-1">
                  <h4 className="text-white text-base mb-1.5" style={serif}>{title}</h4>
                  <p className="text-white/60 text-sm leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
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
    <section className="py-24 px-6 md:px-16 bg-black">
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <Badge>What We Stand For</Badge>
        <SectionHeading>Values that guide every decision.</SectionHeading>
        <p className="mt-5 text-white/60 text-sm max-w-lg mx-auto leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
          These aren't aspirational words on a wall. They're the principles we use to decide who we support, how we work, and what success looks like.
        </p>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {values.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="liquid-glass rounded-2xl p-7">
            <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center mb-4">
              <Icon size={18} className="text-white" />
            </div>
            <h3 className="text-white text-lg mb-2" style={serif}>{title}</h3>
            <p className="text-white/60 text-sm leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>{desc}</p>
          </div>
        ))}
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
    <section className="py-16 px-6 md:px-16 bg-black overflow-hidden">
      <div className="max-w-6xl mx-auto mb-10 text-center">
        <Badge>Cohort in Action</Badge>
        <SectionHeading>Where the work happens.</SectionHeading>
        <p className="mt-4 text-white/50 text-sm max-w-md mx-auto leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
          Workshops, masterclasses, and events that turn founders into builders.
        </p>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {photos.map((photo, i) => (
          <div key={i} className="rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full h-full object-cover"
              style={{ filter: "saturate(0.1) brightness(0.75)" }}
            />
          </div>
        ))}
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
    <section className="relative overflow-hidden bg-black py-28 px-6">
      <HlsVideo
        src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/65 z-[1]" />
      <VideoFades />
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <Badge>Our Impact</Badge>
          <SectionHeading>The numbers speak for themselves.</SectionHeading>
        </div>
        <div className="liquid-glass rounded-3xl p-12 md:p-16">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-10 text-center">
            {stats.map((s) => (
              <div key={s.value}>
                <div className="text-white leading-none mb-2" style={{ ...serif, fontSize: "clamp(2.2rem,4.5vw,3.5rem)" }}>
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

function GlobalPresence() {
  const regions: { flag: string | ElementType; country: string; role: string; desc: string }[] = [
    { flag: "🇨🇦", country: "Canada", role: "Headquarters", desc: "Toronto-based operations, DMZ partnership, and the heart of our founder community. Canada is the anchor." },
    { flag: "🇹🇷", country: "Türkiye", role: "Strategic Partner", desc: "Annual trade missions, government relations through the Turkish Consulate, and a pipeline of ambitious founders entering Canada." },
    { flag: Globe2, country: "Global Diaspora", role: "Distributed Network", desc: "Founders and mentors connected across time zones. The diaspora is our greatest asset — bringing cultural intelligence and global reach." },
    { flag: Wifi, country: "Virtual First", role: "Borderless Programs", desc: "Hybrid and fully virtual programming means any founder, anywhere, can access WyNcelerator's ecosystem and community." },
  ];
  return (
    <section className="py-24 px-6 md:px-16 bg-black">
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <Badge>Where We Operate</Badge>
        <SectionHeading>Cross-border, by design.</SectionHeading>
        <p className="mt-5 text-white/60 text-sm max-w-lg mx-auto leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
          WyNcelerator is rooted in Canada but built for the world. Our programs, networks, and partnerships span borders.
        </p>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {regions.map(({ flag: FlagOrIcon, country, role, desc }) => (
          <div key={country} className="liquid-glass rounded-2xl p-7 text-center">
            <div className="flex items-center justify-center mb-4">
              {typeof FlagOrIcon === "string" ? (
                <span style={{ fontSize: "2.5rem", lineHeight: 1 }}>{FlagOrIcon}</span>
              ) : (
                <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 52, height: 52, borderRadius: 12, background: "rgba(198,167,92,0.12)" }}>
                  <FlagOrIcon size={26} style={{ color: "#C6A75C" }} />
                </div>
              )}
            </div>
            <h3 className="text-white text-lg mb-1" style={serif}>{country}</h3>
            <div className="text-white/40 text-xs font-medium tracking-wide uppercase mb-3" style={barlow}>{role}</div>
            <p className="text-white/60 text-sm leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>{desc}</p>
          </div>
        ))}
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
    <section id="leadership" className="relative overflow-hidden bg-black" style={{ paddingTop: 128, paddingBottom: 128 }}>
      <HlsVideo
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ filter: "saturate(0)" }}
      />
      <div className="absolute inset-0 bg-black/80 z-[1]" />
      <VideoFades />
      <div className="relative z-10 px-6 md:px-16">
        <div className="max-w-6xl mx-auto mb-16 text-center">
          <Badge>Leadership</Badge>
          <SectionHeading>The people behind the mission.</SectionHeading>
          <p className="mt-5 text-white/60 text-sm max-w-md mx-auto leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
            Lawyers, educators, AI researchers, and business builders — united by a belief that founders deserve better.
          </p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {team.map(({ name, title, role, bio, photo }) => (
            <div key={name} className="liquid-glass rounded-2xl overflow-hidden">
              <div className="p-7 flex flex-col items-center text-center" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="rounded-full w-20 h-20 overflow-hidden mb-4 ring-1 ring-white/20">
                  <img src={photo} alt={name} className="w-full h-full object-cover object-top" />
                </div>
                <div className="text-white text-sm font-semibold mb-0.5" style={barlow}>{name}</div>
                <div className="text-white/50 text-xs" style={barlow}>{title}</div>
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
        <div className="max-w-6xl mx-auto">
          <div className="liquid-glass rounded-2xl p-8 text-center">
            <TrendingUp size={28} className="text-white/30 mx-auto mb-4" />
            <h3 className="text-white text-xl mb-3" style={serif}>Advisory &amp; Extended Team</h3>
            <p className="text-white/60 text-sm max-w-2xl mx-auto leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
              WyNcelerator is supported by an extended network of advisors, mentors, and ecosystem partners from law, technology, finance, and education. Together we bring 100+ years of combined experience to the founders we serve.
            </p>
            <button className="mt-6 liquid-glass-strong rounded-full px-5 py-2.5 text-white text-sm font-medium hover:opacity-90 transition-opacity" style={barlow}>
              Join Our Mentor Network <ArrowRight size={13} className="inline ml-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const partners = ["CTBC Women's Network", "Legisterra", "Nobellum", "Vector Institute", "DMZ", "Turkish Consulate"];
  return (
    <section id="partners" className="py-24 px-6 md:px-16 bg-black">
      <div className="max-w-6xl mx-auto text-center">
        <Badge>Our Ecosystem</Badge>
        <SectionHeading>Backed by the best.</SectionHeading>
        <p className="mt-5 text-white/60 text-sm max-w-lg mx-auto leading-relaxed mb-12" style={{ ...barlow, fontWeight: 300 }}>
          Our partners are leaders in innovation, education, law, and ecosystem development across Canada and globally.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {partners.map((p) => (
            <div key={p} className="liquid-glass rounded-full px-6 py-3">
              <span className="text-white text-sm" style={barlow}>{p}</span>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <button className="text-white/50 text-sm hover:text-white transition-colors" style={barlow}>
            Interested in partnering? Get in touch →
          </button>
        </div>
      </div>
    </section>
  );
}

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
        <h2 className="text-white tracking-tight leading-[0.9] mb-6" style={{ ...serif, fontSize: "clamp(2.5rem,6vw,5rem)" }}>
          Ready to build your future?
        </h2>
        <p className="text-white/60 text-base mb-10 max-w-md leading-relaxed" style={{ ...barlow, fontWeight: 300 }}>
          Join a community of ambitious founders building global ventures with WyNcelerator's support, network, and capital access.
        </p>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <button className="liquid-glass-strong rounded-full flex items-center gap-2 px-7 py-3.5 text-white text-sm font-medium hover:opacity-90 transition-opacity" style={barlow}>
            Apply Now <ArrowUpRight size={16} />
          </button>
          <button className="bg-white text-black rounded-full px-7 py-3.5 text-sm font-medium hover:bg-white/90 transition-colors" style={barlow}>
            Explore Programs
          </button>
        </div>
      </div>
      <div className="relative z-10 mt-4 pt-6 px-6 pb-6 flex items-center justify-between flex-wrap gap-3"
        style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <div className="flex items-center gap-2">
          <Globe size={14} className="text-white/40" />
          <span className="text-white/40 text-xs" style={barlow}>WyNcelerator</span>
        </div>
        <span className="text-white/30 text-xs" style={barlow}>© 2026 WyNcelerator. All rights reserved.</span>
        <div className="flex items-center gap-4">
          {["Privacy", "Terms", "Contact"].map((link) => (
            <button key={link} className="text-white/40 text-xs hover:text-white/70 transition-colors" style={barlow}>{link}</button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <div className="bg-black overflow-x-hidden">
      <Hero />
      <MissionVision />
      <OurStory />
      <Values />
      <CohortPhotoStrip />
      <Impact />
      <GlobalPresence />
      <Leadership />
      <Partners />
      <CTAFooter />
    </div>
  );
}
