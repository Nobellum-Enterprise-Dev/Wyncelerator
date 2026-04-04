import React from "react";
import { Globe, Users, Zap, Heart, ArrowUpRight } from "lucide-react";

export function GoldLedWarmth() {
  return (
    <div className="min-h-screen flex flex-col font-sans" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
      `}</style>

      {/* Navigation */}
      <nav className="w-full flex items-center justify-between px-6 py-4 sticky top-0 z-50 shadow-sm" style={{ backgroundColor: "#B8962A" }}>
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl tracking-tight" style={{ color: "#1F4E79" }}>WyNcelerator</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium text-sm" style={{ color: "#1F4E79" }}>
          <a href="#" className="hover:opacity-80 transition-opacity">About</a>
          <a href="#" className="hover:opacity-80 transition-opacity">Programs</a>
          <a href="#" className="hover:opacity-80 transition-opacity">Community</a>
          <a href="#" className="hover:opacity-80 transition-opacity">Contact</a>
        </div>

        <button className="px-5 py-2.5 rounded-full font-semibold text-sm transition-transform hover:scale-105" style={{ backgroundColor: "#1F4E79", color: "#ffffff" }}>
          Apply
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full flex flex-col items-center justify-center text-center px-6 py-32 overflow-hidden" style={{ background: "linear-gradient(135deg, #2A1C0A 0%, #4A3311 50%, #1A1105 100%)" }}>
        <div className="max-w-4xl z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-black/30 backdrop-blur-sm mb-8">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#2E8B57" }}></div>
            <span className="text-xs font-medium tracking-wide uppercase text-white/90">Cohort 2026 · Applications open</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-8" style={{ color: "#F4EFE8" }}>
            The accelerator that helps women founders <span style={{ color: "#2E8B57" }}>build global</span> ventures.
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <button className="px-8 py-4 rounded-full font-semibold text-base transition-all hover:shadow-lg flex items-center gap-2 group" style={{ backgroundColor: "#1F4E79", color: "#ffffff" }}>
              Apply Now
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full font-semibold text-base transition-all hover:bg-white/5 border-2" style={{ borderColor: "#C6A75C", color: "#C6A75C" }}>
              Explore Programs
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-24 px-6 flex-1" style={{ backgroundColor: "#F4EFE8" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-bold tracking-widest uppercase mb-4 block" style={{ color: "#C6A75C" }}>What Makes Us Different</span>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#1F4E79" }}>Our core advantages</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="p-8 rounded-2xl bg-white transition-all hover:-translate-y-1 hover:shadow-xl border" style={{ borderColor: "#D9CFC1" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: "rgba(31, 78, 121, 0.1)" }}>
                <Globe className="w-6 h-6" style={{ color: "#1F4E79" }} />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: "#1F4E79" }}>Cross-Border by Design</h3>
              <p className="text-gray-600 leading-relaxed text-sm">Expand your footprint across international markets from day one with our global pathways.</p>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-2xl bg-white transition-all hover:-translate-y-1 hover:shadow-xl border" style={{ borderColor: "#D9CFC1" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: "rgba(31, 78, 121, 0.1)" }}>
                <Users className="w-6 h-6" style={{ color: "#1F4E79" }} />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: "#1F4E79" }}>Diaspora-Powered Network</h3>
              <p className="text-gray-600 leading-relaxed text-sm">Leverage a high-value community of mentors, investors, and peers committed to your success.</p>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-2xl bg-white transition-all hover:-translate-y-1 hover:shadow-xl border" style={{ borderColor: "#D9CFC1" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: "rgba(31, 78, 121, 0.1)" }}>
                <Zap className="w-6 h-6" style={{ color: "#1F4E79" }} />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: "#1F4E79" }}>Real Access, Not Just Education</h3>
              <p className="text-gray-600 leading-relaxed text-sm">We don't just teach. We connect you directly with capital, customers, and key stakeholders.</p>
            </div>

            {/* Card 4 */}
            <div className="p-8 rounded-2xl bg-white transition-all hover:-translate-y-1 hover:shadow-xl border" style={{ borderColor: "#D9CFC1" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: "rgba(31, 78, 121, 0.1)" }}>
                <Heart className="w-6 h-6" style={{ color: "#1F4E79" }} />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: "#1F4E79" }}>Integrated Support Model</h3>
              <p className="text-gray-600 leading-relaxed text-sm">Holistic guidance encompassing strategy, wellness, and execution to build resilient leaders.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
