"use client";
import { useState } from "react";

const layers = [
  {
    tag: "LAYER 01",
    name: "Kernel Security Module",
    desc: "LSM hooks, eBPF-based enforcement, hardware attestation, syscall policy compiler from AI policy engine",
    status: "ACTIVE",
    statusStyle: "live",
  },
  {
    tag: "LAYER 02",
    name: "AI Policy Engine",
    desc: "Natural-language rule intake → IR → kernel-compiled enforcement. Security engineers write English; the kernel enforces it.",
    status: "ACTIVE",
    statusStyle: "live",
  },
  {
    tag: "LAYER 03",
    name: "Federated Threat Intelligence",
    desc: "On-device model training, gradient aggregation without raw data egress, cross-deployment improvement within customer perimeter",
    status: "BETA",
    statusStyle: "beta",
  },
  {
    tag: "LAYER 04",
    name: "OT/ICS Protocol Layer",
    desc: "Modbus, DNP3, IEC 61850 deep packet inspection with kernel-enforced device identity and anomaly detection",
    status: "BETA",
    statusStyle: "beta",
  },
  {
    tag: "LAYER 05",
    name: "Full Network OS",
    desc: "Unified control plane across OT/IT boundaries. AI-native routing, posture management, and compliance automation at scale.",
    status: "ROADMAP",
    statusStyle: "dev",
  },
];

const statusColors: Record<string, { color: string; border: string; bg: string }> = {
  live: { color: "var(--accent)", border: "rgba(0,229,192,.3)", bg: "rgba(0,229,192,.06)" },
  beta: { color: "#ffb020", border: "rgba(255,176,32,.3)", bg: "rgba(255,176,32,.06)" },
  dev: { color: "var(--muted)", border: "var(--border)", bg: "transparent" },
};

export default function Architecture() {
  return (
    <section style={{ padding: "0 3rem 5rem", maxWidth: 1100, margin: "0 auto" }}>
      <div
        style={{
          background: "var(--p1)",
          border: "1px solid var(--border)",
          padding: "3rem",
        }}
      >
        <div style={{ fontSize: ".7rem", fontFamily: "var(--font-space-mono)", color: "var(--accent)", letterSpacing: ".12em", marginBottom: "1.25rem" }}>
          ARCHITECTURE
        </div>
        <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800, letterSpacing: "-.03em", marginBottom: ".75rem", lineHeight: 1.1, fontFamily: "var(--font-syne)" }}>
          Modular by design.
          <br />
          Full-stack by intent.
        </h2>
        <p style={{ color: "var(--muted)", maxWidth: 480, lineHeight: 1.7, marginBottom: "2.5rem", fontFamily: "var(--font-syne)", fontSize: ".9rem" }}>
          Deploy the wedge that unlocks your market. Each layer adds capability without replacing what came before.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
          {layers.map((l) => (
            <LayerRow key={l.tag} {...l} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LayerRow({
  tag,
  name,
  desc,
  status,
  statusStyle,
}: {
  tag: string;
  name: string;
  desc: string;
  status: string;
  statusStyle: string;
}) {
  const [hovered, setHovered] = useState(false);
  const sc = statusColors[statusStyle];
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "140px 1fr auto",
        alignItems: "center",
        gap: "1.5rem",
        background: hovered ? "var(--p3)" : "var(--p2)",
        padding: "1.25rem 1.5rem",
        borderLeft: `2px solid ${hovered ? "var(--accent)" : "transparent"}`,
        transition: "all .2s",
        cursor: "default",
      }}
    >
      <div>
        <div style={{ fontSize: ".6rem", fontFamily: "var(--font-space-mono)", letterSpacing: ".08em", color: "var(--muted)", marginBottom: ".25rem" }}>
          {tag}
        </div>
        <div style={{ fontWeight: 700, fontSize: ".9rem", fontFamily: "var(--font-syne)" }}>
          {name}
        </div>
      </div>
      <div style={{ fontSize: ".8rem", color: "var(--muted)", lineHeight: 1.55, fontFamily: "var(--font-syne)" }}>
        {desc}
      </div>
      <div
        style={{
          fontSize: ".6rem",
          fontFamily: "var(--font-space-mono)",
          padding: ".25rem .6rem",
          border: `1px solid ${sc.border}`,
          color: sc.color,
          background: sc.bg,
          whiteSpace: "nowrap",
          letterSpacing: ".06em",
        }}
      >
        {status}
      </div>
    </div>
  );
}
