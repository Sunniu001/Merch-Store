"use client";

import { useState, useRef } from "react";

const DATURA_BLUE = "#1858d4";

const WATER_CONCEPTS = [
  {
    key: "REFLECTION",
    label: "Reflection",
    desc: "Still water mirrors the cosmos without distortion, revealing what haste overlooks.",
  },
  {
    key: "DEPTH",
    label: "Depth",
    desc: "Meaning lives beneath the surface—requiring patience to descend and clarity to observe.",
  },
  {
    key: "ADAPTABILITY",
    label: "Adaptability",
    desc: "Water takes the shape of every vessel while keeping its essential nature unchanged.",
  },
  {
    key: "CONTINUITY",
    label: "Continuity",
    desc: "Every ripple touches the shore eventually; thought, memory, and consequence move as one current.",
  },
];

const GEOMETRY_MOTIFS = [
  {
    key: "LOTUS",
    label: "Lotus Symmetry",
    desc: "Botanical emergence from still water—ordered growth anchored in radial balance.",
  },
  {
    key: "STEPWELL",
    label: "Stepwell Lattice",
    desc: "Inverted architectural geometry mirroring sky into stone, descending toward quiet depth.",
  },
  {
    key: "ORBIT",
    label: "Orbital Rings",
    desc: "Concentric celestial paths linking terrestrial cycles with distant planetary rhythms.",
  },
  {
    key: "BINDU",
    label: "Central Bindu",
    desc: "The still point of origin from which pattern, inquiry, and form radiate outward.",
  },
];

const INQUIRY_NODES = [
  {
    key: "OBSERVATION",
    label: "Observation",
    desc: "Noticing subtle shifts in light, form, and behaviour before rushing to terrestrial conclusions.",
    x: 160,
    y: 34,
  },
  {
    key: "KNOWLEDGE",
    label: "Knowledge",
    desc: "Accumulating grounded understanding through patient questioning, study, and dialogue.",
    x: 274,
    y: 120,
  },
  {
    key: "REFLECTION",
    label: "Reflection",
    desc: "Weighing relationships and consequences until noise settles into coherent insight.",
    x: 160,
    y: 206,
  },
  {
    key: "PATTERN",
    label: "Pattern Recognition",
    desc: "Tracing recurring signals across nature, culture, and time to map systems within systems.",
    x: 46,
    y: 120,
  },
];

