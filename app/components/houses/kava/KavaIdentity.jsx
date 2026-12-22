"use client";

import { useState, useRef } from "react";

const KAVA_RED = "#d83b36";

const FIRE_CONCEPTS = [
  { key: "ENERGY", label: "Energy", desc: "The first decisive impulse that turns hesitation into departure." },
  { key: "TRANSFORMATION", label: "Transformation", desc: "Heat reshapes raw metal and untested character alike." },
  { key: "WILLPOWER", label: "Willpower", desc: "Focused determination that holds steady against resistance and distance." },
  { key: "ACTION", label: "Action", desc: "Adventure begins not in theory, but in the step that crosses the threshold." },
];

const FOLK_MOTIFS = [
  { key: "LATTICE", label: "Chinese Lattice", desc: "Architectural fretwork corners framing movement with crisp structural discipline." },
  { key: "CLOUD", label: "Cloud Scroll", desc: "Stylised swirling arcs echoing classic Chinese wind and sky ornamentation." },
  { key: "TAPA", label: "Tapa Geometry", desc: "Bold triangular rhythms drawn from Pacific barkcloth pattern traditions." },
  { key: "WAVE", label: "Ocean Wave", desc: "Repeating crest lines honouring long-distance Pacific navigation across open water." },
];

const COURAGE_NODES = [
  { key: "COURAGE", label: "Courage", desc: "Stepping forward before certainty arrives, treating uncertainty as open territory." },
  { key: "RESILIENCE", label: "Resilience", desc: "Recovering strength and bearing when conditions shift mid-voyage." },
  { key: "DISCOVERY", label: "Discovery", desc: "Learning through direct experience beyond familiar maps." },
  { key: "DETERMINATION", label: "Determination", desc: "Loyalty to the mission and the crew travelling beside you." },
];

