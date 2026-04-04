import { useState } from "react";
import { ArrowUpRight, CheckCircle, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { LaunchifyNav } from "@/components/LaunchifyNav";
import { useIsMobile } from "@/hooks/use-mobile";

const NAV_BG = "#1F4E79";
const GOLD = "#C6A75C";
const CREAM = "#F4EFE8";
const inter = { fontFamily: "'Inter', sans-serif" };

const STAGES = ["Idea stage", "Pre-revenue", "Revenue generating", "Scaling", "Other"];
const COUNTRIES = ["Canada", "Türkiye", "United States", "United Kingdom", "Other"];
const PROGRAMS = [
  "Mini Business Certificate",
  "Accelerator Program",
  "Trade Missions & Delegations",
  "Mentorship Network",
  "Capital Access",
  "Community Platform",
  "Not sure — help me decide",
];

const STEPS = [
  {
    number: "01",
    title: "Apply",
    desc: "Fill out the interest form. We review every application personally — no algorithm, no filter.",
  },
  {
    number: "02",
    title: "Get Matched",
    desc: "Our team reviews your profile and matches you to the program that fits your stage and goals.",
  },
  {
    number: "03",
    title: "Start Building",
    desc: "Join your cohort, meet your mentors, and start building the global venture you came here for.",
  },
];

const ELIGIBILITY = [
  "Women founders of any age",
  "Youth entrepreneurs (under 35) of any gender",
  "Newcomers and diaspora entrepreneurs",
  "International founders entering the Canadian market",
  "Early-stage startups (0–2 years) or idea-stage",
  "Based anywhere — most programs are virtual or hybrid",
];

function Hero() {
  const isMobile = useIsMobile();
  return (
    <div style={{ position: "relative", height: isMobile ? 360 : 480, overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(/team/IMG_6622.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center 25%",
        filter: "saturate(0.06) brightness(0.6)",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(15,30,60,0.55) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.65) 100%)",
      }} />
      {!isMobile && (
        <svg
          viewBox="0 0 280 240" fill="none"
          style={{ position: "absolute", right: "5%", top: 80, width: 260, height: 220, pointerEvents: "none" }}
        >
          <path d="M200 40 C180 22, 155 52, 210 70 C252 83, 235 34, 200 40" stroke="#C6A75C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <line x1="208" y1="33" x2="222" y2="22" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
          <line x1="208" y1="33" x2="196" y2="22" stroke="#C6A75C" strokeWidth="2" strokeLinecap="round" />
          <path d="M50 180 Q85 158 120 178 Q152 196 188 165" stroke="#C6A75C" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="4 3" />
        </svg>
      )}
      <div style={{ position: "relative", zIndex: 10, paddingTop: isMobile ? 80 : 110, paddingLeft: isMobile ? "1rem" : "2.5rem", paddingRight: isMobile ? "1rem" : "2.5rem", maxWidth: 680 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(10,30,50,0.75)", backdropFilter: "blur(10px)", borderRadius: 999, padding: "6px 14px 6px 10px", marginBottom: 18,
          border: "1px solid rgba(198,167,92,0.2)",
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#2E8B57", flexShrink: 0, boxShadow: "0 0 0 3px rgba(46,139,87,0.25)" }} />
          <span style={{ ...inter, fontWeight: 600, fontSize: "0.78rem", color: "#fff" }}>Cohort 2026</span>
          <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem" }}>·</span>
          <span style={{ ...inter, fontWeight: 450, fontSize: "0.78rem", color: "rgba(255,255,255,0.75)" }}>Rolling applications open</span>
          <ArrowUpRight size={13} style={{ color: "rgba(255,255,255,0.5)" }} />
        </div>
        <h1 style={{
          ...inter, fontWeight: 800,
          fontSize: isMobile ? "2rem" : "clamp(2.2rem, 4.5vw, 3.2rem)",
          lineHeight: 1.08, color: "#fff",
          letterSpacing: "-0.035em", margin: 0,
        }}>
          Ready to build<br />
          <span style={{ color: GOLD }}>your future?</span>
        </h1>
        <p style={{
          ...inter, fontWeight: 400, fontSize: "0.92rem",
          color: "rgba(255,255,255,0.7)", marginTop: 12, maxWidth: 480, lineHeight: 1.65,
        }}>
          No equity taken. No perfect pitch required. Just a founder with a vision and the drive to make it real.
        </p>
      </div>
    </div>
  );
}

function ProcessSteps() {
  const isMobile = useIsMobile();
  return (
    <div style={{ background: "#fff", padding: isMobile ? "40px 1rem" : "64px 2.5rem", borderTop: "1px solid #D9CFC1" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "#888", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 8, textAlign: "center" }}>
          How it works
        </p>
        <h2 style={{ ...inter, fontSize: "clamp(1.6rem,2.8vw,2.2rem)", fontWeight: 800, color: NAV_BG, letterSpacing: "-0.03em", margin: "0 0 36px", textAlign: "center" }}>
          Three steps to your next chapter.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr", gap: isMobile ? 24 : 32 }}>
          {STEPS.map((step) => (
            <div key={step.number} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={{
                ...inter, fontWeight: 800, fontSize: "2rem",
                color: GOLD, lineHeight: 1, letterSpacing: "-0.04em",
              }}>
                {step.number}
              </span>
              <h3 style={{ ...inter, fontWeight: 700, fontSize: "1.2rem", color: NAV_BG, margin: 0 }}>
                {step.title}
              </h3>
              <p style={{ ...inter, fontSize: "0.85rem", color: "#555", lineHeight: 1.65, margin: 0 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CohortBanner() {
  const isMobile = useIsMobile();
  return (
    <div style={{
      background: GOLD, padding: isMobile ? "16px 1rem" : "20px 2.5rem",
      display: "flex", alignItems: "center", justifyContent: "center", gap: isMobile ? 20 : 32, flexWrap: "wrap",
    }}>
      {[
        { label: "Cohort", value: "2026" },
        { label: "Format", value: "Rolling Applications" },
        { label: "Launch", value: "Q2 2026" },
        { label: "Equity", value: "Free — always" },
      ].map(({ label, value }) => (
        <div key={label} style={{ textAlign: "center" }}>
          <div style={{ ...inter, fontSize: "0.65rem", fontWeight: 700, color: "rgba(31,78,121,0.6)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{label}</div>
          <div style={{ ...inter, fontSize: "0.95rem", fontWeight: 800, color: NAV_BG }}>{value}</div>
        </div>
      ))}
    </div>
  );
}

type FormData = {
  name: string;
  email: string;
  venture: string;
  stage: string;
  country: string;
  program: string;
  about: string;
};

function ApplicationForm() {
  const isMobile = useIsMobile();
  const [form, setForm] = useState<FormData>({ name: "", email: "", venture: "", stage: "", country: "", program: "", about: "" });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.venture.trim()) e.venture = "Venture name is required";
    if (!form.stage) e.stage = "Please select your stage";
    if (!form.program) e.program = "Please select a program";
    if (!form.about.trim() || form.about.trim().length < 20) e.about = "Please tell us a bit more (20+ characters)";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const field = (id: keyof FormData, label: string, placeholder: string, type = "text") => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label htmlFor={id} style={{ ...inter, fontSize: "0.8rem", fontWeight: 600, color: "#222" }}>{label}</label>
      <input
        id={id} type={type} placeholder={placeholder}
        value={form[id]}
        onChange={(e) => { setForm(f => ({ ...f, [id]: e.target.value })); setErrors(er => ({ ...er, [id]: undefined })); }}
        style={{
          ...inter, fontSize: "0.875rem", padding: "11px 14px",
          border: `1px solid ${errors[id] ? "#E53E3E" : "rgba(0,0,0,0.18)"}`,
          borderRadius: 5, outline: "none", background: "#fff",
          color: "#111", width: "100%", boxSizing: "border-box" as const,
        }}
      />
      {errors[id] && <span style={{ ...inter, fontSize: "0.72rem", color: "#E53E3E" }}>{errors[id]}</span>}
    </div>
  );

  const selectField = (id: keyof FormData, label: string, placeholder: string, options: string[]) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label htmlFor={id} style={{ ...inter, fontSize: "0.8rem", fontWeight: 600, color: "#222" }}>{label}</label>
      <select
        id={id} value={form[id]}
        onChange={(e) => { setForm(f => ({ ...f, [id]: e.target.value })); setErrors(er => ({ ...er, [id]: undefined })); }}
        style={{
          ...inter, fontSize: "0.875rem", padding: "11px 14px",
          border: `1px solid ${errors[id] ? "#E53E3E" : "rgba(0,0,0,0.18)"}`,
          borderRadius: 5, outline: "none", background: "#fff",
          color: form[id] ? "#111" : "#999", width: "100%", boxSizing: "border-box" as const, cursor: "pointer",
          appearance: "none" as const,
        }}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map(o => <option key={o} value={o} style={{ color: "#111" }}>{o}</option>)}
      </select>
      {errors[id] && <span style={{ ...inter, fontSize: "0.72rem", color: "#E53E3E" }}>{errors[id]}</span>}
    </div>
  );

  if (submitted) {
    return (
      <div style={{
        background: "#fff", borderRadius: 10, padding: "48px 28px", textAlign: "center",
        border: "1px solid rgba(0,0,0,0.08)", display: "flex", flexDirection: "column", alignItems: "center", gap: 16,
      }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: NAV_BG, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CheckCircle size={28} style={{ color: GOLD }} />
        </div>
        <h3 style={{ ...inter, fontWeight: 800, fontSize: "1.5rem", color: "#0d1a0d", margin: 0, letterSpacing: "-0.02em" }}>
          Application received!
        </h3>
        <p style={{ ...inter, fontSize: "0.9rem", color: "#555", lineHeight: 1.65, maxWidth: 380, margin: 0 }}>
          Thank you, {form.name.split(" ")[0]}. Our team reviews every application personally. You'll hear from us within 2–3 business days.
        </p>
        <button
          onClick={() => { setForm({ name: "", email: "", venture: "", stage: "", country: "", program: "", about: "" }); setSubmitted(false); }}
          style={{ ...inter, background: "none", border: `1.5px solid ${NAV_BG}`, borderRadius: 4, padding: "10px 20px", cursor: "pointer", color: NAV_BG, fontWeight: 600, fontSize: "0.82rem", marginTop: 8 }}
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 14 }}>
        {field("name", "Full Name *", "Jane Doe")}
        {field("email", "Email Address *", "jane@example.com", "email")}
      </div>
      {field("venture", "Venture / Company Name *", "e.g. Greenwave Technologies")}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 14 }}>
        {selectField("stage", "Venture Stage *", "Select your stage", STAGES)}
        {selectField("country", "Country of Origin", "Select country", COUNTRIES)}
      </div>
      {selectField("program", "Program of Interest *", "Which program are you applying for?", PROGRAMS)}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label htmlFor="about" style={{ ...inter, fontSize: "0.8rem", fontWeight: 600, color: "#222" }}>Tell us about your venture *</label>
        <textarea
          id="about" rows={5} placeholder="What are you building? What's the problem you're solving? Where are you based?"
          value={form.about}
          onChange={(e) => { setForm(f => ({ ...f, about: e.target.value })); setErrors(er => ({ ...er, about: undefined })); }}
          style={{
            ...inter, fontSize: "0.875rem", padding: "11px 14px",
            border: `1px solid ${errors.about ? "#E53E3E" : "rgba(0,0,0,0.18)"}`,
            borderRadius: 5, outline: "none", background: "#fff",
            color: "#111", resize: "vertical", lineHeight: 1.6,
            width: "100%", boxSizing: "border-box" as const,
          }}
        />
        {errors.about && <span style={{ ...inter, fontSize: "0.72rem", color: "#E53E3E" }}>{errors.about}</span>}
      </div>
      <button
        type="submit"
        style={{
          ...inter, background: NAV_BG, border: "none", cursor: "pointer",
          color: "#fff", fontWeight: 700, fontSize: "0.9rem",
          padding: "14px 28px", borderRadius: 5,
          display: "inline-flex", alignItems: "center", gap: 8,
          alignSelf: isMobile ? "stretch" : "flex-start", marginTop: 4,
          justifyContent: isMobile ? "center" : "flex-start",
        }}
      >
        Submit Application <ArrowUpRight size={15} strokeWidth={2.5} />
      </button>
      <p style={{ ...inter, fontSize: "0.72rem", color: "#888", margin: 0 }}>
        We review every application personally. You'll hear from us within 2–3 business days.
      </p>
    </form>
  );
}

export default function Apply() {
  const isMobile = useIsMobile();
  return (
    <div style={{ ...inter, background: CREAM, minHeight: "100vh" }}>
      <LaunchifyNav />

      <div style={{ paddingTop: 60 }}>
        <Hero />
        <ProcessSteps />
        <CohortBanner />

        <div style={{ background: CREAM, padding: isMobile ? "40px 1rem" : "72px 2.5rem" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.6fr", gap: isMobile ? 40 : 64, alignItems: "start" }}>
            <div>
              <p style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>
                Who can apply
              </p>
              <h2 style={{ ...inter, fontSize: "clamp(1.6rem,2.5vw,2rem)", fontWeight: 800, color: "#0d1a0d", margin: "0 0 16px", letterSpacing: "-0.03em" }}>
                Is this for me?
              </h2>
              <p style={{ ...inter, fontSize: "0.88rem", color: "#555", lineHeight: 1.7, margin: "0 0 24px" }}>
                WyNcelerator is built for underrepresented founders. If any of the below describes you, you belong here.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {ELIGIBILITY.map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <CheckCircle size={16} style={{ color: NAV_BG, flexShrink: 0, marginTop: 1 }} />
                    <span style={{ ...inter, fontSize: "0.85rem", color: "#333", lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 28, padding: "18px 20px", background: "#fff", borderRadius: 8, border: "1px solid rgba(0,0,0,0.08)" }}>
                <p style={{ ...inter, fontSize: "0.8rem", fontWeight: 700, color: "#0d1a0d", margin: "0 0 4px" }}>Not sure you qualify?</p>
                <p style={{ ...inter, fontSize: "0.8rem", color: "#666", lineHeight: 1.55, margin: "0 0 12px" }}>
                  Apply anyway. If there's a better fit, we'll tell you. We'd rather have a conversation than have you miss your opportunity.
                </p>
                <Link href="/contact">
                  <button style={{
                    ...inter, background: "none", border: "none", cursor: "pointer",
                    color: NAV_BG, fontWeight: 600, fontSize: "0.78rem",
                    padding: 0, display: "inline-flex", alignItems: "center", gap: 4,
                  }}>
                    Talk to our team <ChevronRight size={13} />
                  </button>
                </Link>
              </div>
            </div>

            <div>
              <div style={{ background: "#fff", borderRadius: 10, padding: isMobile ? "24px 20px" : "36px 36px", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.05)" }}>
                <div style={{ marginBottom: 24 }}>
                  <h2 style={{ ...inter, fontSize: "1.35rem", fontWeight: 800, color: "#0d1a0d", margin: "0 0 6px", letterSpacing: "-0.025em" }}>
                    Application Form
                  </h2>
                  <p style={{ ...inter, fontSize: "0.82rem", color: "#888", margin: 0 }}>
                    Takes 5 minutes. No pitch deck required.
                  </p>
                </div>
                <ApplicationForm />
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: "#fff", padding: isMobile ? "32px 1rem" : "48px 2.5rem", textAlign: "center", borderTop: "1px solid #D9CFC1" }}>
          <p style={{ ...inter, fontSize: "0.85rem", color: "#888", margin: "0 0 6px" }}>
            Want to learn more before applying?
          </p>
          <Link href="/programs">
            <button style={{
              ...inter, background: "none", border: "none", cursor: "pointer",
              color: NAV_BG, fontWeight: 700, fontSize: "0.9rem",
              display: "inline-flex", alignItems: "center", gap: 5,
            }}>
              Explore all programs <ChevronRight size={15} />
            </button>
          </Link>
        </div>

        <footer style={{
          background: "#0d1a0d", padding: isMobile ? "16px 1rem" : "16px 2.5rem",
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
          borderTop: "1px solid rgba(255,255,255,0.06)",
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
