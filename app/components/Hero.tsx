"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (!gridRef.current) return;
      const rect = gridRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      gridRef.current.style.maskImage = `radial-gradient(ellipse 55% 50% at ${x}% ${y}%, black 30%, transparent 100%)`;
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return (
    <section
      style={{
        padding: "7rem 3rem 5rem",
        maxWidth: 1100,
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* Animated grid background */}
      <div
        ref={gridRef}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          opacity: 0.5,
          pointerEvents: "none",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
          transition: "mask-image 0.1s",
        }}
      />

      {/* Badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: ".5rem",
          background: "rgba(0,229,192,.06)",
          border: "1px solid rgba(0,229,192,.2)",
          color: "var(--accent)",
          fontSize: ".7rem",
          fontFamily: "var(--font-space-mono)",
          padding: ".375rem .875rem",
          letterSpacing: ".08em",
          marginBottom: "2rem",
        }}
      >
        <PulseDot />
        NOW RECRUITING DESIGN PARTNERS — OT/ICS &amp; ENTERPRISE
      </div>

      {/* Headline */}
      <h1
        style={{
          fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
          fontWeight: 800,
          lineHeight: 1.0,
          letterSpacing: "-.04em",
          marginBottom: "1.5rem",
          maxWidth: 800,
          fontFamily: "var(--font-syne)",
        }}
      >
        The OS layer
        <br />
        <span style={{ color: "var(--accent)" }}>nobody owns.</span>
        <br />
        <span style={{ color: "var(--muted)" }}>Until now.</span>
      </h1>

      <p
        style={{
          fontSize: "1.1rem",
          color: "var(--muted)",
          maxWidth: 540,
          lineHeight: 1.75,
          marginBottom: "2.5rem",
          fontWeight: 400,
          fontFamily: "var(--font-syne)",
        }}
      >
        Enterprises spend{" "}
        <strong style={{ color: "var(--text)", fontWeight: 600 }}>
          $70B+/year
        </strong>{" "}
        bolting security onto operating systems never designed for AI or
        zero-trust. Palisade deploys as a{" "}
        <strong style={{ color: "var(--text)", fontWeight: 600 }}>
          kernel-native security layer
        </strong>{" "}
        — modular, AI-enforced, and federated by design.
      </p>

      {/* CTAs */}
      <div
        style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4rem", flexWrap: "wrap" }}
      >
        <BtnPrimary href="#contact">Get Early Access →</BtnPrimary>
        <BtnGhost href="#platform">Read the Thesis</BtnGhost>
      </div>

      {/* Metrics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
          maxWidth: 600,
        }}
      >
        <Metric val="$70B+" label="annual spend / bolted-on security" />
        <Metric val="2" label="active design partners" />
        <Metric val="10+" label="beta waitlist, by end of summer" />
      </div>
    </section>
  );
}

function PulseDot() {
  return (
    <span
      style={{
        width: 6,
        height: 6,
        background: "var(--accent)",
        borderRadius: "50%",
        display: "inline-block",
        animation: "pulse 2s infinite",
      }}
    />
  );
}

function Metric({ val, label }: { val: string; label: string }) {
  return (
    <div style={{ background: "var(--p1)", padding: "1.25rem 1.5rem" }}>
      <div
        style={{
          fontSize: "1.75rem",
          fontWeight: 800,
          letterSpacing: "-.03em",
          color: "var(--text)",
          fontFamily: "var(--font-syne)",
        }}
      >
        {val}
      </div>
      <div
        style={{
          fontSize: ".7rem",
          color: "var(--muted)",
          fontFamily: "var(--font-space-mono)",
          marginTop: ".25rem",
          lineHeight: 1.4,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export function BtnPrimary({
  href,
  children,
  onClick,
}: {
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const styles: React.CSSProperties = {
    background: "var(--accent)",
    color: "#000",
    padding: ".625rem 1.5rem",
    fontFamily: "var(--font-syne)",
    fontWeight: 700,
    fontSize: ".875rem",
    border: "none",
    cursor: "pointer",
    letterSpacing: ".02em",
    textDecoration: "none",
    display: "inline-block",
    transition: "all .15s",
  };
  if (href) {
    return (
      <a
        href={href}
        style={styles}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#00ffd4";
          e.currentTarget.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "var(--accent)";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        {children}
      </a>
    );
  }
  return (
    <button style={styles} onClick={onClick}>
      {children}
    </button>
  );
}

export function BtnGhost({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) {
  const styles: React.CSSProperties = {
    background: "transparent",
    color: "var(--text)",
    padding: ".625rem 1.5rem",
    fontFamily: "var(--font-syne)",
    fontWeight: 600,
    fontSize: ".875rem",
    border: "1px solid var(--border-strong)",
    cursor: "pointer",
    letterSpacing: ".02em",
    textDecoration: "none",
    display: "inline-block",
    transition: "all .15s",
  };
  return (
    <a
      href={href || "#"}
      style={styles}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--accent)";
        e.currentTarget.style.color = "var(--accent)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border-strong)";
        e.currentTarget.style.color = "var(--text)";
      }}
    >
      {children}
    </a>
  );
}
