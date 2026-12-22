"use client";

import { useState, useRef } from "react";

const IBOGA_PURPLE = "#9638c8";

const AIR_CONCEPTS = [
  {
    key: "MOVEMENT",
    label: "Movement",
    desc: "Unbound currents carry ideas across borders that solid ground treats as fixed.",
  },
  {
    key: "THOUGHT",
    label: "Thought",
    desc: "Imagination moves like wind — invisible, persistent, and capable of reshaping landscapes.",
  },
  {
    key: "COMMUNICATION",
    label: "Communication",
    desc: "Signals travel between minds in silence, symbol, music, and unconventional form.",
  },
  {
    key: "POSSIBILITY",
    label: "Possibility",
    desc: "Every open horizon holds versions of reality that have not yet been named.",
  },
];

const TEXTILE_MOTIFS = [
  {
    key: "WEAVE",
    label: "Textile Weave",
    desc: "Layered geometric grids inspired by African woven cloth, encoding memory in repetition.",
  },
  {
    key: "CHEVRON",
    label: "Chevron Rhythm",
    desc: "Alternating directional angles conveying motion, dialogue, and shifting perspective.",
  },
  {
    key: "SPIRAL",
    label: "Spiral Current",
    desc: "Organic unwinding lines tracing curiosity inward and possibility outward.",
  },
  {
    key: "LOZENGE",
    label: "Lozenge Eye",
    desc: "Nested diamond structures framing perception, insight, and symbolic duality.",
  },
];

const IMAGINATION_NODES = [
  {
    key: "ORIGINALITY",
    label: "Originality",
    desc: "Rejecting inherited templates to invent forms that have not yet existed.",
  },
  {
    key: "PERCEPTION",
    label: "Perception",
    desc: "Viewing ordinary structures from tilted angles until hidden dimensions surface.",
  },
  {
    key: "POSSIBILITY",
    label: "Possibility",
    desc: "Treating consensus reality as a starting sketch rather than a finished boundary.",
  },
  {
    key: "EXPERIMENT",
    label: "Experimentation",
    desc: "Testing bold hypotheses through art, garment silhouette, and playful risk.",
  },
];

const PARTICLES = [
  { x: 16, y: 28, size: 4, delay: "0s" },
  { x: 32, y: 66, size: 6, delay: "0.7s" },
  { x: 52, y: 40, size: 5, delay: "1.4s" },
  { x: 70, y: 72, size: 4, delay: "0.4s" },
  { x: 84, y: 32, size: 5, delay: "1.8s" },
];

