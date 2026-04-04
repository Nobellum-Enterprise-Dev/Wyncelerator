import { useState } from "react";
import { ArrowUpRight, CheckCircle, Mail, MapPin, Globe } from "lucide-react";
import { Link } from "wouter";
import { LaunchifyNav } from "@/components/LaunchifyNav";
import { useIsMobile } from "@/hooks/use-mobile";

const NAV_BG = "#1F4E79";
const GOLD = "#C6A75C";
const CREAM = "#F4EFE8";
const inter = { fontFamily: "'Inter', sans-serif" };

const SUBJECTS = ["General", "Programs", "Partnership", "Media"];

const SOCIALS = [
  { label: "LinkedIn", url: "https://linkedin.com", icon: "in" },
  { label: "Instagram", url: "https://instagram.com", icon: "ig" },
  { label: "X (Twitter)", url: "https://x.com", icon: "𝕏" },
];

type FormData = { name: string; email: string; subject: string; message: string };

function ContactForm() {
  const isMobile = useIsMobile();
  const [form, setForm] = useState<FormData>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.subject) e.subject = "Please select a subject";
    if (!form.message.trim() || form.message.trim().length < 15) e.message = "Message must be at least 15 characters";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const inputStyle = (hasError: boolean) => ({
    ...inter, fontSize: "0.875rem", padding: "11px 14px",
    border: `1px solid ${hasError ? "#E53E3E" : "rgba(0,0,0,0.18)"}`,
    borderRadius: 5, outline: "none", background: "#fff",
    color: "#111", width: "100%", boxSizing: "border-box" as const,
  });

  if (submitted) {
    return (
      <div style={{
        background: "#fff", borderRadius: 10, padding: "48px 28px",
        border: "1px solid rgba(0,0,0,0.08)", textAlign: "center",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 16,
      }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: NAV_BG, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CheckCircle size={28} style={{ color: GOLD }} />
        </div>
        <h3 style={{ ...inter, fontWeight: 800, fontSize: "1.4rem", color: "#0d1a0d", margin: 0, letterSpacing: "-0.02em" }}>Message sent!</h3>
        <p style={{ ...inter, fontSize: "0.88rem", color: "#555", lineHeight: 1.65, maxWidth: 340, margin: 0 }}>
          Thanks, {form.name.split(" ")[0]}. We'll get back to you within 1–2 business days.
        </p>
        <button
          onClick={() => { setForm({ name: "", email: "", subject: "", message: "" }); setSubmitted(false); }}
          style={{ ...inter, background: "none", border: `1.5px solid ${NAV_BG}`, borderRadius: 4, padding: "10px 20px", cursor: "pointer", color: NAV_BG, fontWeight: 600, fontSize: "0.82rem", marginTop: 8 }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label style={{ ...inter, fontSize: "0.8rem", fontWeight: 600, color: "#222" }}>Full Name *</label>
          <input
            type="text" placeholder="Your name" value={form.name}
            onChange={(e) => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: undefined })); }}
            style={inputStyle(!!errors.name)}
          />
          {errors.name && <span style={{ ...inter, fontSize: "0.72rem", color: "#E53E3E" }}>{errors.name}</span>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label style={{ ...inter, fontSize: "0.8rem", fontWeight: 600, color: "#222" }}>Email Address *</label>
          <input
            type="email" placeholder="you@example.com" value={form.email}
            onChange={(e) => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: undefined })); }}
            style={inputStyle(!!errors.email)}
          />
          {errors.email && <span style={{ ...inter, fontSize: "0.72rem", color: "#E53E3E" }}>{errors.email}</span>}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label style={{ ...inter, fontSize: "0.8rem", fontWeight: 600, color: "#222" }}>Subject *</label>
        <select
          value={form.subject}
          onChange={(e) => { setForm(f => ({ ...f, subject: e.target.value })); setErrors(er => ({ ...er, subject: undefined })); }}
          style={{ ...inputStyle(!!errors.subject), color: form.subject ? "#111" : "#999", appearance: "none" as const, cursor: "pointer" }}
        >
          <option value="" disabled>Select a subject</option>
          {SUBJECTS.map(s => <option key={s} value={s} style={{ color: "#111" }}>{s}</option>)}
        </select>
        {errors.subject && <span style={{ ...inter, fontSize: "0.72rem", color: "#E53E3E" }}>{errors.subject}</span>}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label style={{ ...inter, fontSize: "0.8rem", fontWeight: 600, color: "#222" }}>Message *</label>
        <textarea
          rows={6} placeholder="Tell us how we can help you…"
          value={form.message}
          onChange={(e) => { setForm(f => ({ ...f, message: e.target.value })); setErrors(er => ({ ...er, message: undefined })); }}
          style={{ ...inputStyle(!!errors.message), resize: "vertical", lineHeight: 1.6 }}
        />
        {errors.message && <span style={{ ...inter, fontSize: "0.72rem", color: "#E53E3E" }}>{errors.message}</span>}
      </div>
      <button type="submit" style={{
        ...inter, background: NAV_BG, border: "none", cursor: "pointer",
        color: "#fff", fontWeight: 700, fontSize: "0.9rem",
        padding: "13px 26px", borderRadius: 5,
        display: "inline-flex", alignItems: "center", gap: 8,
        alignSelf: isMobile ? "stretch" : "flex-start",
        justifyContent: isMobile ? "center" : "flex-start",
      }}>
        Send Message <ArrowUpRight size={15} strokeWidth={2.5} />
      </button>
      <p style={{ ...inter, fontSize: "0.72rem", color: "#aaa", margin: 0 }}>
        We respond to all inquiries within 1–2 business days.
      </p>
    </form>
  );
}

