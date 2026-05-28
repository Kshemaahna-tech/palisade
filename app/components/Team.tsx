"use client";
import { useState } from "react";

const founders = [
  {
    initials: "PR",
    name: "Prince",
    role: "CO-FOUNDER / OS ENGINEERING",
    bio: "Built a custom OS from scratch out of frustration with broken security tooling. That frustration became Palisade. Leads systems architecture and kernel-level security research.",
    accentColor: "var(--accent)",
    accentBg: "rgba(0,229,192,.1)",
  },
  {
    initials: "KS",
    name: "Kshemaahna",
    role: "CO-FOUNDER / COMPUTER ARCHITECTURE",
    bio: "Computer architecture and software engineering. Spent years in enterprise environments watching the gap between what security tools can see and what they can actually enforce. Here to close it.",
    accentColor: "var(--accent2)",
    accentBg: "rgba(0,102,255,.1)",
  },
  {
    initials: "HE",
    name: "Henry",
    role: "CO-FOUNDER / ML RESEARCH",
    bio: "ML research at Caltech. Leads the AI systems behind Palisade's threat detection and policy engine — the intelligence that makes kernel-enforced security actually adaptive.",
    accentColor: "#ffb020",
    accentBg: "rgba(255,176,32,.1)",
  },
];

export default function Team() {
  return (
    <section
      id="team"
      style={{ padding: "5rem 3rem", maxWidth: 1100, margin: "0 auto" }}
    >
      <div style={{ fontSize: ".7rem", fontFamily: "var(--font-space-mono)", color: "var(--accent)", letterSpacing: ".12em", marginBottom: "1.25rem" }}>
        TEAM
      </div>
      <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800, letterSpacing: "-.03em", marginBottom: "1rem", lineHeight: 1.1, fontFamily: "var(--font-syne)" }}>
        Built by OS engineers
        <br />
        and ML researchers.
      </h2>
      <p style={{ color: "var(--muted)", maxWidth: 480, lineHeight: 1.7, marginBottom: "2.5rem", fontFamily: "var(--font-syne)" }}>
        Three Caltech co-founders going full-time. Security is not the feature —
        it's the foundation.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
        }}
      >
        {founders.map((f) => (
          <FounderCard key={f.name} {...f} />
        ))}
      </div>
    </section>
  );
}

function FounderCard({
  initials,
  name,
  role,
  bio,
  accentColor,
}: {
  initials: string;
  name: string;
  role: string;
  bio: string;
  accentColor: string;
  accentBg: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "var(--p2)" : "var(--p1)",
        padding: "2rem",
        transition: "background .2s",
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          border: `1.5px solid ${accentColor}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-space-mono)",
          fontSize: ".8rem",
          color: accentColor,
          marginBottom: "1.25rem",
          letterSpacing: ".05em",
          transition: "background .2s",
          background: hovered ? `${accentColor}15` : "transparent",
        }}
      >
        {initials}
      </div>
      <div style={{ fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-.02em", marginBottom: ".25rem", fontFamily: "var(--font-syne)" }}>
        {name}
      </div>
      <div style={{ fontSize: ".65rem", fontFamily: "var(--font-space-mono)", color: accentColor, letterSpacing: ".08em", marginBottom: "1rem" }}>
        {role}
      </div>
      <p style={{ fontSize: ".825rem", color: "var(--muted)", lineHeight: 1.65, fontFamily: "var(--font-syne)" }}>
        {bio}
      </p>
    </div>
  );
}
