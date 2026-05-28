"use client";
import { useState } from "react";
import { BtnPrimary, BtnGhost } from "./Hero";

export default function CTA() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production wire this to your actual form handler
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      style={{
        padding: "5rem 3rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid var(--border)",
      }}
    >
      {/* Watermark */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "clamp(6rem, 18vw, 14rem)",
          fontWeight: 800,
          color: "rgba(255,255,255,.015)",
          letterSpacing: "-.05em",
          pointerEvents: "none",
          whiteSpace: "nowrap",
          fontFamily: "var(--font-syne)",
          userSelect: "none",
        }}
      >
        PALISADE
      </div>

      <div style={{ position: "relative", maxWidth: 560, margin: "0 auto" }}>
        <div style={{ fontSize: ".7rem", fontFamily: "var(--font-space-mono)", color: "var(--accent)", letterSpacing: ".12em", marginBottom: "1.5rem" }}>
          JOIN US
        </div>

        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontWeight: 800,
            letterSpacing: "-.04em",
            marginBottom: "1rem",
            lineHeight: 1.1,
            fontFamily: "var(--font-syne)",
          }}
        >
          The OS layer is
          <br />
          <span style={{ color: "var(--accent)" }}>unclaimed.</span>
          <br />
          We&apos;re claiming it.
        </h2>

        <p style={{ color: "var(--muted)", maxWidth: 440, margin: "0 auto 2.5rem", lineHeight: 1.7, fontFamily: "var(--font-syne)" }}>
          Become a design partner. Get early kernel access. Shape the roadmap. Two
          partners active — next cohort deploying by end of summer.
        </p>

        {submitted ? (
          <div
            style={{
              padding: "1.5rem",
              background: "rgba(0,229,192,.06)",
              border: "1px solid rgba(0,229,192,.2)",
              color: "var(--accent)",
              fontFamily: "var(--font-space-mono)",
              fontSize: ".85rem",
              letterSpacing: ".04em",
            }}
          >
            ✓ REQUEST RECEIVED — WE&apos;LL BE IN TOUCH WITHIN 48 HOURS
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--border)", border: "1px solid var(--border)", marginBottom: "1.5rem" }}>
            <input
              type="email"
              placeholder="your@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                background: "var(--p1)",
                border: "none",
                padding: "1rem 1.25rem",
                color: "var(--text)",
                fontFamily: "var(--font-syne)",
                fontSize: ".875rem",
                outline: "none",
              }}
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              style={{
                background: "var(--p1)",
                border: "none",
                padding: "1rem 1.25rem",
                color: role ? "var(--text)" : "var(--muted)",
                fontFamily: "var(--font-syne)",
                fontSize: ".875rem",
                outline: "none",
                appearance: "none",
                cursor: "pointer",
              }}
            >
              <option value="" disabled>Select your environment...</option>
              <option value="ot">OT / ICS / SCADA</option>
              <option value="enterprise">Enterprise IT</option>
              <option value="healthcare">Healthcare</option>
              <option value="utilities">Utilities / Energy</option>
              <option value="other">Other</option>
            </select>
            <button
              type="submit"
              style={{
                background: "var(--accent)",
                color: "#000",
                padding: "1rem 1.25rem",
                fontFamily: "var(--font-syne)",
                fontWeight: 700,
                fontSize: ".875rem",
                border: "none",
                cursor: "pointer",
                letterSpacing: ".02em",
                transition: "background .15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#00ffd4")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
            >
              Request Design Partner Access →
            </button>
          </form>
        )}

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <BtnGhost href="mailto:team@palisade.ai">Contact the Team</BtnGhost>
          <BtnPrimary href="https://ycombinator.com">YC Application</BtnPrimary>
        </div>
      </div>
    </section>
  );
}
