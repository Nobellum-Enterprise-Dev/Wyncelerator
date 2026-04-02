import { useEffect, useRef } from "react";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4";

const FADE_DURATION = 0.5; // seconds

function useCinematicVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tick = () => {
      const { currentTime, duration, paused } = video;
      if (!paused && duration) {
        if (currentTime < FADE_DURATION) {
          video.style.opacity = String(currentTime / FADE_DURATION);
        } else if (currentTime > duration - FADE_DURATION) {
          video.style.opacity = String((duration - currentTime) / FADE_DURATION);
        } else {
          video.style.opacity = "1";
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const handleEnded = () => {
      video.style.opacity = "0";
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(() => {});
      }, 100);
    };

    video.style.opacity = "0";
    video.play().catch(() => {});
    rafRef.current = requestAnimationFrame(tick);
    video.addEventListener("ended", handleEnded);

    return () => {
      cancelAnimationFrame(rafRef.current);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return videoRef;
}

function Navbar() {
  const links = [
    { label: "Home", active: true },
    { label: "Studio" },
    { label: "About" },
    { label: "Journal" },
    { label: "Reach Us" },
  ];

  return (
    <nav
      className="relative z-10 flex items-center justify-between px-8 py-6"
      style={{ maxWidth: "80rem", margin: "0 auto" }}
    >
      <span
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: "1.875rem",
          letterSpacing: "-0.02em",
          color: "#000000",
          lineHeight: 1,
        }}
      >
        Aethera<sup style={{ fontSize: "0.55em", verticalAlign: "super" }}>®</sup>
      </span>

      <div className="flex items-center gap-8">
        {links.map((link) => (
          <button
            key={link.label}
            className="text-sm transition-colors hover:text-black"
            style={{
              fontFamily: "'Inter', sans-serif",
              color: link.active ? "#000000" : "#6F6F6F",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            {link.label}
          </button>
        ))}
      </div>

      <button
        className="transition-transform hover:scale-[1.03]"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.875rem",
          background: "#000000",
          color: "#FFFFFF",
          borderRadius: "9999px",
          padding: "0.625rem 1.5rem",
          border: "none",
          cursor: "pointer",
        }}
      >
        Begin Journey
      </button>
    </nav>
  );
}

function VideoBackground() {
  const videoRef = useCinematicVideo();

  return (
    <div
      className="absolute"
      style={{
        inset: "auto 0 0 0",
        top: "300px",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        className="w-full h-auto object-cover"
        style={{ display: "block", opacity: 0 }}
      />
      {/* Gradient overlays */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, #ffffff 0%, transparent 25%, transparent 75%, #ffffff 100%)",
        }}
      />
    </div>
  );
}

function Headline() {
  return (
    <h1
      style={{
        fontFamily: "'Instrument Serif', serif",
        fontWeight: 400,
        fontSize: "clamp(2.5rem, 7vw, 5rem)",
        maxWidth: "80rem",
        lineHeight: 0.95,
        letterSpacing: "-2.46px",
        color: "#000000",
        margin: 0,
        padding: "0 1.5rem",
      }}
      className="aethera-fade-rise"
    >
      Beyond{" "}
      <em style={{ color: "#6F6F6F", fontStyle: "italic" }}>silence,</em>
      {" "}we build{" "}
      <em style={{ color: "#6F6F6F", fontStyle: "italic" }}>the eternal.</em>
    </h1>
  );
}

function Description() {
  return (
    <p
      className="aethera-fade-rise-delay"
      style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
        maxWidth: "42rem",
        marginTop: "2rem",
        lineHeight: 1.7,
        color: "#6F6F6F",
        padding: "0 1.5rem",
        textAlign: "center",
      }}
    >
      Building platforms for brilliant minds, fearless makers, and thoughtful souls.
      Through the noise, we craft digital havens for deep work and pure flows.
    </p>
  );
}

function HeroCTA() {
  return (
    <button
      className="aethera-fade-rise-delay-2 transition-transform hover:scale-[1.03]"
      style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "1rem",
        marginTop: "3rem",
        background: "#000000",
        color: "#FFFFFF",
        borderRadius: "9999px",
        padding: "1.25rem 3.5rem",
        border: "none",
        cursor: "pointer",
      }}
    >
      Begin Journey
    </button>
  );
}

export function AetheraCinematicHero() {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{ background: "#FFFFFF" }}
    >
      <style>{`
        @keyframes aetherFadeRise {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        .aethera-fade-rise {
          animation: aetherFadeRise 0.8s ease-out both;
        }
        .aethera-fade-rise-delay {
          animation: aetherFadeRise 0.8s ease-out 0.2s both;
        }
        .aethera-fade-rise-delay-2 {
          animation: aetherFadeRise 0.8s ease-out 0.4s both;
        }
      `}</style>

      {/* Video background */}
      <VideoBackground />

      {/* Navbar */}
      <Navbar />

      {/* Hero content */}
      <section
        className="relative z-10 flex flex-col items-center justify-center text-center pb-40"
        style={{ paddingTop: "calc(8rem - 75px)" }}
      >
        <Headline />
        <Description />
        <HeroCTA />
      </section>
    </div>
  );
}
