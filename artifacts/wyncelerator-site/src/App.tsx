import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { Nav } from "@/components/Nav";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Programs from "@/pages/Programs";
import Apply from "@/pages/Apply";
import Community from "@/pages/Community";
import Resources from "@/pages/Resources";
import Contact from "@/pages/Contact";

function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-center px-6">
      <div>
        <h1 className="text-white text-6xl mb-4" style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}>404</h1>
        <p className="text-white/60 text-sm mb-8" style={{ fontFamily: "'Barlow', sans-serif" }}>Page not found.</p>
        <a href="/" className="liquid-glass-strong rounded-full px-6 py-3 text-white text-sm font-medium hover:opacity-90 transition-opacity"
          style={{ fontFamily: "'Barlow', sans-serif" }}>
          Back to Home
        </a>
      </div>
    </div>
  );
}

const LAUNCHIFY_ROUTES = ["/", "/programs", "/apply", "/community", "/resources", "/contact"];

function AppNav() {
  const [location] = useLocation();
  const isLaunchify = LAUNCHIFY_ROUTES.some((r) => location === r || location.startsWith(r + "/"));
  if (isLaunchify) return null;
  return <Nav />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/programs" component={Programs} />
      <Route path="/apply" component={Apply} />
      <Route path="/community" component={Community} />
      <Route path="/resources" component={Resources} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <AppNav />
      <Router />
    </WouterRouter>
  );
}

export default App;