function Hero() {
  const isMobile = useIsMobile();
  return (
    <div style={{ position: "relative", height: isMobile ? 340 : 440, overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(/team/IMG_6615.jpg)",
        backgroundSize: "cover", backgroundPosition: "center 30%",
        filter: "saturate(0.06) brightness(0.62)",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(15,30,60,0.55) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.65) 100%)",
      }} />
      {!isMobile && (
        <svg viewBox="0 0 300 260" fill="none" style={{ position: "absolute", right: "5%", top: 60, width: 260, height: 220, pointerEvents: "none" }}>
          <path d="M220 30 C200 12, 172 46, 228 66 C270 80, 252 26, 220 30" stroke="#C6A75C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <line x1="228" y1="23" x2="242" y2="12" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
          <line x1="228" y1="23" x2="216" y2="12" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
          <path d="M60 178 Q95 154 132 178 Q165 198 202 164" stroke="#C6A75C" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="5 3" />
        </svg>
      )}
      <div style={{ position: "relative", zIndex: 10, paddingTop: isMobile ? 88 : 112, paddingLeft: isMobile ? "1rem" : "2.5rem", paddingRight: isMobile ? "1rem" : "2.5rem", maxWidth: 600 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(10,30,50,0.75)", backdropFilter: "blur(10px)", borderRadius: 999, padding: "6px 14px 6px 10px", marginBottom: 18,
          border: "1px solid rgba(198,167,92,0.2)",
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#2E8B57", flexShrink: 0, boxShadow: "0 0 0 3px rgba(46,139,87,0.25)" }} />
          <span style={{ ...inter, fontWeight: 600, fontSize: "0.78rem", color: "#fff" }}>Toronto & Virtual</span>
          <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem" }}>·</span>
          <span style={{ ...inter, fontWeight: 450, fontSize: "0.78rem", color: "rgba(255,255,255,0.75)" }}>Reply within 1–2 business days</span>
        </div>
        <h1 style={{
          ...inter, fontWeight: 800,
          fontSize: isMobile ? "2.4rem" : "clamp(2.4rem, 5vw, 3.5rem)",
          lineHeight: 1.06, color: "#fff",
          letterSpacing: "-0.035em", margin: 0,
        }}>
          Let's <span style={{ color: GOLD }}>talk.</span>
        </h1>
        <p style={{ ...inter, fontWeight: 400, fontSize: "0.92rem", color: "rgba(255,255,255,0.7)", marginTop: 12, maxWidth: 420, lineHeight: 1.65 }}>
          Whether you're a founder with questions, a partner with an idea, or a journalist with a story — we want to hear from you.
        </p>
      </div>
    </div>
  );
}