export default function DaturaIdentity() {
  const [waterConcept, setWaterConcept] = useState("REFLECTION");
  const [ripplePos, setRipplePos] = useState({ x: 50, y: 50 });
  const [ripplePulse, setRipplePulse] = useState(0);
  const waterBoxRef = useRef(null);

  const [motif, setMotif] = useState("LOTUS");
  const [inquiryNode, setInquiryNode] = useState("OBSERVATION");

  const activeWater = WATER_CONCEPTS.find((c) => c.key === waterConcept) || WATER_CONCEPTS[0];
  const activeMotif = GEOMETRY_MOTIFS.find((m) => m.key === motif) || GEOMETRY_MOTIFS[0];
  const activeInquiry = INQUIRY_NODES.find((n) => n.key === inquiryNode) || INQUIRY_NODES[0];

  const handleWaterMove = (e) => {
    if (!waterBoxRef.current) return;
    const rect = waterBoxRef.current.getBoundingClientRect();
    const x = Math.max(15, Math.min(85, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(18, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));
    setRipplePos({ x, y });
  };

  const handleWaterTap = (e) => {
    handleWaterMove(e);
    setRipplePulse((p) => p + 1);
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
        .datura-id-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        @keyframes daturaRippleExpand {
          0% { transform: translate(-50%, -50%) scale(0.35); opacity: 0.85; }
          100% { transform: translate(-50%, -50%) scale(1.65); opacity: 0; }
        }
        @keyframes daturaWaveDrift {
          0%, 100% { transform: translateX(-3%); }
          50% { transform: translateX(3%); }
        }
        @keyframes daturaSlowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes daturaPulseSoft {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }
        .datura-ripple-ring {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(147, 197, 253, 0.55);
          pointer-events: none;
          animation: daturaRippleExpand 4.2s ease-out infinite;
        }
        .datura-wave-svg {
          animation: daturaWaveDrift 9s ease-in-out infinite;
        }
        .datura-spin-slow {
          transform-origin: 140px 110px;
          animation: daturaSlowSpin 38s linear infinite;
        }
        .datura-pulse-soft {
          animation: daturaPulseSoft 3.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .datura-ripple-ring,
          .datura-wave-svg,
          .datura-spin-slow,
          .datura-pulse-soft {
            animation: none !important;
          }
        }
        @media (max-width: 1024px) {
          .datura-id-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="hack-container">
        {/* Section Header */}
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
            <div className="hack-eyebrow" style={{ color: DATURA_BLUE, marginBottom: "8px" }}>
              HOUSE IDENTITY
            </div>
            <h2 className="hack-section-title" style={{ color: "#171719", maxWidth: "560px" }}>
              OBSERVATION, KNOWLEDGE
              <br />
              &amp; CONTINUITY.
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
            Datura represents reflection and understanding. Explore the three pillars of the
            House — touch or hover each system to reveal its underlying principles.
          </p>
        </div>

        {/* 3 Interactive Cards */}
        <div className="datura-id-grid">
          {/* CARD 1 — WATER / ELEMENTAL ARCHETYPE */}
          <div
            style={{
              background: "#171719",
              color: "#f1ebdd",
              border: "1px solid rgba(24,88,212,0.35)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                padding: "16px 18px 12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "8px",
              }}
            >
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  ELEMENTAL ARCHETYPE
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  WATER
                </div>
              </div>
              <span
                style={{
                  border: "1px solid rgba(241,235,221,0.22)",
                  padding: "3px 7px",
                  fontSize: "9px",
                  fontWeight: 600,
                  letterSpacing: "1px",
                  color: "#85817b",
                }}
              >
                HOVER / TAP
              </span>
            </div>

            {/* Interactive Water Ripple Stage */}
            <div
              ref={waterBoxRef}
              onPointerMove={handleWaterMove}
              onPointerDown={handleWaterTap}
              style={{
                position: "relative",
                height: "220px",
                overflow: "hidden",
                cursor: "crosshair",
                background:
                  "radial-gradient(circle at 50% 45%, #12346e 0%, #091733 55%, #071022 100%)",
                borderTop: "1px solid rgba(147,197,253,0.12)",
                borderBottom: "1px solid rgba(147,197,253,0.12)",
              }}
            >
              {/* Subtle fluid wave lines */}
              <svg
                className="datura-wave-svg"
                viewBox="0 0 400 220"
                preserveAspectRatio="none"
                style={{ position: "absolute", inset: "-10px", width: "110%", height: "110%", opacity: 0.25, pointerEvents: "none" }}
              >
                <path d="M0,55 Q100,40 200,55 T400,55" fill="none" stroke="#60a5fa" strokeWidth="1" />
                <path d="M0,110 Q100,128 200,110 T400,110" fill="none" stroke="#93c5fd" strokeWidth="0.9" strokeDasharray="3 5" />
                <path d="M0,165 Q100,148 200,165 T400,165" fill="none" stroke="#3b82f6" strokeWidth="1" />
              </svg>

              {/* Concentric dynamic ripples centered on cursor/tap */}
              <div
                key={ripplePulse}
                style={{
                  position: "absolute",
                  left: `${ripplePos.x}%`,
                  top: `${ripplePos.y}%`,
                  width: 0,
                  height: 0,
                  transition: "left 0.35s ease-out, top 0.35s ease-out",
                  pointerEvents: "none",
                }}
              >
                {[0, 1.1, 2.2, 3.3].map((delay, i) => (
                  <span
                    key={i}
                    className="datura-ripple-ring"
                    style={{
                      width: `${90 + i * 26}px`,
                      height: `${90 + i * 26}px`,
                      animationDelay: `${delay}s`,
                    }}
                  />
                ))}
                {/* Center static light refraction circles */}
                <span
                  style={{
                    position: "absolute",
                    transform: "translate(-50%, -50%)",
                    width: "68px",
                    height: "68px",
                    borderRadius: "50%",
                    border: "1px solid rgba(191,219,254,0.4)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    transform: "translate(-50%, -50%)",
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    background: "#f1ebdd",
                  }}
                />
              </div>
            </div>

            {/* Concept Selector */}
            <div style={{ padding: "12px 18px 16px", display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {WATER_CONCEPTS.map((c) => {
                  const active = c.key === waterConcept;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => {
                        setWaterConcept(c.key);
                        setRipplePulse((p) => p + 1);
                      }}
                      style={{
                        background: active ? DATURA_BLUE : "transparent",
                        color: active ? "#ffffff" : "rgba(241,235,221,0.7)",
                        border: `1px solid ${active ? DATURA_BLUE : "rgba(241,235,221,0.2)"}`,
                        padding: "4px 7px",
                        fontFamily: "var(--font-sans)",
                        fontSize: "9px",
                        fontWeight: 600,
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
                <strong style={{ color: "#f1ebdd" }}>{activeWater.label}:</strong> {activeWater.desc}
              </p>
            </div>
          </div>

          {/* CARD 2 — FOLK GEOMETRY / CULTURAL ROOT */}
          <div
            style={{
              background: "#171719",
              color: "#f1ebdd",
              border: "1px solid rgba(24,88,212,0.35)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                padding: "16px 18px 12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "8px",
              }}
            >
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  CULTURAL ROOT
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  FOLK GEOMETRY
                </div>
              </div>
              <span
                style={{
                  border: "1px solid rgba(241,235,221,0.22)",
                  padding: "3px 7px",
                  fontSize: "9px",
                  fontWeight: 600,
                  letterSpacing: "1px",
                  color: "#85817b",
                }}
              >
                SELECT MOTIF
              </span>
            </div>

            {/* Interactive SVG Folk Geometry Stage */}
            <div
              style={{
                height: "220px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#12151f",
                borderTop: "1px solid rgba(147,197,253,0.12)",
                borderBottom: "1px solid rgba(147,197,253,0.12)",
              }}
            >
              <svg viewBox="0 0 280 220" width="100%" height="100%" style={{ maxWidth: "280px" }} aria-label="Datura folk geometry motif">
                {/* Stepwell nested squares */}
                <g
                  style={{
                    opacity: motif === "STEPWELL" ? 1 : 0.42,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  <rect x="75" y="45" width="130" height="130" fill="none" stroke="#3b82f6" strokeWidth={motif === "STEPWELL" ? "1.6" : "0.9"} />
                  <rect x="92" y="62" width="96" height="96" fill="none" stroke="#60a5fa" strokeWidth={motif === "STEPWELL" ? "1.4" : "0.8"} />
                  <rect
                    x="92"
                    y="62"
                    width="96"
                    height="96"
                    fill="none"
                    stroke="#1858d4"
                    strokeWidth={motif === "STEPWELL" ? "1.5" : "0.8"}
                    transform="rotate(45 140 110)"
                  />
                </g>

                {/* Orbital rings */}
                <g
                  className="datura-spin-slow"
                  style={{
                    opacity: motif === "ORBIT" ? 1 : 0.4,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  <circle cx="140" cy="110" r="66" fill="none" stroke="#60a5fa" strokeWidth={motif === "ORBIT" ? "1.5" : "0.8"} strokeDasharray="3 4" />
                  <circle cx="140" cy="110" r="46" fill="none" stroke="#3b82f6" strokeWidth={motif === "ORBIT" ? "1.4" : "0.8"} />
                  <circle cx="140" cy="44" r="3" fill="#93c5fd" />
                  <circle cx="140" cy="176" r="3" fill="#93c5fd" />
                </g>

                {/* Lotus petals */}
                <g
                  style={{
                    opacity: motif === "LOTUS" ? 1 : 0.45,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  <path d="M140,62 C156,82 156,98 140,110 C124,98 124,82 140,62 Z" fill="rgba(24,88,212,0.28)" stroke="#93c5fd" strokeWidth={motif === "LOTUS" ? "1.6" : "0.9"} />
                  <path d="M140,158 C156,138 156,122 140,110 C124,122 124,138 140,158 Z" fill="rgba(24,88,212,0.28)" stroke="#93c5fd" strokeWidth={motif === "LOTUS" ? "1.6" : "0.9"} />
                  <path d="M92,110 C112,94 128,94 140,110 C128,126 112,126 92,110 Z" fill="rgba(24,88,212,0.28)" stroke="#93c5fd" strokeWidth={motif === "LOTUS" ? "1.6" : "0.9"} />
                  <path d="M188,110 C168,94 152,94 140,110 C152,126 168,126 188,110 Z" fill="rgba(24,88,212,0.28)" stroke="#93c5fd" strokeWidth={motif === "LOTUS" ? "1.6" : "0.9"} />
                </g>

                {/* Central Bindu */}
                <g className="datura-pulse-soft">
                  <circle cx="140" cy="110" r={motif === "BINDU" ? "13" : "9"} fill="rgba(24,88,212,0.35)" stroke="#93c5fd" strokeWidth="1.2" />
                  <circle cx="140" cy="110" r={motif === "BINDU" ? "4.5" : "3"} fill="#f1ebdd" />
                </g>
              </svg>
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {GEOMETRY_MOTIFS.map((m) => {
                  const active = m.key === motif;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setMotif(m.key)}
                      style={{
                        background: active ? DATURA_BLUE : "transparent",
                        color: active ? "#ffffff" : "rgba(241,235,221,0.7)",
                        border: `1px solid ${active ? DATURA_BLUE : "rgba(241,235,221,0.2)"}`,
                        padding: "4px 7px",
                        fontFamily: "var(--font-sans)",
                        fontSize: "9px",
                        fontWeight: 600,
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

          {/* CARD 3 — INQUIRY / CORE VALUES */}
          <div
            style={{
              background: "#171719",
              color: "#f1ebdd",
              border: "1px solid rgba(24,88,212,0.35)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                padding: "16px 18px 12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "8px",
              }}
            >
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  CORE VALUES
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  INQUIRY
                </div>
              </div>
              <span
                style={{
                  border: "1px solid rgba(241,235,221,0.22)",
                  padding: "3px 7px",
                  fontSize: "9px",
                  fontWeight: 600,
                  letterSpacing: "1px",
                  color: "#85817b",
                }}
              >
                SELECT NODE
              </span>
            </div>

            {/* Interactive 4-Node Celestial Inquiry Diagram */}
            <div
              style={{
                position: "relative",
                height: "220px",
                background: "#12151f",
                borderTop: "1px solid rgba(147,197,253,0.12)",
                borderBottom: "1px solid rgba(147,197,253,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg viewBox="0 0 320 240" width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
                <circle cx="160" cy="120" r="68" fill="none" stroke="rgba(147,197,253,0.18)" strokeWidth="1" />
                <circle cx="160" cy="120" r="40" fill="none" stroke="rgba(147,197,253,0.14)" strokeWidth="1" strokeDasharray="3 4" />
                {INQUIRY_NODES.map((n) => {
                  const isActive = n.key === inquiryNode;
                  return (
                    <line
                      key={n.key}
                      x1="160"
                      y1="120"
                      x2={n.x}
                      y2={n.y}
                      stroke={isActive ? "#60a5fa" : "rgba(241,235,221,0.2)"}
                      strokeWidth={isActive ? "1.6" : "0.9"}
                      style={{ transition: "stroke 0.25s ease" }}
                    />
                  );
                })}
                {/* Central symbol */}
                <polygon
                  points="160,104 176,120 160,136 144,120"
                  fill="rgba(24,88,212,0.25)"
                  stroke="#93c5fd"
                  strokeWidth="1.2"
                />
                <circle cx="160" cy="120" r="3.5" fill="#f1ebdd" />
              </svg>

              {/* Selectable Node Buttons */}
              {INQUIRY_NODES.map((node) => {
                const isActive = node.key === inquiryNode;
                const posStyle =
                  node.key === "OBSERVATION"
                    ? { top: "14px", left: "50%", transform: "translateX(-50%)" }
                    : node.key === "REFLECTION"
                      ? { bottom: "14px", left: "50%", transform: "translateX(-50%)" }
                      : node.key === "PATTERN"
                        ? { left: "14px", top: "50%", transform: "translateY(-50%)" }
                        : { right: "14px", top: "50%", transform: "translateY(-50%)" };

                return (
                  <button
                    key={node.key}
                    type="button"
                    onClick={() => setInquiryNode(node.key)}
                    style={{
                      position: "absolute",
                      ...posStyle,
                      zIndex: 5,
                      background: isActive ? DATURA_BLUE : "#171719",
                      color: isActive ? "#ffffff" : "rgba(241,235,221,0.8)",
                      border: `1px solid ${isActive ? DATURA_BLUE : "rgba(241,235,221,0.25)"}`,
                      padding: "4px 8px",
                      fontFamily: "var(--font-sans)",
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.9px",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {node.key}
                  </button>
                );
              })}
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", alignItems: "flex-start", marginTop: "auto" }}>
              <p style={{ fontSize: "11.5px", lineHeight: "17px", color: "rgba(241,235,221,0.8)", minHeight: "36px" }}>
                <strong style={{ color: "#f1ebdd" }}>{activeInquiry.label}:</strong> {activeInquiry.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
