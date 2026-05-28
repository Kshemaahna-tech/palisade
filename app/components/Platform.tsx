"use client";
import { useState } from "react";

const pillars = [
  {
    num: "01 / NETWORK",
    title: "Network-wide zero-trust",
    desc: "Kernel-enforced segmentation across OT, IT, and hybrid environments. Every packet, every device, every connection — verified at the OS layer, not a VLAN boundary.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width={40} height={40}>
        <rect x="2" y="2" width="36" height="36" rx="2" stroke="rgba(0,229,192,0.4)" strokeWidth="1" />
        <circle cx="20" cy="20" r="6" stroke="#00e5c0" strokeWidth="1.5" />
        <line x1="20" y1="2" x2="20" y2="14" stroke="rgba(0,229,192,0.5)" strokeWidth="1" />
        <line x1="20" y1="26" x2="20" y2="38" stroke="rgba(0,229,192,0.5)" strokeWidth="1" />
        <line x1="2" y1="20" x2="14" y2="20" stroke="rgba(0,229,192,0.5)" strokeWidth="1" />
        <line x1="26" y1="20" x2="38" y2="20" stroke="rgba(0,229,192,0.5)" strokeWidth="1" />
      </svg>
    ),
  },
  {
    num: "02 / ENDPOINT",
    title: "Individual endpoint security",
    desc: "Per-device identity, behavioral baselining, and hardware-root-of-trust attestation. Security that knows what each endpoint should look like — and enforces it.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width={40} height={40}>
        <rect x="4" y="6" width="32" height="24" rx="2" stroke="#00e5c0" strokeWidth="1.5" />
        <line x1="13" y1="30" x2="27" y2="30" stroke="rgba(0,229,192,0.5)" strokeWidth="1.5" />
        <line x1="20" y1="30" x2="20" y2="36" stroke="rgba(0,229,192,0.5)" strokeWidth="1.5" />
        <rect x="8" y="10" width="24" height="16" rx="1" fill="rgba(0,229,192,0.06)" stroke="rgba(0,229,192,0.2)" strokeWidth="1" />
        <rect x="11" y="13" width="7" height="5" rx="1" fill="rgba(0,229,192,0.2)" />
      </svg>
    ),
  },
  {
    num: "03 / AI POLICY",
    title: "Plain-English policy engine",
    desc: 'Write rules in natural language — the AI compiles them into kernel-enforced controls. "Never allow field devices to initiate outbound connections between 2am–6am" becomes a system call policy.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width={40} height={40}>
        <rect x="4" y="8" width="32" height="8" rx="2" fill="rgba(0,229,192,0.08)" stroke="rgba(0,229,192,0.3)" strokeWidth="1" />
        <rect x="4" y="20" width="22" height="8" rx="2" fill="rgba(0,102,255,0.08)" stroke="rgba(0,102,255,0.3)" strokeWidth="1" />
        <line x1="26" y1="24" x2="36" y2="24" stroke="rgba(0,229,192,0.5)" strokeWidth="1.5" />
        <line x1="33" y1="21" x2="36" y2="24" stroke="rgba(0,229,192,0.5)" strokeWidth="1.5" />
        <line x1="33" y1="27" x2="36" y2="24" stroke="rgba(0,229,192,0.5)" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    num: "04 / DATA",
    title: "Federated on-device learning",
    desc: 'Models improve across every deployment without a single byte of customer data leaving their perimeter. The objection "we can\'t send OT telemetry to the cloud" ceases to exist.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width={40} height={40}>
        <ellipse cx="20" cy="10" rx="14" ry="5" stroke="#00e5c0" strokeWidth="1.5" />
        <path d="M6 10v8c0 2.76 6.27 5 14 5s14-2.24 14-5v-8" stroke="rgba(0,229,192,0.4)" strokeWidth="1" />
        <path d="M6 18v8c0 2.76 6.27 5 14 5s14-2.24 14-5v-8" stroke="rgba(0,229,192,0.25)" strokeWidth="1" />
        <circle cx="28" cy="29" r="7" fill="var(--p1)" stroke="rgba(0,229,192,0.5)" strokeWidth="1.5" />
        <path d="M25 29l2 2 4-3.5" stroke="#00e5c0" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Platform() {
  return (
    <section
      id="platform"
      style={{ padding: "5rem 3rem", maxWidth: 1100, margin: "0 auto" }}
    >
      <div style={{ fontSize: ".7rem", fontFamily: "var(--font-space-mono)", color: "var(--accent)", letterSpacing: ".12em", marginBottom: "1.25rem" }}>
        PLATFORM — FOUR PILLARS
      </div>
      <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800, letterSpacing: "-.03em", marginBottom: "1rem", lineHeight: 1.1, fontFamily: "var(--font-syne)" }}>
        Security built into the OS.
        <br />
        Not bolted on top.
      </h2>
      <p style={{ color: "var(--muted)", maxWidth: 500, lineHeight: 1.7, marginBottom: "3rem", fontFamily: "var(--font-syne)" }}>
        Four coordinated layers, deployable modularly — start with the wedge that
        matters most, expand to full-system coverage over time.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
        }}
      >
        {pillars.map((p) => (
          <PillarCard key={p.num} {...p} />
        ))}
      </div>
    </section>
  );
}

function PillarCard({
  num,
  title,
  desc,
  icon,
}: {
  num: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "var(--p2)" : "var(--p1)",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
        transition: "background .2s",
        cursor: "default",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 3,
          height: "100%",
          background: hovered ? "var(--accent)" : "transparent",
          transition: "background .2s",
        }}
      />
      <div style={{ fontSize: ".65rem", fontFamily: "var(--font-space-mono)", color: "var(--muted)", letterSpacing: ".1em", marginBottom: "1rem" }}>
        {num}
      </div>
      <div style={{ marginBottom: "1.25rem" }}>{icon}</div>
      <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: ".625rem", letterSpacing: "-.01em", fontFamily: "var(--font-syne)" }}>
        {title}
      </h3>
      <p style={{ fontSize: ".875rem", color: "var(--muted)", lineHeight: 1.65, fontFamily: "var(--font-syne)" }}>
        {desc}
      </p>
    </div>
  );
}
