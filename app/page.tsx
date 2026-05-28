"use client";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Platform from "./components/Platform";
import Architecture from "./components/Architecture";
import Wedge from "./components/Wedge";
import Team from "./components/Team";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <div style={{ height: "1px", background: "var(--border)", margin: "0 3rem" }} />
      <Platform />
      <Architecture />
      <Wedge />
      <Team />
      <CTA />
      <Footer />
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </main>
  );
}
