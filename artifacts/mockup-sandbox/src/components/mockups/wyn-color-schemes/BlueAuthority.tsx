import React from "react";
import { Globe, Users, Zap, Heart, ArrowUpRight } from "lucide-react";

export function BlueAuthority() {
  return (
    <div className="min-h-screen flex flex-col font-sans" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
      `}</style>
      
      {/* Navigation */}
      <nav className="w-full flex items-center justify-between px-8 py-5" style={{ backgroundColor: "#1F4E79" }}>
        <div className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[#C6A75C] flex items-center justify-center text-[#1F4E79]">W</div>
          WyNcelerator
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90">
          <a href="#" className="hover:text-[#C6A75C] transition-colors">About</a>
          <a href="#" className="hover:text-[#C6A75C] transition-colors">Programs</a>
          <a href="#" className="hover:text-[#C6A75C] transition-colors">Community</a>
          <a href="#" className="hover:text-[#C6A75C] transition-colors">Contact</a>
        </div>
        <button 
          className="px-5 py-2.5 rounded-md text-sm font-semibold transition-transform hover:scale-105"
          style={{ backgroundColor: "#C6A75C", color: "#1F4E79" }}
        >
          Apply
        </button>
      </nav>

      {/* Hero Section */}
      <section 
        className="relative flex-1 flex flex-col items-center justify-center text-center px-6 py-32 overflow-hidden"
        style={{ 
          background: "linear-gradient(135deg, #102B44 0%, #1F4E79 100%)",
          color: "white" 
        }}
      >
        <div className="absolute inset-0 bg-[#1F4E79]/20 mix-blend-multiply"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <div 
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-8"
            style={{ backgroundColor: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#2E8B57" }}></span>
            Cohort 2026 · Applications open
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8">
            The accelerator that helps women founders <span style={{ color: "#2E8B57" }}>build global</span> ventures.
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-12 font-medium">
            Empowering the diaspora with real access, non-dilutive capital, and an integrated support model designed for scale.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button 
              className="px-8 py-4 rounded-md font-semibold text-lg flex items-center justify-center gap-2 transition-transform hover:-translate-y-1"
              style={{ backgroundColor: "#C6A75C", color: "#1F4E79" }}
            >
              Apply to Cohort 2026 <ArrowUpRight className="w-5 h-5" />
            </button>
            <button 
              className="px-8 py-4 rounded-md font-semibold text-lg transition-colors hover:bg-white/10"
              style={{ backgroundColor: "transparent", color: "white", border: "1px solid rgba(255,255,255,0.3)" }}
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* 4-Card Grid Section */}
      <section 
        className="py-24 px-6 md:px-12"
        style={{ backgroundColor: "#1F4E79" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Makes Us Different</h2>
            <p className="text-white/70 max-w-2xl mx-auto">Our unique approach combines deep network access with structural advantages for cross-border founders.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={<Globe />}
              title="Cross-Border by Design"
              description="Tailored for founders navigating multiple markets, with infrastructure support across borders."
            />
            <FeatureCard 
              icon={<Users />}
              title="Diaspora-Powered Network"
              description="Tap into a deeply engaged community of mentors and investors who share your global context."
            />
            <FeatureCard 
              icon={<Zap />}
              title="Real Access, Not Just Education"
              description="Direct pathways to customer pipelines, pilot programs, and tier-1 funding opportunities."
            />
            <FeatureCard 
              icon={<Heart />}
              title="Integrated Support Model"
              description="Holistic guidance encompassing mental resilience, leadership coaching, and founder wellbeing."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div 
      className="p-8 rounded-xl flex flex-col transition-all hover:-translate-y-1"
      style={{ 
        backgroundColor: "#2A5C8A", // slightly lighter blue
        border: "1px solid rgba(255,255,255,0.05)" 
      }}
    >
      <div 
        className="w-14 h-14 rounded-lg flex items-center justify-center mb-6"
        style={{ 
          backgroundColor: "rgba(198, 167, 92, 0.15)", // gold tinted low opacity
          color: "#C6A75C" // gold
        }}
      >
        {React.cloneElement(icon as React.ReactElement, { className: "w-7 h-7" })}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/70 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
}
