import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { LaunchifyNav } from "@/components/LaunchifyNav";

const NAV_BG = "#1B2D1B";
const LIME = "#C8F135";
const inter = { fontFamily: "'Inter', sans-serif" };

interface ComingSoonProps {
  title: string;
  subtitle?: string;
}

export default function ComingSoon({ title, subtitle }: ComingSoonProps) {
  return (
    <div style={{ ...inter, background: NAV_BG, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <LaunchifyNav />
      <div style={{
        flex: 1, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "80px 2rem",
        gap: 24,
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(200,241,53,0.12)", borderRadius: 999,
          padding: "6px 16px", border: `1px solid rgba(200,241,53,0.25)`,
        }}>
          <span style={{ ...inter, fontWeight: 600, fontSize: "0.75rem", color: LIME }}>Coming Soon</span>
        </div>
        <h1 style={{
          ...inter, fontWeight: 800,
          fontSize: "clamp(2.5rem, 5vw, 4rem)",
          lineHeight: 1.06, color: "#fff",
          letterSpacing: "-0.04em", margin: 0,
        }}>
          {title}
        </h1>
        {subtitle && (
          <p style={{
            ...inter, fontSize: "1rem", color: "rgba(255,255,255,0.6)",
            lineHeight: 1.65, maxWidth: 480, margin: 0,
          }}>
            {subtitle}
          </p>
        )}
        <p style={{ ...inter, fontSize: "0.85rem", color: "rgba(255,255,255,0.4)", margin: 0 }}>
          We're building this page. Check back soon.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
          <Link href="/programs">
            <button style={{
              ...inter, background: LIME, border: "none", cursor: "pointer",
              color: NAV_BG, fontWeight: 700, fontSize: "0.85rem",
              padding: "12px 24px", borderRadius: 4,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              Explore Programs <ArrowUpRight size={14} strokeWidth={2.5} />
            </button>
          </Link>
          <Link href="/apply">
            <button style={{
              ...inter, background: "none", border: "1.5px solid rgba(255,255,255,0.2)", cursor: "pointer",
              color: "rgba(255,255,255,0.75)", fontWeight: 600, fontSize: "0.85rem",
              padding: "12px 24px", borderRadius: 4,
            }}>
              Apply Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
