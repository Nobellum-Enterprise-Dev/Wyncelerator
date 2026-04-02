import { useEffect, useRef, memo, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Play, Zap, Palette, BarChart3, Shield } from "lucide-react";

/* ─── HLS Video Component ─── */
interface HlsVideoProps {
  src: string;
  className?: string;
  style?: React.CSSProperties;
  poster?: string;
}

const HlsVideo = memo(function HlsVideo({ src, className, style, poster }: HlsVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let hls: import("hls.js").default | null = null;

    const init = async () => {
      const Hls = (await import("hls.js")).default;
      const video = videoRef.current;
      if (!video) return;

      if (Hls.isSupported()) {
        hls = new Hls({ enableWorker: false });
        hls.loadSource(src);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(() => {});
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = src;
        video.addEventListener("loadedmetadata", () => {
          video.play().catch(() => {});
        });
      }
    };

    init();
    return () => {
      if (hls) { hls.destroy(); hls = null; }
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      style={style}
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
    />
  );
});

/* ─── BlurText Component ─── */
function BlurText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const words = text.split(" ");

  return (
    <span ref={ref} className={className} style={{ display: "inline" }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{
            duration: 0.7,
            delay: i * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: "inline-block", marginRight: "0.28em" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/* ─── Section Badge ─── */
function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white inline-block mb-4"
      style={{ fontFamily: "'Barlow', sans-serif" }}
    >
      {children}
    </span>
  );
}

/* ─── Section Heading ─── */
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-[0.9]"
      style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
    >
      {children}
    </h2>
  );
}

