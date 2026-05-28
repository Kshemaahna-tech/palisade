"use client";
import { useState } from "react";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.25rem 3rem",
        borderBottom: "1px solid var(--border)",
        position: "sticky",
        top: 0,
        background: "rgba(10,12,15,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        zIndex: 100,
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: "1.2rem", letterSpacing: "-0.02em" }}>
        <LogoMark />
        PALISADE
      </div>

      {/* Desktop links */}
      <div
        style={{ display: "flex", gap: "2rem", fontSize: ".875rem", fontWeight: 500, color: "var(--muted)", fontFamily: "var(--font-syne)" }}
        className="nav-links"
      >
        {["Platform", "OT/ICS", "Research", "Company"].map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase().replace("/", "")}`}
            style={{ color: "var(--muted)", textDecoration: "none", transition: "color .2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            {l}
          </a>
        ))}
      </div>

      {/* CTA */}
      <div style={{ display: "flex", gap: ".75rem" }}>
        <a
          href="#team"
          style={{
            background: "transparent",
            color: "var(--text)",
            padding: ".5rem 1.25rem",
            fontFamily: "var(--font-syne)",
            fontWeight: 600,
            fontSize: ".8rem",
            border: "1px solid var(--border-strong)",
            cursor: "pointer",
            letterSpacing: ".02em",
            textDecoration: "none",
            transition: "all .15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--accent)";
            e.currentTarget.style.color = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--border-strong)";
            e.currentTarget.style.color = "var(--text)";
          }}
        >
          Join Beta
        </a>
        <a
          href="#contact"
          style={{
            background: "var(--accent)",
            color: "#000",
            padding: ".5rem 1.25rem",
            fontFamily: "var(--font-syne)",
            fontWeight: 700,
            fontSize: ".8rem",
            border: "none",
            cursor: "pointer",
            letterSpacing: ".02em",
            textDecoration: "none",
            transition: "all .15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#00ffd4";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--accent)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          Apply YC S25
        </a>
      </div>
    </nav>
  );
}

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        border: "2px solid var(--accent)",
        transform: "rotate(45deg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: size * 0.29,
          height: size * 0.29,
          background: "var(--accent)",
          transform: "rotate(-45deg)",
          position: "absolute",
        }}
      />
    </div>
  );
}
