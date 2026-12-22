"use client";

import { useState, useRef } from "react";

const PEYOTE_YELLOW = "#eac52b";
const PEYOTE_TEXT_DARK = "#7a6100";

const LIGHT_CONCEPTS = [
  {
    key: "ILLUMINATION",
    label: "Illumination",
    desc: "Radiating clarity that turns bleak horizons into vivid, shared spaces.",
  },
  {
    key: "WARMTH",
    label: "Warmth",
    desc: "An open invitation to gather, create, and feel genuinely alive together.",
  },
  {
    key: "EXPRESSION",
    label: "Expression",
    desc: "Turning inner joy, humour, and story into colour, print, and movement.",
  },
  {
    key: "VITALITY",
    label: "Vitality",
    desc: "High-energy presence that chooses momentum and creative curiosity over apathy.",
  },
];

const FOLK_MOTIFS = [
  {
    key: "SUNBURST",
    label: "Sunburst Star",
    desc: "Eight-point radial geometry inspired by Southwestern textile symmetry and desert light.",
  },
  {
    key: "TERRACE",
    label: "Stepped Terrace",
    desc: "Echoes of canyon horizons and hand-woven stair motifs marking rising energy.",
  },
  {
    key: "WOVEN",
    label: "Woven Rhythm",
    desc: "Balanced interlocking geometric borders grounded in craft and visual cadence.",
  },
  {
    key: "BEADWORK",
    label: "Beadwork Ring",
    desc: "Repetitive luminous points celebrating patience, pattern, and shared making.",
  },
];

const CELEBRATION_NODES = [
  { key: "JOY", label: "Joy", desc: "Treating existence itself as an occasion worth dressing for and laughing about." },
  { key: "CREATIVITY", label: "Creativity", desc: "Building fresh colour, music, and graphic worlds out of raw everyday material." },
  { key: "COMMUNITY", label: "Community", desc: "Experiences multiply when shared — warmth grows outward in concentric circles." },
  { key: "OPTIMISM", label: "Optimism", desc: "Not ignoring chaos, but refusing to let it extinguish imagination and hope." },
];

