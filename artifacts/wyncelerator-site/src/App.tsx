import { Switch, Route, Router as WouterRouter } from "wouter";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Programs from "@/pages/Programs";
import Apply from "@/pages/Apply";
import Community from "@/pages/Community";
import Resources from "@/pages/Resources";
import Contact from "@/pages/Contact";
import { Agentation } from "agentation";

function NotFound() {
  return (
    <div style={{ minHeight: "100vh", background: "#F4EFE8", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 1.5rem", fontFamily: "'Inter', sans-serif" }}>
      <div>
        <h1 style={{ color: "#1F4E79", fontSize: "4rem", marginBottom: 16, fontWeight: 800, letterSpacing: "-0.03em" }}>404</h1>
        <p style={{ color: "#888", fontSize: "0.9rem", marginBottom: 32 }}>Page not found.</p>
        <a href="/" style={{ background: "#C6A75C", color: "#1F4E79", fontWeight: 700, fontSize: "0.9rem", padding: "12px 24px", borderRadius: 5, textDecoration: "none" }}>
          Back to Home
        </a>
      </div>
    </div>
  );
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
      <Router />
      {import.meta.env.DEV && <Agentation />}
    </WouterRouter>
  );
}

export default App;
