"use client";
import { useState } from "react";

const reasons = [
  {
    num: "01",
    title: "Kernel-native enforcement",
    desc: "Security that lives at the OS layer — not a tool bolted on top. Every policy is compiled into kernel-level controls that can't be bypassed by malware running in userspace.",
  },
  {
    num: "02",
    title: "Plain-English policy engine",
    desc: 'Write rules in plain language. "Block all outbound connections from field devices after hours" becomes a kernel-enforced syscall policy — no config files, no scripting.',
  },
  {
    num: "03",
    title: "AI that never leaves your perimeter",
    desc: "Federated on-device learning means the system gets smarter with every deployment without a single byte of your data leaving your network.",
  },
  {
    num: "04",
    title: "Modular from day one",
    desc: "Deploy the layer you need now. Expand to full network OS coverage over time. No rip-and-replace — Palisade works alongside your existing infrastructure.",
  },
];

export default function SimplePage() {
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [env, setEnv] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div style={{ background: "#09090b", minHeight: "100vh", color: "#f0f0f0", fontFamily: "var(--font-syne)" }}>

      {/* Nav */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1.25rem 2.5rem", borderBottom: "1px solid rgba(255,255,255,0.06)",
        position: "sticky", top: 0, background: "rgba(9,9,11,0.9)",
        backdropFilter: "blur(10px)", zIndex: 50,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 800, fontSize: "1.05rem", letterSpacing: "-.01em" }}>
          <Diamond />
          PALISADE
        </div>
        <a
          href="#waitlist"
          style={{
            background: "#00e5c0", color: "#000", padding: ".45rem 1.1rem",
            fontWeight: 700, fontSize: ".8rem", textDecoration: "none",
            letterSpacing: ".03em", transition: "opacity .15s",
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          Join Beta
        </a>
      </nav>

      {/* Hero */}
      <section style={{
        maxWidth: 760, margin: "0 auto", padding: "6rem 2.5rem 5rem",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{
          display: "inline-block", fontSize: ".65rem", fontFamily: "var(--font-space-mono)",
          color: "#00e5c0", letterSpacing: ".12em", border: "1px solid rgba(0,229,192,.2)",
          padding: ".3rem .75rem", marginBottom: "2rem",
          background: "rgba(0,229,192,.04)",
        }}>
          PRIVATE BETA — NOW OPEN
        </div>

        <h1 style={{
          fontSize: "clamp(2.2rem, 5vw, 3.75rem)", fontWeight: 800,
          lineHeight: 1.05, letterSpacing: "-.04em", marginBottom: "1.5rem",
        }}>
          AI-native security,<br />
          <span style={{ color: "#00e5c0" }}>built into the OS.</span>
        </h1>

        <p style={{
          fontSize: "1.05rem", color: "#8a9ab0", lineHeight: 1.75,
          maxWidth: 560, marginBottom: 0,
        }}>
          Palisade is a modular security layer for enterprise networks and endpoints —
          kernel-enforced, AI-powered, and designed from the ground up for the way
          modern infrastructure actually works. No bolt-ons. No blind spots.
        </p>
      </section>

      {/* Why choose us */}
      <section style={{
        maxWidth: 760, margin: "0 auto", padding: "4.5rem 2.5rem",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <p style={{
          fontSize: ".65rem", fontFamily: "var(--font-space-mono)", color: "#00e5c0",
          letterSpacing: ".12em", marginBottom: "2.5rem",
        }}>
          WHY PALISADE
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "rgba(255,255,255,0.05)" }}>
          {reasons.map((r, i) => (
            <ReasonRow key={r.num} {...r} delay={i * 60} />
          ))}
        </div>
      </section>

      {/* Waitlist form */}
      <section
        id="waitlist"
        style={{ maxWidth: 760, margin: "0 auto", padding: "4.5rem 2.5rem 6rem" }}
      >
        <p style={{
          fontSize: ".65rem", fontFamily: "var(--font-space-mono)", color: "#00e5c0",
          letterSpacing: ".12em", marginBottom: "1.25rem",
        }}>
          BETA WAITLIST
        </p>
        <h2 style={{
          fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 800,
          letterSpacing: "-.03em", marginBottom: "1rem", lineHeight: 1.15,
        }}>
          Get early access.
        </h2>
        <p style={{ color: "#8a9ab0", lineHeight: 1.7, marginBottom: "2.5rem", maxWidth: 480, fontSize: ".95rem" }}>
          We&apos;re onboarding a small cohort of design partners this summer.
          Tell us about your environment and we&apos;ll be in touch.
        </p>

        {submitted ? (
          <div style={{
            padding: "1.75rem 2rem",
            background: "rgba(0,229,192,.05)",
            border: "1px solid rgba(0,229,192,.2)",
            display: "flex", alignItems: "center", gap: "1rem",
          }}>
            <span style={{ fontSize: "1.25rem" }}>✓</span>
            <div>
              <div style={{ fontWeight: 700, marginBottom: ".25rem" }}>You&apos;re on the list.</div>
              <div style={{ color: "#8a9ab0", fontSize: ".875rem" }}>We&apos;ll reach out within 48 hours.</div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1px", background: "rgba(255,255,255,0.06)" }}>
            <Field
              type="email"
              placeholder="Work email"
              value={email}
              onChange={setEmail}
              required
            />
            <Field
              type="text"
              placeholder="Organization name"
              value={org}
              onChange={setOrg}
              required
            />
            <select
              value={env}
              onChange={e => setEnv(e.target.value)}
              required
              style={{
                background: "#111318", border: "none", padding: "1rem 1.25rem",
                color: env ? "#f0f0f0" : "#8a9ab0",
                fontFamily: "var(--font-syne)", fontSize: ".9rem",
                outline: "none", appearance: "none", cursor: "pointer",
                borderTop: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <option value="" disabled>Your environment</option>
              <option value="ot">OT / ICS / SCADA</option>
              <option value="enterprise">Enterprise IT</option>
              <option value="healthcare">Healthcare</option>
              <option value="utilities">Utilities / Energy</option>
              <option value="finance">Financial Services</option>
              <option value="other">Other</option>
            </select>
            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "rgba(0,229,192,.5)" : "#00e5c0",
                color: "#000", padding: "1rem 1.25rem",
                fontFamily: "var(--font-syne)", fontWeight: 700,
                fontSize: ".9rem", border: "none", cursor: loading ? "wait" : "pointer",
                letterSpacing: ".02em", transition: "all .15s",
                borderTop: "1px solid rgba(255,255,255,0.06)",
              }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = "#00ffd4"; }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = "#00e5c0"; }}
            >
              {loading ? "Submitting..." : "Request Beta Access →"}
            </button>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "1.5rem 2.5rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontSize: ".75rem", color: "#8a9ab0", fontFamily: "var(--font-space-mono)",
        flexWrap: "wrap", gap: ".75rem",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Diamond size={14} />
          PALISADE © 2025
        </div>
        <span>team@palisade.ai</span>
      </footer>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}

function Field({
  type, placeholder, value, onChange, required,
}: {
  type: string; placeholder: string; value: string;
  onChange: (v: string) => void; required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={e => onChange(e.target.value)}
      required={required}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        background: focused ? "#13181f" : "#111318",
        border: "none",
        borderLeft: focused ? "2px solid #00e5c0" : "2px solid transparent",
        padding: "1rem 1.25rem",
        color: "#f0f0f0",
        fontFamily: "var(--font-syne)",
        fontSize: ".9rem",
        outline: "none",
        transition: "all .15s",
        width: "100%",
      }}
    />
  );
}