export default function IbogaIdentity() {
  const [airConcept, setAirConcept] = useState("MOVEMENT");
  const [drift, setDrift] = useState({ x: 0, y: 0 });
  const airBoxRef = useRef(null);

  const [motif, setMotif] = useState("WEAVE");
  const [valueNode, setValueNode] = useState("ORIGINALITY");

  const activeAir = AIR_CONCEPTS.find((c) => c.key === airConcept) || AIR_CONCEPTS[0];
  const activeMotif = TEXTILE_MOTIFS.find((m) => m.key === motif) || TEXTILE_MOTIFS[0];
  const activeValue = IMAGINATION_NODES.find((n) => n.key === valueNode) || IMAGINATION_NODES[0];

  const handleAirMove = (e) => {
    if (!airBoxRef.current) return;
    const rect = airBoxRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setDrift({ x: nx * 16, y: ny * 10 });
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
        .iboga-id-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        @keyframes ibogaWind {
          0%, 100% { transform: translateX(-14px); }
          50% { transform: translateX(14px); }
        }
        @keyframes ibogaFloat {
          0%, 100% { transform: translateY(0) rotate(45deg); opacity: 0.6; }
          50% { transform: translateY(-9px) rotate(45deg); opacity: 1; }
        }
        @keyframes ibogaWeavePulse {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }
        .iboga-wind-path {
          animation: ibogaWind 7.5s ease-in-out infinite;
        }
        .iboga-particle {
          animation: ibogaFloat 4.4s ease-in-out infinite;
        }
        .iboga-weave-pulse {
          animation: ibogaWeavePulse 3.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .iboga-wind-path,
          .iboga-particle,
          .iboga-weave-pulse { animation: none !important; }
        }
        @media (max-width: 1024px) {
          .iboga-id-grid { grid-template-columns: 1fr; }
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
            <div className="hack-eyebrow" style={{ color: IBOGA_PURPLE, marginBottom: "8px" }}>
              HOUSE IDENTITY
            </div>
            <h2 className="hack-section-title" style={{ color: "#171719", maxWidth: "560px" }}>
              IMAGINATION, PERCEPTION
              <br />
              &amp; POSSIBILITY.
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
            Iboga questions established assumptions and explores perspectives others overlook.
            Interact with each pillar to trace the Dreamers&apos; visual language.
          </p>
        </div>

        <div className="iboga-id-grid">
          {/* CARD 1 — AIR */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(150,56,200,0.4)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  ELEMENTAL ARCHETYPE
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  AIR
                </div>
              </div>
              <span style={{ border: "1px solid rgba(241,235,221,0.22)", padding: "3px 7px", fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                HOVER / TAP
              </span>
            </div>

            <div
              ref={airBoxRef}
              onPointerMove={handleAirMove}
              onPointerDown={handleAirMove}
              onPointerLeave={() => setDrift({ x: 0, y: 0 })}
              style={{
                position: "relative",
                height: "220px",
                overflow: "hidden",
                background: "radial-gradient(circle at 50% 45%, #341954 0%, #160c26 60%, #110b1c 100%)",
                borderTop: "1px solid rgba(192,132,252,0.16)",
                borderBottom: "1px solid rgba(192,132,252,0.16)",
              }}
            >
              {/* Wind streams */}
              <svg
                viewBox="0 0 400 220"
                preserveAspectRatio="none"
                style={{
                  position: "absolute",
                  inset: "-10px",
                  width: "110%",
                  height: "110%",
                  transform: `translate(${drift.x * 0.5}px, ${drift.y * 0.5}px)`,
                  transition: "transform 0.35s ease-out",
                  pointerEvents: "none",
                }}
              >
                <path className="iboga-wind-path" d="M-20,62 C80,32 160,92 260,54 S380,38 420,64" fill="none" stroke="#c084fc" strokeWidth="1" opacity="0.55" />
                <path className="iboga-wind-path" d="M-20,112 C90,145 190,78 290,116 S380,130 420,104" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" style={{ animationDelay: "-2.2s" }} />
                <path className="iboga-wind-path" d="M-20,162 C70,132 170,185 270,152 S370,142 420,166" fill="none" stroke="#9638c8" strokeWidth="1" opacity="0.45" style={{ animationDelay: "-4.1s" }} />
              </svg>

              {/* Floating geometric diamonds */}
              {PARTICLES.map((pt, i) => (
                <span
                  key={i}
                  className="iboga-particle"
                  style={{
                    position: "absolute",
                    left: `${pt.x}%`,
                    top: `${pt.y}%`,
                    width: `${pt.size}px`,
                    height: `${pt.size}px`,
                    background: i % 2 === 0 ? "#e9d5ff" : "#a855f7",
                    animationDelay: pt.delay,
                    marginLeft: `${drift.x * (0.3 + i * 0.08)}px`,
                    marginTop: `${drift.y * (0.3 + i * 0.08)}px`,
                    transition: "margin 0.35s ease-out",
                    pointerEvents: "none",
                  }}
                />
              ))}

              {/* Central prism diamond */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: "26px",
                  height: "26px",
                  border: "1.2px solid #d8b4fe",
                  background: "rgba(150,56,200,0.28)",
                  transform: `translate(calc(-50% + ${drift.x}px), calc(-50% + ${drift.y}px)) rotate(45deg)`,
                  transition: "transform 0.35s ease-out",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <span style={{ width: "5px", height: "5px", background: "#f1ebdd", borderRadius: "50%" }} />
              </div>
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {AIR_CONCEPTS.map((c) => {
                  const active = c.key === airConcept;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setAirConcept(c.key)}
                      style={{
                        background: active ? IBOGA_PURPLE : "transparent",
                        color: active ? "#ffffff" : "rgba(241,235,221,0.7)",
                        border: `1px solid ${active ? IBOGA_PURPLE : "rgba(241,235,221,0.2)"}`,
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
                <strong style={{ color: "#f1ebdd" }}>{activeAir.label}:</strong> {activeAir.desc}
              </p>
            </div>
          </div>

          {/* CARD 2 — AFRICAN FOLK GEOMETRY */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(150,56,200,0.4)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  CULTURAL ROOT
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase", lineHeight: 1.05 }}>
                  AFRICAN FOLK
                  <br />
                  GEOMETRY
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
                background: "#15111d",
                borderTop: "1px solid rgba(192,132,252,0.16)",
                borderBottom: "1px solid rgba(192,132,252,0.16)",
              }}
            >
              <svg viewBox="0 0 280 200" width="100%" height="100%" style={{ maxWidth: "260px" }} aria-label="African folk geometry textile motif">
                {/* Textile weave grid */}
                <g style={{ opacity: motif === "WEAVE" ? 1 : 0.35, transition: "opacity 0.3s ease" }}>
                  {[60, 80, 100, 120, 140, 160, 180, 200, 220].map((x) => (
                    <line key={`v${x}`} x1={x} y1="30" x2={x} y2="170" stroke="#9638c8" strokeWidth={motif === "WEAVE" ? "1.1" : "0.6"} opacity="0.7" />
                  ))}
                  {[30, 50, 70, 90, 110, 130, 150, 170].map((y) => (
                    <line key={`h${y}`} x1="60" y1={y} x2="220" y2={y} stroke="#c084fc" strokeWidth={motif === "WEAVE" ? "1" : "0.6"} opacity="0.6" />
                  ))}
                </g>

                {/* Chevron bands */}
                <g style={{ opacity: motif === "CHEVRON" ? 1 : 0.35, transition: "opacity 0.3s ease" }}>
                  <polyline points="70,58 140,28 210,58" fill="none" stroke="#e9d5ff" strokeWidth={motif === "CHEVRON" ? "1.8" : "0.9"} />
                  <polyline points="70,142 140,172 210,142" fill="none" stroke="#e9d5ff" strokeWidth={motif === "CHEVRON" ? "1.8" : "0.9"} />
                </g>

                {/* Lozenge diamond core */}
                <g className="iboga-weave-pulse" style={{ opacity: motif === "LOZENGE" ? 1 : 0.6, transition: "opacity 0.3s ease" }}>
                  <polygon points="140,40 202,100 140,160 78,100" fill="rgba(150,56,200,0.22)" stroke="#d8b4fe" strokeWidth={motif === "LOZENGE" ? "1.8" : "1"} />
                  <polygon points="140,62 178,100 140,138 102,100" fill="rgba(150,56,200,0.32)" stroke="#c084fc" strokeWidth="1.1" />
                </g>

                {/* Spiral center */}
                <g style={{ opacity: motif === "SPIRAL" ? 1 : 0.55, transition: "opacity 0.3s ease" }}>
                  <circle cx="140" cy="100" r={motif === "SPIRAL" ? "20" : "14"} fill="none" stroke="#f1ebdd" strokeWidth={motif === "SPIRAL" ? "1.6" : "0.9"} strokeDasharray="4 3" />
                  <circle cx="140" cy="100" r="3.5" fill="#f1ebdd" />
                </g>
              </svg>
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {TEXTILE_MOTIFS.map((m) => {
                  const active = m.key === motif;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setMotif(m.key)}
                      style={{
                        background: active ? IBOGA_PURPLE : "transparent",
                        color: active ? "#ffffff" : "rgba(241,235,221,0.7)",
                        border: `1px solid ${active ? IBOGA_PURPLE : "rgba(241,235,221,0.2)"}`,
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

          {/* CARD 3 — IMAGINATION (BRANCHING GEOMETRY) */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(150,56,200,0.4)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  CORE VALUES
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  IMAGINATION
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
                background: "#15111d",
                borderTop: "1px solid rgba(192,132,252,0.16)",
                borderBottom: "1px solid rgba(192,132,252,0.16)",
              }}
            >
              <svg viewBox="0 0 320 220" width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
                {/* Curved branching paths */}
                <path d="M160,110 Q110,75 76,42" fill="none" stroke={valueNode === "ORIGINALITY" ? "#c084fc" : "rgba(241,235,221,0.2)"} strokeWidth={valueNode === "ORIGINALITY" ? "1.6" : "0.9"} />
                <path d="M160,110 Q210,75 244,42" fill="none" stroke={valueNode === "PERCEPTION" ? "#c084fc" : "rgba(241,235,221,0.2)"} strokeWidth={valueNode === "PERCEPTION" ? "1.6" : "0.9"} />
                <path d="M160,110 Q110,145 76,178" fill="none" stroke={valueNode === "POSSIBILITY" ? "#c084fc" : "rgba(241,235,221,0.2)"} strokeWidth={valueNode === "POSSIBILITY" ? "1.6" : "0.9"} />
                <path d="M160,110 Q210,145 244,178" fill="none" stroke={valueNode === "EXPERIMENT" ? "#c084fc" : "rgba(241,235,221,0.2)"} strokeWidth={valueNode === "EXPERIMENT" ? "1.6" : "0.9"} />
                <polygon points="160,92 178,110 160,128 142,110" fill="rgba(150,56,200,0.28)" stroke="#e9d5ff" strokeWidth="1.2" />
                <circle cx="160" cy="110" r="3" fill="#f1ebdd" />
              </svg>

              {IMAGINATION_NODES.map((node) => {
                const isActive = node.key === valueNode;
                const pos =
                  node.key === "ORIGINALITY"
                    ? { top: "24px", left: "16px" }
                    : node.key === "PERCEPTION"
                      ? { top: "24px", right: "16px" }
                      : node.key === "POSSIBILITY"
                        ? { bottom: "24px", left: "16px" }
                        : { bottom: "24px", right: "16px" };

                return (
                  <button
                    key={node.key}
                    type="button"
                    onClick={() => setValueNode(node.key)}
                    style={{
                      position: "absolute",
                      ...pos,
                      background: isActive ? IBOGA_PURPLE : "#171719",
                      color: isActive ? "#ffffff" : "rgba(241,235,221,0.82)",
                      border: `1px solid ${isActive ? IBOGA_PURPLE : "rgba(241,235,221,0.24)"}`,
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
