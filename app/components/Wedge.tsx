"use client";
export default function Wedge() {
  return (
    <section
      id="otics"
      style={{ padding: "0 3rem 5rem", maxWidth: 1100, margin: "0 auto" }}
    >
      <div
        style={{
          background: "var(--p1)",
          border: "1px solid var(--border)",
          padding: "2.5rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top gradient line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background: "linear-gradient(90deg, #00e5c0, #0066ff)",
          }}
        />

        <div style={{ fontSize: ".7rem", fontFamily: "var(--font-space-mono)", color: "var(--accent)", letterSpacing: ".12em", marginBottom: "1.5rem" }}>
          THE WEDGE — OT/ICS
        </div>

        <blockquote
          style={{
            fontSize: "clamp(1.1rem, 2vw, 1.3rem)",
            fontWeight: 700,
            lineHeight: 1.5,
            marginBottom: "1.25rem",
            letterSpacing: "-.02em",
            maxWidth: 700,
            fontFamily: "var(--font-syne)",
            borderLeft: "none",
          }}
        >
          "The incumbents — Claroty, Dragos, Nozomi — all built{" "}
          <span style={{ color: "var(--accent)" }}>passive monitoring tools.</span>{" "}
          Nobody owns the OS layer.{" "}
          <span style={{ color: "var(--accent)" }}>That's the unclaimed ground.</span>"
        </blockquote>

        <p
          style={{
            color: "var(--muted)",
            fontSize: ".875rem",
            maxWidth: 620,
            lineHeight: 1.75,
            marginBottom: "2rem",
            fontFamily: "var(--font-syne)",
          }}
        >
          In operational technology environments, failure consequences are
          catastrophic — physical harm, power grid outages, supply chain collapse.
          Compliance mandates create immediate budget. And unlike IT, OT runs on
          hardware that cannot be patched, cannot run agents, and cannot tolerate
          latency. Palisade enforces at the OS layer — where no current vendor can
          reach.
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
          <WedgeStat color="#ff4d2e" label="CONSEQUENCE" value="Physical harm & outages" />
          <WedgeStat color="#ffb020" label="BUDGET DRIVER" value="Compliance mandates" />
          <WedgeStat color="var(--accent)" label="OUR POSITION" value="Zero incumbent OS depth" />
        </div>

        {/* CrowdStrike comparison */}
        <div
          style={{
            marginTop: "2rem",
            padding: "1.25rem 1.5rem",
            background: "var(--p2)",
            borderLeft: "2px solid rgba(0,229,192,.3)",
          }}
        >
          <p style={{ fontSize: ".8rem", color: "var(--muted)", lineHeight: 1.65, fontFamily: "var(--font-space-mono)" }}>
            <span style={{ color: "var(--accent)" }}>// YC FRAMING</span>
            {" "}— "We're building what CrowdStrike would have built if it started in 2025, in the one environment CrowdStrike can't touch — operational technology networks."
          </p>
        </div>
      </div>
    </section>
  );
}

function WedgeStat({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value: string;
}) {
  return (
    <div style={{ background: "var(--p2)", padding: "1.25rem" }}>
      <div style={{ fontSize: ".6rem", fontFamily: "var(--font-space-mono)", color, letterSpacing: ".1em", marginBottom: ".5rem" }}>
        {label}
      </div>
      <div style={{ fontSize: ".9rem", fontWeight: 700, fontFamily: "var(--font-syne)" }}>
        {value}
      </div>
    </div>
  );
}