export default function PeyoteIdentity() {
  const [lightConcept, setLightConcept] = useState("ILLUMINATION");
  const [sunPos, setSunPos] = useState({ x: 50, y: 50 });
  const lightBoxRef = useRef(null);

  const [motif, setMotif] = useState("SUNBURST");
  const [valueNode, setValueNode] = useState("JOY");

  const activeLight = LIGHT_CONCEPTS.find((c) => c.key === lightConcept) || LIGHT_CONCEPTS[0];
  const activeMotif = FOLK_MOTIFS.find((m) => m.key === motif) || FOLK_MOTIFS[0];
  const activeValue = CELEBRATION_NODES.find((n) => n.key === valueNode) || CELEBRATION_NODES[0];

  const handleLightMove = (e) => {
    if (!lightBoxRef.current) return;
    const rect = lightBoxRef.current.getBoundingClientRect();
    const x = Math.max(20, Math.min(80, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(22, Math.min(78, ((e.clientY - rect.top) / rect.height) * 100));
    setSunPos({ x, y });
  };

  return (
    <section
      style={{
        background: "#f1ebdd",
        color: "#171719",
        padding: "clamp(48px, 6vw, 72px) 0",
        borderBottom: "1px solid #c9c1b0",
      }}
    >
      <style>{`
        .peyote-id-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        @keyframes peyoteSunSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes peyoteGlowPulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.12); opacity: 1; }
        }
        .peyote-sun-spin {
          transform-origin: 50% 50%;
          animation: peyoteSunSpin 44s linear infinite;
        }
        .peyote-glow-pulse {
          transform-origin: 50% 50%;
          animation: peyoteGlowPulse 3.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .peyote-sun-spin,
          .peyote-glow-pulse { animation: none !important; }
        }
        @media (max-width: 1024px) {
          .peyote-id-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="hack-container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "28px",
          }}
        >
          <div>
            <div className="hack-eyebrow" style={{ color: PEYOTE_TEXT_DARK, marginBottom: "8px" }}>
              HOUSE IDENTITY
            </div>
            <h2 className="hack-section-title" style={{ color: "#171719", maxWidth: "560px" }}>
              JOY, EXPRESSION
              <br />
              &amp; VITALITY.
            </h2>
          </div>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
              lineHeight: "19px",
              color: "#4e4a44",
              maxWidth: "360px",
            }}
          >
            Peyote brings warmth, humour, and creative energy into every room. Explore the
            three solar pillars of the Optimists below.
          </p>
        </div>

        <div className="peyote-id-grid">
          {/* CARD 1 — LIGHT */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(234,197,43,0.4)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  ELEMENTAL ARCHETYPE
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  LIGHT
                </div>
              </div>
              <span style={{ border: "1px solid rgba(241,235,221,0.22)", padding: "3px 7px", fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                HOVER / TAP
              </span>
            </div>

            <div
              ref={lightBoxRef}
              onPointerMove={handleLightMove}
              onPointerDown={handleLightMove}
              style={{
                position: "relative",
                height: "220px",
                overflow: "hidden",
                cursor: "crosshair",
                background: `radial-gradient(circle at ${sunPos.x}% ${sunPos.y}%, rgba(234,197,43,0.34) 0%, rgba(120,90,10,0.2) 30%, #14120b 72%)`,
                borderTop: "1px solid rgba(234,197,43,0.18)",
                borderBottom: "1px solid rgba(234,197,43,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg viewBox="0 0 240 200" width="220" height="190" aria-hidden="true">
                <g className="peyote-sun-spin">
                  {Array.from({ length: 16 }).map((_, i) => {
                    const angle = (i * 22.5 * Math.PI) / 180;
                    return (
                      <line
                        key={i}
                        x1="120"
                        y1="100"
                        x2={120 + Math.cos(angle) * 78}
                        y2={100 + Math.sin(angle) * 78}
                        stroke={PEYOTE_YELLOW}
                        strokeWidth={i % 2 === 0 ? "1" : "0.6"}
                        opacity={i % 2 === 0 ? "0.55" : "0.3"}
                      />
                    );
                  })}
                </g>
                <circle className="peyote-glow-pulse" cx="120" cy="100" r="50" fill="none" stroke="#facc15" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="120" cy="100" r="30" fill="rgba(234,197,43,0.15)" stroke={PEYOTE_YELLOW} strokeWidth="1.2" />
                <circle cx="120" cy="100" r="7" fill="#fef08a" />
              </svg>
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {LIGHT_CONCEPTS.map((c) => {
                  const active = c.key === lightConcept;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setLightConcept(c.key)}
                      style={{
                        background: active ? PEYOTE_YELLOW : "transparent",
                        color: active ? "#171719" : "rgba(241,235,221,0.75)",
                        border: `1px solid ${active ? PEYOTE_YELLOW : "rgba(241,235,221,0.2)"}`,
                        padding: "4px 7px",
                        fontFamily: "var(--font-sans)",
                        fontSize: "9px",
                        fontWeight: 700,
                        letterSpacing: "0.9px",
                        textTransform: "uppercase",
                        cursor: "pointer",
                      }}
                    >
                      {c.key}
                    </button>
                  );
                })}
              </div>
              <p style={{ fontSize: "11.5px", lineHeight: "17px", color: "rgba(241,235,221,0.8)", minHeight: "36px" }}>
                <strong style={{ color: "#f1ebdd" }}>{activeLight.label}:</strong> {activeLight.desc}
              </p>
            </div>
          </div>

          {/* CARD 2 — SOUTHWESTERN FOLK ART */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(234,197,43,0.4)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  CULTURAL ROOT
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase", lineHeight: 1.05 }}>
                  SOUTHWESTERN
                  <br />
                  FOLK ART
                </div>
              </div>
              <span style={{ border: "1px solid rgba(241,235,221,0.22)", padding: "3px 7px", fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                SELECT MOTIF
              </span>
            </div>

            <div
              style={{
                height: "202px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#16140d",
                borderTop: "1px solid rgba(234,197,43,0.18)",
                borderBottom: "1px solid rgba(234,197,43,0.18)",
              }}
            >
              <svg viewBox="0 0 280 200" width="100%" height="100%" style={{ maxWidth: "260px" }} aria-label="Southwestern geometric motif">
                {/* Stepped terrace lines */}
                <g style={{ opacity: motif === "TERRACE" ? 1 : 0.35, transition: "opacity 0.3s ease" }}>
                  <polyline points="55,155 85,155 85,130 115,130 115,105 140,105 165,105 165,130 195,130 195,155 225,155" fill="none" stroke={PEYOTE_YELLOW} strokeWidth={motif === "TERRACE" ? "1.8" : "0.9"} />
                  <polyline points="55,45 85,45 85,70 115,70 115,95 140,95 165,95 165,70 195,70 195,45 225,45" fill="none" stroke="#eab308" strokeWidth={motif === "TERRACE" ? "1.8" : "0.9"} />
                </g>

                {/* Woven border frame */}
                <g style={{ opacity: motif === "WOVEN" ? 1 : 0.35, transition: "opacity 0.3s ease" }}>
                  <rect x="64" y="34" width="152" height="132" fill="none" stroke="#facc15" strokeWidth={motif === "WOVEN" ? "1.6" : "0.8"} strokeDasharray="6 4" />
                </g>

                {/* Eight-point sunburst star */}
                <g style={{ opacity: motif === "SUNBURST" ? 1 : 0.55, transition: "opacity 0.3s ease" }}>
                  <polygon
                    points="140,46 153,82 192,100 153,118 140,154 127,118 88,100 127,82"
                    fill="rgba(234,197,43,0.22)"
                    stroke="#fef08a"
                    strokeWidth={motif === "SUNBURST" ? "1.6" : "0.9"}
                  />
                </g>

                {/* Beadwork ring dots */}
                <g style={{ opacity: motif === "BEADWORK" ? 1 : 0.45, transition: "opacity 0.3s ease" }}>
                  {Array.from({ length: 12 }).map((_, i) => {
                    const angle = (i * 30 * Math.PI) / 180;
                    return (
                      <circle
                        key={i}
                        cx={140 + Math.cos(angle) * 32}
                        cy={100 + Math.sin(angle) * 32}
                        r={motif === "BEADWORK" ? "2.6" : "1.8"}
                        fill={PEYOTE_YELLOW}
                      />
                    );
                  })}
                  <circle cx="140" cy="100" r="4" fill="#fef08a" />
                </g>
              </svg>
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {FOLK_MOTIFS.map((m) => {
                  const active = m.key === motif;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setMotif(m.key)}
                      style={{
                        background: active ? PEYOTE_YELLOW : "transparent",
                        color: active ? "#171719" : "rgba(241,235,221,0.75)",
                        border: `1px solid ${active ? PEYOTE_YELLOW : "rgba(241,235,221,0.2)"}`,
                        padding: "4px 7px",
                        fontFamily: "var(--font-sans)",
                        fontSize: "9px",
                        fontWeight: 700,
                        letterSpacing: "0.9px",
                        textTransform: "uppercase",
                        cursor: "pointer",
                      }}
                    >
                      {m.key}
                    </button>
                  );
                })}
              </div>
              <p style={{ fontSize: "11.5px", lineHeight: "17px", color: "rgba(241,235,221,0.8)", minHeight: "36px" }}>
                <strong style={{ color: "#f1ebdd" }}>{activeMotif.label}:</strong> {activeMotif.desc}
              </p>
            </div>
          </div>

          {/* CARD 3 — CELEBRATION */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(234,197,43,0.4)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  CORE VALUES
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  CELEBRATION
                </div>
              </div>
              <span style={{ border: "1px solid rgba(241,235,221,0.22)", padding: "3px 7px", fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                SELECT NODE
              </span>
            </div>

            <div
              style={{
                position: "relative",
                height: "220px",
                background: "#16140d",
                borderTop: "1px solid rgba(234,197,43,0.18)",
                borderBottom: "1px solid rgba(234,197,43,0.18)",
              }}
            >
              <svg viewBox="0 0 320 220" width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
                <circle cx="160" cy="110" r="64" fill="none" stroke="rgba(234,197,43,0.25)" strokeWidth="1" />
                <circle cx="160" cy="110" r="34" fill="none" stroke="rgba(234,197,43,0.22)" strokeWidth="1" strokeDasharray="3 4" />
                <line x1="160" y1="36" x2="160" y2="184" stroke="rgba(234,197,43,0.22)" strokeWidth="1" />
                <line x1="60" y1="110" x2="260" y2="110" stroke="rgba(234,197,43,0.22)" strokeWidth="1" />
                <circle cx="160" cy="110" r="14" fill="rgba(234,197,43,0.2)" stroke={PEYOTE_YELLOW} strokeWidth="1.2" />
                <circle cx="160" cy="110" r="3.5" fill="#fef08a" />
              </svg>

              {CELEBRATION_NODES.map((node) => {
                const isActive = node.key === valueNode;
                const pos =
                  node.key === "JOY"
                    ? { top: "14px", left: "50%", transform: "translateX(-50%)" }
                    : node.key === "COMMUNITY"
                      ? { bottom: "14px", left: "50%", transform: "translateX(-50%)" }
                      : node.key === "OPTIMISM"
                        ? { left: "14px", top: "50%", transform: "translateY(-50%)" }
                        : { right: "14px", top: "50%", transform: "translateY(-50%)" };

                return (
                  <button
                    key={node.key}
                    type="button"
                    onClick={() => setValueNode(node.key)}
                    style={{
                      position: "absolute",
                      ...pos,
                      background: isActive ? PEYOTE_YELLOW : "#171719",
                      color: isActive ? "#171719" : "rgba(241,235,221,0.82)",
                      border: `1px solid ${isActive ? PEYOTE_YELLOW : "rgba(241,235,221,0.24)"}`,
                      padding: "4px 8px",
                      fontFamily: "var(--font-sans)",
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.8px",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      zIndex: 4,
                    }}
                  >
                    {node.key}
                  </button>
                );
              })}
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", alignItems: "flex-start", marginTop: "auto" }}>
              <p style={{ fontSize: "11.5px", lineHeight: "17px", color: "rgba(241,235,221,0.8)", minHeight: "36px" }}>
                <strong style={{ color: "#f1ebdd" }}>{activeValue.label}:</strong> {activeValue.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