/* ─── Video Fade Overlay ─── */
function VideoFades() {
  return (
    <>
      <div
        className="absolute top-0 left-0 right-0 z-[1] pointer-events-none"
        style={{ height: 200, background: "linear-gradient(to bottom, #000, transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 z-[1] pointer-events-none"
        style={{ height: 200, background: "linear-gradient(to top, #000, transparent)" }}
      />
    </>
  );
}

/* ─── Navbar ─── */
function Navbar() {
  return (
    <nav
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2 flex items-center gap-6 px-4 py-2 rounded-full"
      style={{ width: "calc(100% - 48px)", maxWidth: 900 }}
    >
      <img
        src="/__mockup/images/logo-placeholder.png"
        width={48}
        height={48}
        alt="Studio"
        className="rounded-full bg-white/10 shrink-0"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
      <div
        className="liquid-glass rounded-full flex items-center gap-1 px-3 py-2 flex-1 justify-between"
      >
        <div className="flex items-center gap-1">
          {["Home", "Services", "Work", "Process", "Pricing"].map((link) => (
            <button
              key={link}
              className="px-3.5 py-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors rounded-full"
              style={{ fontFamily: "'Barlow', sans-serif" }}
            >
              {link}
            </button>
          ))}
        </div>
        <button
          className="flex items-center gap-1.5 bg-white text-black rounded-full px-4 py-1.5 text-sm font-medium hover:bg-white/90 transition-colors"
          style={{ fontFamily: "'Barlow', sans-serif" }}
        >
          Get Started
          <ArrowUpRight size={14} />
        </button>
      </div>
    </nav>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-black"
      style={{ height: 1000 }}
    >
      <video
        className="absolute w-full h-auto object-contain z-0"
        style={{ top: "20%" }}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/5 z-0" />
      <div
        className="absolute bottom-0 left-0 right-0 z-[1] pointer-events-none"
        style={{ height: 300, background: "linear-gradient(to bottom, transparent, #000)" }}
      />

      <div
        className="relative z-10 flex flex-col items-center justify-start text-center px-6"
        style={{ paddingTop: 150 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full flex items-center gap-2 px-3 py-1.5 mb-8 text-sm"
          style={{ fontFamily: "'Barlow', sans-serif" }}
        >
          <span className="bg-white text-black rounded-full px-2 py-0.5 text-xs font-medium">New</span>
          <span className="text-white/80">Introducing AI-powered web design.</span>
        </motion.div>

        <h1
          className="text-6xl md:text-7xl text-white tracking-[-4px] leading-[0.8]"
          style={{
            fontSize: "clamp(52px, 7vw, 88px)",
            fontFamily: "'Instrument Serif', serif",
            fontStyle: "italic",
          }}
        >
          <BlurText text="The Website Your Brand Deserves" />
        </h1>

        <motion.p
          initial={{ opacity: 0, filter: "blur(8px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 text-white/60 text-base max-w-md leading-relaxed"
          style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
        >
          Stunning design. Blazing performance. Built by AI, refined by experts.
          This is web design, wildly reimagined.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex items-center gap-4 mt-10"
        >
          <button
            className="liquid-glass-strong rounded-full flex items-center gap-2 px-6 py-3 text-white text-sm font-medium hover:opacity-90 transition-opacity"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            Get Started
            <ArrowUpRight size={16} />
          </button>
          <button
            className="flex items-center gap-2 text-white/70 text-sm hover:text-white transition-colors"
            style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
          >
            <Play size={14} className="text-white/50" />
            Watch the Film
          </button>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Partners Bar ─── */
function PartnersBar() {
  const partners = ["Stripe", "Vercel", "Linear", "Notion", "Figma"];
  return (
    <section className="py-20 px-6 text-center bg-black">
      <span
        className="liquid-glass rounded-full px-4 py-1.5 text-xs font-medium text-white/70 inline-block mb-8"
        style={{ fontFamily: "'Barlow', sans-serif" }}
      >
        Trusted by the teams behind
      </span>
      <div className="flex items-center justify-center gap-12 flex-wrap">
        {partners.map((p) => (
          <span
            key={p}
            className="text-2xl md:text-3xl text-white"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
          >
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ─── Start / How It Works Section ─── */
function HowItWorks() {
  return (
    <section
      className="relative overflow-hidden bg-black"
      style={{ minHeight: 700, paddingTop: 128, paddingBottom: 128 }}
    >
      <HlsVideo
        src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/60 z-[1]" />
      <VideoFades />
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 min-h-[500px]">
        <Badge>How It Works</Badge>
        <SectionHeading>You dream it. We ship it.</SectionHeading>
        <p
          className="mt-5 text-white/60 text-sm max-w-md leading-relaxed mt-6"
          style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
        >
          Share your vision. Our AI handles the rest—wireframes, design, code, launch.
          All in days, not quarters.
        </p>
        <button
          className="liquid-glass-strong rounded-full flex items-center gap-2 px-6 py-3 text-white text-sm font-medium mt-8 hover:opacity-90 transition-opacity"
          style={{ fontFamily: "'Barlow', sans-serif" }}
        >
          Get Started
          <ArrowUpRight size={16} />
        </button>
      </div>
    </section>
  );
}

/* ─── Features Chess ─── */
function FeaturesChess() {
  const rows = [
    {
      reverse: false,
      h3: "Designed to convert. Built to perform.",
      p: "Every pixel is intentional. Our AI studies what works across thousands of top sites—then builds yours to outperform them all.",
      cta: "Learn more",
    },
    {
      reverse: true,
      h3: "It gets smarter. Automatically.",
      p: "Your site evolves on its own. AI monitors every click, scroll, and conversion—then optimizes in real time. No manual updates. Ever.",
      cta: "See how it works",
    },
  ];

  return (
    <section className="py-24 px-6 md:px-16 lg:px-24 bg-black">
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <Badge>Capabilities</Badge>
        <SectionHeading>Pro features. Zero complexity.</SectionHeading>
      </div>
      <div className="max-w-6xl mx-auto flex flex-col gap-24">
        {rows.map((row, i) => (
          <div
            key={i}
            className={`flex flex-col lg:flex-row items-center gap-12 ${row.reverse ? "lg:flex-row-reverse" : ""}`}
          >
            <div className="flex-1">
              <h3
                className="text-2xl md:text-3xl text-white leading-[1.1] mb-4"
                style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
              >
                {row.h3}
              </h3>
              <p
                className="text-white/60 text-sm leading-relaxed mb-6"
                style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
              >
                {row.p}
              </p>
              <button
                className="liquid-glass-strong rounded-full px-5 py-2.5 text-white text-sm font-medium hover:opacity-90 transition-opacity"
                style={{ fontFamily: "'Barlow', sans-serif" }}
              >
                {row.cta}
              </button>
            </div>
            <div className="flex-1">
              <div
                className="liquid-glass rounded-2xl overflow-hidden"
                style={{ aspectRatio: "16/10", background: "rgba(255,255,255,0.04)" }}
              >
                <div className="w-full h-full flex items-center justify-center text-white/20 text-sm" style={{ fontFamily: "'Barlow', sans-serif" }}>
                  Feature preview
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Features Grid ─── */
function FeaturesGrid() {
  const cards = [
    { icon: Zap, title: "Days, Not Months", desc: "Concept to launch at a pace that redefines fast." },
    { icon: Palette, title: "Obsessively Crafted", desc: "Every detail considered. Every element refined." },
    { icon: BarChart3, title: "Built to Convert", desc: "Layouts informed by data. Decisions backed by performance." },
    { icon: Shield, title: "Secure by Default", desc: "Enterprise-grade protection comes standard." },
  ];

  return (
    <section className="py-24 px-6 md:px-16 lg:px-24 bg-black">
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <Badge>Why Us</Badge>
        <SectionHeading>The difference is everything.</SectionHeading>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="liquid-glass rounded-2xl p-6">
              <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center mb-4">
                <Icon size={18} className="text-white" />
              </div>
              <h3
                className="text-lg text-white mb-2"
                style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
              >
                {card.title}
              </h3>
              <p
                className="text-white/60 text-sm leading-relaxed"
                style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
              >
                {card.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ─── Stats Section ─── */
function StatsSection() {
  const stats = [
    { value: "200+", label: "Sites launched" },
    { value: "98%", label: "Client satisfaction" },
    { value: "3.2x", label: "More conversions" },
    { value: "5 days", label: "Average delivery" },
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
                <div
                  className="text-4xl md:text-5xl lg:text-6xl text-white leading-none mb-2"
                  style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
                >
                  {s.value}
                </div>
                <div
                  className="text-white/60 text-sm"
                  style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
function Testimonials() {
  const testimonials = [
    {
      quote: "A complete rebuild in five days. I've never seen anything move that fast without sacrificing quality. It just works.",
      name: "Sarah Chen",
      role: "CEO, Luminary",
    },
    {
      quote: "Conversions up 4x in the first month. We didn't change our offer — just the site. The results speak for themselves.",
      name: "Marcus Webb",
      role: "Head of Growth, Arcline",
    },
    {
      quote: "They didn't just design our site — they understood our brand before we fully did. The result is something we're proud to show.",
      name: "Elena Voss",
      role: "Brand Director, Helix",
    },
  ];

  return (
    <section className="py-24 px-6 md:px-16 lg:px-24 bg-black">
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <Badge>What They Say</Badge>
        <SectionHeading>Don't take our word for it.</SectionHeading>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.name} className="liquid-glass rounded-2xl p-8">
            <p
              className="text-white/80 text-sm leading-relaxed italic mb-6"
              style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
            >
              "{t.quote}"
            </p>
            <div>
              <div
                className="text-white text-sm font-medium"
                style={{ fontFamily: "'Barlow', sans-serif" }}
              >
                {t.name}
              </div>
              <div
                className="text-white/50 text-xs"
                style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
              >
                {t.role}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── CTA Footer ─── */
function CTAFooter() {
  return (
    <section className="relative overflow-hidden bg-black pb-0">
      <HlsVideo
        src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 bg-black/60 z-[1]" />
      <VideoFades />
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-32">
        <h2
          className="text-5xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[0.9] mb-6"
          style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
        >
          Your next website starts here.
        </h2>
        <p
          className="text-white/60 text-base mb-10 max-w-md leading-relaxed"
          style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
        >
          Book a free strategy call. See what AI-powered design can do.
        </p>
        <div className="flex items-center gap-4">
          <button
            className="liquid-glass-strong rounded-full px-7 py-3.5 text-white text-sm font-medium hover:opacity-90 transition-opacity"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            Book a Call
          </button>
          <button
            className="bg-white text-black rounded-full px-7 py-3.5 text-sm font-medium hover:bg-white/90 transition-colors"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            View Pricing
          </button>
        </div>
      </div>
      <div
        className="relative z-10 mt-32 pt-8 px-6 pb-8 flex items-center justify-between"
        style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
      >
        <span
          className="text-white/40 text-xs"
          style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
        >
          © 2026 Studio
        </span>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Contact"].map((link) => (
            <button
              key={link}
              className="text-white/40 text-xs hover:text-white/70 transition-colors"
              style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300 }}
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Root Component ─── */
export function AgencyLanding() {
  return (
    <div className="bg-black overflow-x-hidden" style={{ overflowY: "auto" }}>
      <Navbar />
      <HeroSection />
      <PartnersBar />
      <HowItWorks />
      <FeaturesChess />
      <FeaturesGrid />
      <StatsSection />
      <Testimonials />
      <CTAFooter />
    </div>
  );
}
