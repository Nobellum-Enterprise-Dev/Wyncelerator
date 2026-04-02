const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";

function VelorahNavbar() {
  const links = ["Home", "Studio", "About", "Journal", "Reach Us"];
  return (
    <div
      className="relative z-10 flex items-center justify-between px-8 py-6"
      style={{ maxWidth: "80rem", margin: "0 auto" }}
    >
      <span
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: "1.875rem",
          letterSpacing: "-0.02em",
          color: "#ffffff",
          lineHeight: 1,
        }}
      >
        Velorah<sup style={{ fontSize: "0.55em", verticalAlign: "super" }}>®</sup>
      </span>

      <nav className="hidden md:flex items-center gap-8">
        {links.map((link, i) => (
          <button
            key={link}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.875rem",
              color: i === 0 ? "#ffffff" : "rgba(255,255,255,0.5)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#ffffff"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = i === 0 ? "#ffffff" : "rgba(255,255,255,0.5)"; }}
          >
            {link}
          </button>
        ))}
      </nav>

      <button
        className="liquid-glass rounded-full transition-transform hover:scale-[1.03]"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.875rem",
          color: "#ffffff",
          padding: "0.625rem 1.5rem",
          cursor: "pointer",
        }}
      >
        Begin Journey
      </button>
    </div>
  );
}

function VelorahHero() {
  return (
    <section
      className="relative z-10 flex flex-col items-center justify-center text-center px-6 pb-40"
      style={{ paddingTop: "90px" }}
    >
      <h1
        className="velorah-fade-rise"
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontWeight: 400,
          fontSize: "clamp(2.5rem, 7vw, 5rem)",
          maxWidth: "80rem",
          lineHeight: 0.95,
          letterSpacing: "-2.46px",
          color: "#ffffff",
          margin: 0,
        }}
      >
        Where{" "}
        <em className="not-italic" style={{ color: "rgba(255,255,255,0.45)" }}>
          dreams
        </em>{" "}
        rise{" "}
        <em className="not-italic" style={{ color: "rgba(255,255,255,0.45)" }}>
          through the silence.
        </em>
      </h1>

      <p
        className="velorah-fade-rise-delay"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 400,
          fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
          color: "rgba(255,255,255,0.5)",
          maxWidth: "42rem",
          marginTop: "2rem",
          lineHeight: 1.7,
        }}
      >
        We're designing tools for deep thinkers, bold creators, and quiet rebels.
        Amid the chaos, we build digital spaces for sharp focus and inspired work.
      </p>

      <button
        className="liquid-glass rounded-full velorah-fade-rise-delay-2 transition-transform hover:scale-[1.03]"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "1rem",
          color: "#ffffff",
          marginTop: "3rem",
          padding: "1.25rem 3.5rem",
          cursor: "pointer",
        }}
      >
        Begin Journey
      </button>
    </section>
  );
}

export function VelorahCinematicHero() {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{ background: "hsl(201 100% 13%)" }}
    >
      <style>{`
        .velorah-root {
          --muted-foreground: rgba(255,255,255,0.5);
        }
        @keyframes velorahFadeRise {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .velorah-fade-rise        { animation: velorahFadeRise 0.8s ease-out       both; }
        .velorah-fade-rise-delay  { animation: velorahFadeRise 0.8s ease-out 0.2s  both; }
        .velorah-fade-rise-delay-2{ animation: velorahFadeRise 0.8s ease-out 0.4s  both; }
      `}</style>

      {/* Fullscreen video */}
      <video
        src={VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Navbar */}
      <VelorahNavbar />

      {/* Hero */}
      <VelorahHero />
    </div>
  );
}
