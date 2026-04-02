import { Globe, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "wouter";

const barlow = { fontFamily: "'Barlow', sans-serif" };

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Community", href: "/community" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const [location] = useLocation();

  return (
    <nav
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 px-3 py-2"
      style={{ width: "calc(100% - 48px)", maxWidth: 960 }}
    >
      <Link href="/">
        <div className="liquid-glass rounded-full flex items-center gap-2 px-4 py-2 shrink-0 cursor-pointer hover:opacity-90 transition-opacity">
          <Globe size={16} className="text-white" />
          <span className="text-white text-sm font-semibold" style={barlow}>WyNcelerator</span>
        </div>
      </Link>
      <div className="liquid-glass rounded-full flex items-center gap-1 px-3 py-2 flex-1 justify-between">
        <div className="flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === "/" ? location === "/" : location.startsWith(link.href.split("#")[0]) && link.href !== "/";
            return (
              <Link key={link.label} href={link.href}>
                <button
                  className="px-3.5 py-1.5 text-sm font-medium hover:text-white transition-colors rounded-full"
                  style={{ ...barlow, color: isActive ? "#fff" : "rgba(255,255,255,0.7)" }}
                >
                  {link.label}
                </button>
              </Link>
            );
          })}
        </div>
        <Link href="/apply">
          <button
            className="flex items-center gap-1.5 bg-white text-black rounded-full px-4 py-1.5 text-sm font-medium hover:bg-white/90 transition-colors"
            style={barlow}
          >
            Apply Now <ArrowUpRight size={14} />
          </button>
        </Link>
      </div>
    </nav>
  );
}