function ReasonRow({
  num, title, desc, delay,
}: {
  num: string; title: string; desc: string; delay: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "grid", gridTemplateColumns: "48px 1fr",
        gap: "1.25rem", padding: "1.5rem",
        background: hovered ? "#111318" : "#0d0f12",
        borderLeft: hovered ? "2px solid #00e5c0" : "2px solid transparent",
        transition: "all .18s", cursor: "default",
        animation: `fadeUp .5s ease both`,
        animationDelay: `${delay}ms`,
      }}
    >
      <div style={{
        fontSize: ".65rem", fontFamily: "var(--font-space-mono)",
        color: "#00e5c0", letterSpacing: ".06em", paddingTop: ".2rem",
      }}>
        {num}
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: ".95rem", marginBottom: ".5rem", letterSpacing: "-.01em" }}>
          {title}
        </div>
        <div style={{ fontSize: ".85rem", color: "#8a9ab0", lineHeight: 1.65 }}>
          {desc}
        </div>
      </div>
    </div>
  );
}

function Diamond({ size = 22 }: { size?: number }) {
  return (
    <div style={{
      width: size, height: size,
      border: "1.5px solid #00e5c0",
      transform: "rotate(45deg)",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, position: "relative",
    }}>
      <div style={{
        width: size * 0.28, height: size * 0.28,
        background: "#00e5c0",
        transform: "rotate(-45deg)",
        position: "absolute",
      }} />
    </div>
  );
}
