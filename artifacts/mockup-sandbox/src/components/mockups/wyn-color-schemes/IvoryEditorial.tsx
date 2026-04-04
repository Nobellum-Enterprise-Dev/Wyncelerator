import React from 'react';
import { Globe, Users, Zap, Heart, ArrowUpRight } from 'lucide-react';

export function IvoryEditorial() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[#C6A75C] selection:text-[#1F4E79]" style={{ fontFamily: '"Inter", sans-serif' }}>
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
      `}} />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full" style={{ backgroundColor: '#F4EFE8', borderBottom: '1px solid #D9CFC1' }}>
        <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight" style={{ color: '#1F4E79' }}>WyNcelerator</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {['About', 'Programs', 'Community', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium transition-colors hover:opacity-70" style={{ color: '#1F4E79' }}>
                {item}
              </a>
            ))}
          </div>

          <button className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-transform hover:scale-105" style={{ backgroundColor: '#C6A75C', color: '#1F4E79' }}>
            Apply
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full flex-grow flex items-center min-h-[80vh]" style={{ background: 'linear-gradient(135deg, #0f273d 0%, #07121c 100%)' }}>
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '4rem 4rem' }}></div>
        
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-24 md:py-32 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#2E8B57' }}></div>
            <span className="text-sm font-medium tracking-wide text-white/90">Cohort 2026 · Applications open</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 max-w-4xl text-white leading-[1.1]">
            The accelerator that helps women founders <span className="italic" style={{ color: '#C6A75C' }}>build global</span> ventures.
          </h1>

          <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-10 font-light">
            An elite ecosystem connecting visionary leaders with borderless capital, mentorship, and scale.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-lg transition-transform hover:-translate-y-1" style={{ backgroundColor: '#C6A75C', color: '#1F4E79' }}>
              Apply for Cohort 2026
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-lg text-white border border-white/20 hover:bg-white/10 transition-colors">
              Explore Programs
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full py-24" style={{ backgroundColor: '#F4EFE8' }}>
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="mb-16 md:text-center">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: '#C6A75C' }}>
              What Makes Us Different
            </h2>
            <p className="text-3xl md:text-4xl font-bold" style={{ color: '#1F4E79' }}>
              More than just an accelerator.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Globe, title: 'Cross-Border by Design', desc: 'Built from day one to scale across international markets without friction.' },
              { icon: Users, title: 'Diaspora-Powered Network', desc: 'Leverage the collective power of global diaspora networks.' },
              { icon: Zap, title: 'Real Access, Not Just Education', desc: 'Direct paths to capital, partners, and customers globally.' },
              { icon: Heart, title: 'Integrated Support Model', desc: 'Holistic backing for the founder, the team, and the vision.' }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col p-8 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow" style={{ border: '1px solid #D9CFC1' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(198, 167, 92, 0.1)' }}>
                  <feature.icon className="w-6 h-6" style={{ color: '#C6A75C' }} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: '#1F4E79' }}>{feature.title}</h3>
                <p className="leading-relaxed" style={{ color: '#555555' }}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
