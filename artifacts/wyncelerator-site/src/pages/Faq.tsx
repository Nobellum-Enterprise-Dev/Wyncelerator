import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { LaunchifyNav } from "@/components/LaunchifyNav";

const NAV_BG = "#1F4E79";
const GOLD = "#C6A75C";
const CREAM = "#F4EFE8";
const SAND = "#D9CFC1";
const inter = { fontFamily: "'Inter', sans-serif" };

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ ...inter, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: GOLD, marginBottom: 14 }}>
      {children}
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${SAND}`, padding: "20px 0" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
          background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 0,
        }}
      >
        <span style={{ ...inter, fontWeight: 600, fontSize: "0.95rem", color: NAV_BG, lineHeight: 1.4 }}>{q}</span>
        <span style={{ color: GOLD, marginLeft: 20, flexShrink: 0 }}>
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      <div style={{ overflow: "hidden", maxHeight: open ? 400 : 0, opacity: open ? 1 : 0, transition: "max-height 0.28s ease, opacity 0.2s ease" }}>
        <p style={{ ...inter, fontSize: "0.88rem", color: "#555", lineHeight: 1.75, margin: "16px 0 4px", maxWidth: "90%" }}>{a}</p>
      </div>
    </div>
  );
}

const faqs: { category: string; items: { q: string; a: string }[] }[] = [
  {
    category: "Eligibility",
    items: [
      { q: "Who can apply to WyNcelerator?", a: "We welcome women founders, youth entrepreneurs (under 35), early-stage startups (0–2 years), newcomers, diaspora entrepreneurs, and international founders entering the Canadian market." },
      { q: "What if I'm not based in Canada?", a: "Perfect. WyNcelerator is a cross-border platform. Most programs are hybrid or fully virtual, with optional in-person Toronto immersion." },
      { q: "Do you take equity in founder companies?", a: "No. WyNcelerator programs are equity-free. We support your venture without claiming ownership. You build what's yours." },
    ],
  },
  {
    category: "Programs",
    items: [
      { q: "What's the cost to participate in programs?", a: "The Mini Business Certificate Program has a program fee (details available upon inquiry). The Accelerator Program, mentorship matching, and community access are offered on flexible terms." },
      { q: "How long does each program take?", a: "The Mini Certificate is 9–12 weeks (hybrid). The Accelerator is 3–6 months. Mentorship, capital access, and community are ongoing." },
      { q: "Can I participate in multiple programs?", a: "Absolutely. Many founders start with the Mini Certificate then transition into the Accelerator, while simultaneously joining the Mentorship Network." },
    ],
  },
  {
    category: "Process",
    items: [
      { q: "How do I apply?", a: "Fill out the application form on our Apply page. We review on a rolling basis with quarterly cohort launches. You'll hear back within 2–3 weeks." },
      { q: "What happens after my program ends?", a: "You remain part of the WyNcelerator community forever. Access to networks, events, capital opportunities, and peer support continues." },
    ],
  },
];

export default function Faq() {
  return (
    <div style={{ background: CREAM, minHeight: "100vh", ...inter }}>
      <LaunchifyNav />

      {/* Hero */}
      <section style={{ background: NAV_BG, padding: "120px 2rem 72px", textAlign: "center" }}>
        <SectionLabel>FAQ</SectionLabel>
        <h1 style={{ ...inter, fontWeight: 800, fontSize: "clamp(2.2rem,5vw,3.6rem)", color: "#fff", lineHeight: 1.1, letterSpacing: "-0.03em", margin: "0 0 20px" }}>
          Questions? We're here.
        </h1>
        <p style={{ ...inter, fontSize: "1rem", color: "rgba(255,255,255,0.6)", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
          Everything you need to know about WyNcelerator programs, eligibility, and how to get started.
        </p>
      </section>

      {/* FAQ categories */}
      <section style={{ maxWidth: 820, margin: "0 auto", padding: "72px 2rem 96px" }}>
        {faqs.map((group) => (
          <div key={group.category} style={{ marginBottom: 56 }}>
            <h2 style={{ ...inter, fontWeight: 700, fontSize: "1rem", color: NAV_BG, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 4 }}>
              {group.category}
            </h2>
            <div style={{ background: "#fff", borderRadius: 14, padding: "0 24px", border: `1px solid ${SAND}` }}>
              {group.items.map(({ q, a }) => <FAQItem key={q} q={q} a={a} />)}
            </div>
          </div>
        ))}

        {/* Still have questions */}
        <div style={{ borderTop: `1px solid ${SAND}`, paddingTop: 40, display: "flex", flexDirection: "column" as const, alignItems: "flex-start", gap: 12 }}>
          <p style={{ ...inter, fontSize: "0.9rem", color: "#666", margin: 0 }}>
            Still have a question? We'd love to hear from you.
          </p>
          <a href="/contact" style={{
            ...inter, display: "inline-flex", alignItems: "center", gap: 6,
            background: NAV_BG, color: "#fff", fontWeight: 700, fontSize: "0.85rem",
            padding: "11px 22px", borderRadius: 6, textDecoration: "none",
          }}>
            Contact Us <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* Footer bar */}
      <footer style={{ borderTop: `1px solid ${SAND}`, background: CREAM, padding: "20px 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: GOLD, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ ...inter, fontWeight: 800, fontSize: "0.55rem", color: NAV_BG }}>W</span>
          </div>
          <span style={{ ...inter, fontWeight: 700, fontSize: "0.85rem", color: NAV_BG }}>WyNcelerator</span>
        </div>
        <span style={{ ...inter, fontSize: "0.72rem", color: "#aaa" }}>© 2026 WyNcelerator. All rights reserved.</span>
      </footer>
    </div>
  );
}