export default function KavaIdentity() {
  const [fireConcept, setFireConcept] = useState("ENERGY");
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const fireBoxRef = useRef(null);

  const [motif, setMotif] = useState("LATTICE");
  const [valueNode, setValueNode] = useState("COURAGE");

  const activeFire = FIRE_CONCEPTS.find((c) => c.key === fireConcept) || FIRE_CONCEPTS[0];
  const activeMotif = FOLK_MOTIFS.find((m) => m.key === motif) || FOLK_MOTIFS[0];
  const activeValue = COURAGE_NODES.find((n) => n.key === valueNode) || COURAGE_NODES[0];

  const handleFireMove = (e) => {
    if (!fireBoxRef.current) return;
    const rect = fireBoxRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setShift({ x: nx * 12, y: ny * 8 });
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
        .kava-id-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        @keyframes kavaFlamePulse {
          0%, 100% { transform: scaleY(1); opacity: 0.85; }
          50% { transform: scaleY(1.08); opacity: 1; }
        }
        .kava-flame-pulse {
          transform-origin: 120px 140px;
          animation: kavaFlamePulse 2.8s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .kava-flame-pulse { animation: none !important; }
        }
        @media (max-width: 1024px) {
          .kava-id-grid { grid-template-columns: 1fr; }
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
            <div className="hack-eyebrow" style={{ color: KAVA_RED, marginBottom: "8px" }}>
              HOUSE IDENTITY
            </div>
            <h2 className="hack-section-title" style={{ color: "#171719", maxWidth: "560px" }}>
              COURAGE, MOTION
              <br />
              &amp; DISCOVERY.
            </h2>
          </div>

          <p style={{ fontFamily: "var(--font-sans)", fontSize: "13px", lineHeight: "19px", color: "#4e4a44", maxWidth: "360px" }}>
            Kava moves toward uncharted horizons. Interact with the fire energy surface,
            Chinese &amp; Pacific folk geometry, and expedition vectors below.
          </p>
        </div>

        <div className="kava-id-grid">
          {/* CARD 1 — FIRE */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(216,59,54,0.42)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  ELEMENTAL ARCHETYPE
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  FIRE
                </div>
              </div>
              <span style={{ border: "1px solid rgba(241,235,221,0.22)", padding: "3px 7px", fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                HOVER / TAP
              </span>
            </div>

            <div
              ref={fireBoxRef}
              onPointerMove={handleFireMove}
              onPointerDown={handleFireMove}
              onPointerLeave={() => setShift({ x: 0, y: 0 })}
              style={{
                height: "220px",
                background: "radial-gradient(circle at 50% 62%, #4e1513 0%, #240b0a 56%, #140808 100%)",
                borderTop: "1px solid rgba(248,113,113,0.16)",
                borderBottom: "1px solid rgba(248,113,113,0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <svg
                viewBox="0 0 240 200"
                width="240"
                height="200"
                style={{ transform: `translate(${shift.x}px, ${shift.y}px)`, transition: "transform 0.3s ease-out" }}
                aria-label="Abstract fire energy chevron"
              >
                <g className="kava-flame-pulse">
                  <polygon points="120,38 158,136 120,116 82,136" fill="rgba(216,59,54,0.28)" stroke="#f87171" strokeWidth="1.5" />
                  <polygon points="120,64 142,126 120,112 98,126" fill="rgba(239,68,68,0.45)" stroke="#fca5a5" strokeWidth="1.1" />
                </g>
                <circle cx="120" cy="108" r="3.5" fill="#fef2f2" />
              </svg>
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {FIRE_CONCEPTS.map((c) => {
                  const active = c.key === fireConcept;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setFireConcept(c.key)}
                      style={{
                        background: active ? KAVA_RED : "transparent",
                        color: active ? "#ffffff" : "rgba(241,235,221,0.75)",
                        border: `1px solid ${active ? KAVA_RED : "rgba(241,235,221,0.2)"}`,
                        padding: "4px 7px",
                        fontFamily: "var(--font-sans)",
                        fontSize: "9px",
                        fontWeight: 600,
                        letterSpacing: "0.8px",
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
                <strong style={{ color: "#f1ebdd" }}>{activeFire.label}:</strong> {activeFire.desc}
              </p>
            </div>
          </div>

          {/* CARD 2 — CHINESE & PACIFIC FOLK ART */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(216,59,54,0.42)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  CULTURAL ROOT
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase", lineHeight: 1.05 }}>
                  CHINESE &amp; PACIFIC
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
                background: "#191010",
                borderTop: "1px solid rgba(248,113,113,0.16)",
                borderBottom: "1px solid rgba(248,113,113,0.16)",
              }}
            >
              <svg viewBox="0 0 280 200" width="100%" height="100%" style={{ maxWidth: "260px" }} aria-label="Chinese and Pacific folk geometry motif">
                {/* Chinese architectural fretwork corners */}
                <g style={{ opacity: motif === "LATTICE" ? 1 : 0.4, transition: "opacity 0.3s ease" }} fill="none" stroke="#fca5a5" strokeWidth={motif === "LATTICE" ? "1.6" : "0.9"}>
                  <polyline points="72,62 72,38 96,38" />
                  <polyline points="208,62 208,38 184,38" />
                  <polyline points="72,138 72,162 96,162" />
                  <polyline points="208,138 208,162 184,162" />
                </g>

                {/* Cloud scroll */}
                <g style={{ opacity: motif === "CLOUD" ? 1 : 0.35, transition: "opacity 0.3s ease" }}>
                  <path d="M88,70 Q114,50 140,70 T192,70" fill="none" stroke="#eac52b" strokeWidth={motif === "CLOUD" ? "1.8" : "0.9"} />
                </g>

                {/* Tapa triangles */}
                <g style={{ opacity: motif === "TAPA" ? 1 : 0.45, transition: "opacity 0.3s ease" }}>
                  <polygon points="104,116 122,88 140,116" fill="rgba(216,59,54,0.35)" stroke="#f87171" strokeWidth={motif === "TAPA" ? "1.5" : "0.9"} />
                  <polygon points="140,116 158,88 176,116" fill="rgba(216,59,54,0.35)" stroke="#f87171" strokeWidth={motif === "TAPA" ? "1.5" : "0.9"} />
                </g>

                {/* Ocean wave */}
                <g style={{ opacity: motif === "WAVE" ? 1 : 0.38, transition: "opacity 0.3s ease" }}>
                  <path d="M82,138 Q102,126 122,138 T162,138 T202,138" fill="none" stroke="#f87171" strokeWidth={motif === "WAVE" ? "1.8" : "0.9"} />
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
                        background: active ? KAVA_RED : "transparent",
                        color: active ? "#ffffff" : "rgba(241,235,221,0.75)",
                        border: `1px solid ${active ? KAVA_RED : "rgba(241,235,221,0.2)"}`,
                        padding: "4px 7px",
                        fontFamily: "var(--font-sans)",
                        fontSize: "9px",
                        fontWeight: 600,
                        letterSpacing: "0.8px",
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

          {/* CARD 3 — COURAGE */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(216,59,54,0.42)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  CORE VALUES
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  COURAGE
                </div>
              </div>
              <span style={{ border: "1px solid rgba(241,235,221,0.22)", padding: "3px 7px", fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                SELECT VECTOR
              </span>
            </div>

            <div
              style={{
                position: "relative",
                height: "220px",
                background: "#191010",
                borderTop: "1px solid rgba(248,113,113,0.16)",
                borderBottom: "1px solid rgba(248,113,113,0.16)",
              }}
            >
              <svg viewBox="0 0 320 220" width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
                <line x1="76" y1="42" x2="244" y2="178" stroke={valueNode === "COURAGE" || valueNode === "DETERMINATION" ? "#f87171" : "rgba(241,235,221,0.18)"} strokeWidth="1.2" />
                <line x1="244" y1="42" x2="76" y2="178" stroke={valueNode === "RESILIENCE" || valueNode === "DISCOVERY" ? "#f87171" : "rgba(241,235,221,0.18)"} strokeWidth="1.2" />
                <polygon points="160,84 176,110 160,136 144,110" fill="rgba(216,59,54,0.28)" stroke="#f87171" strokeWidth="1.2" />
                <circle cx="160" cy="110" r="3" fill="#fef2f2" />
              </svg>

              {COURAGE_NODES.map((node) => {
                const isActive = node.key === valueNode;
                const pos =
                  node.key === "COURAGE"
                    ? { top: "24px", left: "14px" }
                    : node.key === "RESILIENCE"
                      ? { top: "24px", right: "14px" }
                      : node.key === "DISCOVERY"
                        ? { bottom: "24px", left: "14px" }
                        : { bottom: "24px", right: "14px" };

                return (
                  <button
                    key={node.key}
                    type="button"
                    onClick={() => setValueNode(node.key)}
                    style={{
                      position: "absolute",
                      ...pos,
                      background: isActive ? KAVA_RED : "#171719",
                      color: isActive ? "#ffffff" : "rgba(241,235,221,0.82)",
                      border: `1px solid ${isActive ? KAVA_RED : "rgba(241,235,221,0.24)"}`,
                      padding: "4px 7px",
                      fontFamily: "var(--font-sans)",
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.7px",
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
