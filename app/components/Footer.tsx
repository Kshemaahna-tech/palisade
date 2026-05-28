"use client";
import { LogoMark } from "./Nav";

export default function Footer() {
  return (
    <footer
      style={{
        padding: "2rem 3rem",
        borderTop: "1px solid var(--border)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: ".8rem",
        color: "var(--muted)",
        fontFamily: "var(--font-space-mono)",
        flexWrap: "wrap",
        gap: "1rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <LogoMark size={18} />
        PALISADE © 2025
      </div>
      <div style={{ display: "flex", gap: "2rem" }}>
        {["Research", "GitHub", "LinkedIn", "Contact"].map((l) => (
          <a
            key={l}
            href="#"
            style={{ color: "var(--muted)", textDecoration: "none", transition: "color .2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            {l}
          </a>
        ))}
      </div>
    </footer>
  );
}
