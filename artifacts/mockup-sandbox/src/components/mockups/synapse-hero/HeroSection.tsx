import { useEffect, useRef, memo } from "react";
import { motion } from "framer-motion";

const VideoPlayer = memo(function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let hls: import("hls.js").default | null = null;
    const src = "https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8";

    const initPlayer = async () => {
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

    initPlayer();

    return () => {
      if (hls) {
        hls.destroy();
        hls = null;
      }
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="w-full h-full object-cover"
      autoPlay
      muted
      loop
      playsInline
    />
  );
});

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.13 },
  }),
};

const IntegrationIcon = ({ label, icon }: { label: string; icon: React.ReactNode }) => (
  <motion.div
    variants={fadeUp}
    custom={0}
    className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white/80"
    style={{
      background: "rgba(255,255,255,0.06)",
      border: "1px solid rgba(255,255,255,0.12)",
      backdropFilter: "blur(12px)",
    }}
  >
    {icon}
    {label}
  </motion.div>
);

const VercelIcon = () => (
  <svg width="16" height="16" viewBox="0 0 76 65" fill="white" aria-label="Vercel">
    <path d="M37.59.25l36.95 64H.64L37.59.25z" />
  </svg>
);

const FigmaIcon = () => (
  <svg width="14" height="20" viewBox="0 0 38 57" fill="none" aria-label="Figma">
    <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1ABCFE" />
    <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5A9.5 9.5 0 1 1 0 47.5z" fill="#0ACF83" />
    <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
  </svg>
);

const SlackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 54 54" fill="none" aria-label="Slack">
    <path d="M19.7 33.4a4.4 4.4 0 1 1-4.4-4.4h4.4v4.4z" fill="#E01E5A" />
    <path d="M22 33.4a4.4 4.4 0 0 1 8.8 0v11a4.4 4.4 0 0 1-8.8 0v-11z" fill="#E01E5A" />
    <path d="M26.4 19.7a4.4 4.4 0 1 1 4.4-4.4v4.4h-4.4z" fill="#36C5F0" />
    <path d="M26.4 22a4.4 4.4 0 0 1 0 8.8H15.5a4.4 4.4 0 0 1 0-8.8h10.9z" fill="#36C5F0" />
    <path d="M40.1 26.4a4.4 4.4 0 1 1 4.4 4.4h-4.4v-4.4z" fill="#2EB67D" />
    <path d="M37.8 26.4a4.4 4.4 0 0 1-8.8 0V15.5a4.4 4.4 0 0 1 8.8 0v10.9z" fill="#2EB67D" />
    <path d="M33.4 40.1a4.4 4.4 0 1 1-4.4 4.4v-4.4h4.4z" fill="#ECB22E" />
    <path d="M33.4 37.8a4.4 4.4 0 0 1 0-8.8h10.9a4.4 4.4 0 0 1 0 8.8H33.4z" fill="#ECB22E" />
  </svg>
);

const LogoMark = ({ color = "white" }: { color?: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="10" stroke={color} strokeWidth="1.5" />
    <path d="M7 11 Q11 5 15 11 Q11 17 7 11Z" fill={color} opacity="0.7" />
  </svg>
);

const PlaceholderLogo = ({ name }: { name: string }) => (
  <div className="flex items-center gap-2 opacity-40 grayscale">
    <div className="w-6 h-6 rounded-full bg-white/30 flex items-center justify-center">
      <div className="w-3 h-3 rounded-sm bg-white/60" />
    </div>
    <span className="text-white/70 text-sm font-medium tracking-wide">{name}</span>
  </div>
);

const marqueeLogos = [
  "Stripe", "Linear", "Notion", "GitHub", "Figma", "Vercel",
  "Slack", "Jira", "Salesforce", "HubSpot", "Datadog", "AWS",
];

export function HeroSection() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden" style={{ background: "#000000" }}>
      {/* Fixed Navbar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
        style={{
          background: "rgba(0,0,0,0.55)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-white font-medium tracking-tight text-lg">Synapse</span>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {/* Features - active */}
          <div className="relative px-4 py-1.5">
            <span
              className="text-white text-sm font-medium"
              style={{ background: "linear-gradient(90deg,#fff,#a3a3a3)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              Features
            </span>
            <div
              className="absolute bottom-0 left-4 right-4 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)" }}
            />
          </div>
          <NavLink>Insights</NavLink>
          <NavLink>About</NavLink>
          <span className="px-4 py-1.5 text-sm text-white/30 line-through cursor-default select-none">
            Case Studies
          </span>
          <NavLink>Contact</NavLink>
        </div>

        {/* CTA */}
        <button
          className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:opacity-90"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(200,200,200,0.85))",
            color: "#000",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.15), 0 4px 16px rgba(0,0,0,0.4)",
          }}
        >
          Get Started for Free
        </button>
      </nav>

      {/* Background Video — absolute, bottom floating */}
      <div
        className="absolute left-0 right-0"
        style={{
          height: "80vh",
          bottom: "35vh",
          zIndex: 0,
        }}
      >
        <VideoPlayer />
        {/* subtle vignette to blend video edges */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, rgba(0,0,0,0.7) 80%, #000 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, #000 0%, transparent 15%, transparent 80%, #000 100%)",
          }}
        />
      </div>

      {/* Hero Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center px-6"
        style={{ minHeight: "100vh", paddingTop: "80px" }}
      >
        {/* Integration Badges */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          <motion.p
            variants={fadeUp}
            custom={0}
            className="text-white/40 text-sm font-medium self-center mr-1"
          >
            Integrated with
          </motion.p>
          <IntegrationIcon label="Vercel" icon={<VercelIcon />} />
          <IntegrationIcon label="Figma" icon={<FigmaIcon />} />
          <IntegrationIcon label="Slack" icon={<SlackIcon />} />
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate="visible"
          className="font-bold tracking-tighter text-white leading-[1.05]"
          style={{ fontSize: "clamp(48px, 7vw, 82px)", maxWidth: "820px" }}
        >
          Where Innovation
          <br />
          Meets Execution
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate="visible"
          className="mt-6 text-white/50 text-lg leading-relaxed"
          style={{ maxWidth: "500px" }}
        >
          Ship faster, test smarter, and deploy with confidence.
          <br />
          From prototype to production — without the friction.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          custom={3}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center gap-4 mt-10"
        >
          {/* Primary */}
          <button
            className="px-7 py-3.5 rounded-full text-white text-sm font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background: "#000",
              border: "1.5px solid rgba(255,255,255,0.85)",
              boxShadow: "0 0 20px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            Get Started for Free
          </button>

          {/* Secondary */}
          <button
            className="px-7 py-3.5 rounded-full text-white/85 text-sm font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1.5px solid rgba(255,255,255,0.14)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
            }}
          >
            Let's Get Connected
          </button>
        </motion.div>
      </div>

      {/* Logo Marquee */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 py-8"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)",
        }}
      >
        <div
          className="flex items-center justify-center gap-10 flex-wrap px-8 opacity-40"
          style={{ filter: "grayscale(1)" }}
        >
          {marqueeLogos.map((name) => (
            <PlaceholderLogo key={name} name={name} />
          ))}
        </div>
      </div>
    </div>
  );
}

function NavLink({ children }: { children: React.ReactNode }) {
  return (
    <button className="px-4 py-1.5 text-sm text-white/55 hover:text-white/90 transition-colors duration-150 font-medium">
      {children}
    </button>
  );
}