function InfoColumn() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ background: "#fff", borderRadius: 10, padding: "24px 24px", border: "1px solid rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
          <div style={{ width: 36, height: 36, borderRadius: 6, background: NAV_BG, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <MapPin size={16} style={{ color: GOLD }} />
          </div>
          <div>
            <div style={{ ...inter, fontWeight: 700, fontSize: "0.9rem", color: "#0d1a0d", marginBottom: 4 }}>Toronto Office</div>
            <div style={{ ...inter, fontSize: "0.82rem", color: "#555", lineHeight: 1.6 }}>
              MaRS Discovery District<br />
              101 College St, Suite 100<br />
              Toronto, ON M5G 1L7<br />
              Canada
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 10, padding: "24px 24px", border: "1px solid rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
          <div style={{ width: 36, height: 36, borderRadius: 6, background: NAV_BG, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Globe size={16} style={{ color: GOLD }} />
          </div>
          <div>
            <div style={{ ...inter, fontWeight: 700, fontSize: "0.9rem", color: "#0d1a0d", marginBottom: 4 }}>Virtual First</div>
            <div style={{ ...inter, fontSize: "0.82rem", color: "#555", lineHeight: 1.6 }}>
              Most programs are delivered virtually and accessible from anywhere.
              Our team operates across Toronto and İstanbul.
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 10, padding: "24px 24px", border: "1px solid rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
          <div style={{ width: 36, height: 36, borderRadius: 6, background: NAV_BG, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Mail size={16} style={{ color: GOLD }} />
          </div>
          <div>
            <div style={{ ...inter, fontWeight: 700, fontSize: "0.9rem", color: "#0d1a0d", marginBottom: 4 }}>Email</div>
            <a href="mailto:hello@wyncelerator.com" style={{ ...inter, fontSize: "0.85rem", color: NAV_BG, textDecoration: "none", fontWeight: 600 }}>
              hello@wyncelerator.com
            </a>
            <div style={{ ...inter, fontSize: "0.75rem", color: "#aaa", marginTop: 4 }}>For media inquiries: press@wyncelerator.com</div>
          </div>
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 10, padding: "20px 24px", border: "1px solid rgba(0,0,0,0.08)" }}>
        <div style={{ ...inter, fontWeight: 700, fontSize: "0.85rem", color: "#0d1a0d", marginBottom: 12 }}>Follow us</div>
        <div style={{ display: "flex", gap: 10 }}>
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
              style={{ textDecoration: "none" }}>
              <div style={{
                width: 40, height: 40, borderRadius: 6, background: NAV_BG,
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer",
              }}>
                <span style={{ ...inter, fontWeight: 700, fontSize: "0.78rem", color: GOLD }}>{s.icon}</span>
              </div>
            </a>
          ))}
        </div>
        <div style={{ ...inter, fontSize: "0.72rem", color: "#bbb", marginTop: 10 }}>
          @wyncelerator on all platforms
        </div>
      </div>

      <div style={{ background: CREAM, borderRadius: 10, padding: "18px 20px", border: "1px solid rgba(0,0,0,0.07)" }}>
        <div style={{ ...inter, fontWeight: 700, fontSize: "0.85rem", color: "#0d1a0d", marginBottom: 6 }}>Have a program question?</div>
        <p style={{ ...inter, fontSize: "0.78rem", color: "#666", lineHeight: 1.55, margin: "0 0 12px" }}>
          Check our FAQ on the homepage — we've answered the most common questions founders ask before applying.
        </p>
        <Link href="/#faq">
          <button style={{
            ...inter, background: "none", border: "none", cursor: "pointer",
            color: NAV_BG, fontWeight: 600, fontSize: "0.78rem",
            padding: 0, display: "inline-flex", alignItems: "center", gap: 4,
          }}>
            View FAQ <ArrowUpRight size={12} />
          </button>
        </Link>
      </div>
    </div>
  );
}

export default function Contact() {
  const isMobile = useIsMobile();
  return (
    <div style={{ ...inter, background: CREAM, minHeight: "100vh" }}>
      <LaunchifyNav />
      <div style={{ paddingTop: 60 }}>
        <Hero />

        <div style={{ background: CREAM, padding: isMobile ? "40px 1rem" : "72px 2.5rem" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1.4fr 1fr", gap: isMobile ? 40 : 60, alignItems: "start" }}>
            <div>
              <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Send us a message</p>
              <h2 style={{ ...inter, fontSize: "clamp(1.6rem,2.4vw,2rem)", fontWeight: 800, color: "#0d1a0d", letterSpacing: "-0.03em", margin: "0 0 24px", lineHeight: 1.1 }}>
                We'd love to hear from you.
              </h2>
              <div style={{ background: "#fff", borderRadius: 10, padding: isMobile ? "24px 20px" : "36px 36px", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.05)" }}>
                <ContactForm />
              </div>
            </div>
            <InfoColumn />
          </div>
        </div>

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
