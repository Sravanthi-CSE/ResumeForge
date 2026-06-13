import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import TemplateShowcase from "../components/landing/TemplateShowcase";
import CTA from "../components/landing/CTA";
import Footer from "../components/landing/Footer";

export default function Landing({ onBuild }: { onBuild: () => void }) {
  return (
    <div style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Navbar onBuild={onBuild} />
      <Hero onBuild={onBuild} />
      <Features />
      <TemplateShowcase onBuild={onBuild} />
      <CTA onBuild={onBuild} />
      <Footer />
    </div>
  );
}
