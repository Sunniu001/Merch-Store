"use client";

import { useState, useRef } from "react";

const AYA_GREEN = "#319d46";

const EARTH_CONCEPTS = [
  {
    key: "GROWTH",
    label: "Growth",
    desc: "Deep underground filaments share nutrients across species before a single leaf breaks ground.",
  },
  {
    key: "INTERDEPENDENCE",
    label: "Interdependence",
    desc: "No organism thrives alone; every canopy relies on the unseen roots beneath it.",
  },
  {
    key: "REGENERATION",
    label: "Regeneration",
    desc: "Living systems mend themselves when given space, patience, and balanced cycles.",
  },
  {
    key: "BALANCE",
    label: "Balance",
    desc: "Taking only what can be restored keeps forests, communities, and orbits resilient.",
  },
];

const AMAZON_MOTIFS = [
  {
    key: "PATHWAY",
    label: "River Pathway",
    desc: "Stepped linear geometry inspired by Amazonian woven textiles, mapping rivers and trails as continuous linework.",
  },
  {
    key: "VINE",
    label: "Vine Current",
    desc: "Curving organic tendrils linking separate frames into one uninterrupted ecosystem.",
  },
  {
    key: "LATTICE",
    label: "Living Lattice",
    desc: "Repeating diamond structure echoing natural symmetry across leaf veins and woven cloth.",
  },
  {
    key: "SEED",
    label: "Origin Seed",
    desc: "The compact center carrying the blueprint of an entire forest forward in time.",
  },
];

const VALUE_NODES = [
  {
    key: "COEXISTENCE",
    label: "Coexistence",
    desc: "Sharing habitat with humility — recognising other forms of life as neighbours, not resources.",
  },
  {
    key: "RESPONSIBILITY",
    label: "Responsibility",
    desc: "Every garment, print, and material choice carries stewardship toward the ground it came from.",
  },
  {
    key: "BALANCE",
    label: "Balance",
    desc: "Holding equilibrium between creation and preservation across changing seasons.",
  },
  {
    key: "PRESERVATION",
    label: "Preservation",
    desc: "Protecting the fragile networks that keep planetary memory and biodiversity alive.",
  },
];

export default function AyahuascaIdentity() {
  const [earthConcept, setEarthConcept] = useState("GROWTH");
  const [sway, setSway] = useState(0);
  const earthBoxRef = useRef(null);

  const [motif, setMotif] = useState("PATHWAY");
  const [valueNode, setValueNode] = useState("COEXISTENCE");

  const activeEarth = EARTH_CONCEPTS.find((c) => c.key === earthConcept) || EARTH_CONCEPTS[0];
  const activeMotif = AMAZON_MOTIFS.find((m) => m.key === motif) || AMAZON_MOTIFS[0];
  const activeValue = VALUE_NODES.find((n) => n.key === valueNode) || VALUE_NODES[0];

  const handleEarthMove = (e) => {
    if (!earthBoxRef.current) return;
    const rect = earthBoxRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    setSway(nx * 10);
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
        .aya-id-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        @keyframes ayaBreath {
          0%, 100% { transform: scale(1); opacity: 0.78; }
          50% { transform: scale(1.04); opacity: 1; }
        }
        .aya-breath {
          transform-origin: 120px 100px;
          animation: ayaBreath 4.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .aya-breath { animation: none !important; }
        }
        @media (max-width: 1024px) {
          .aya-id-grid { grid-template-columns: 1fr; }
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
            <div className="hack-eyebrow" style={{ color: AYA_GREEN, marginBottom: "8px" }}>
              HOUSE IDENTITY
            </div>
            <h2 className="hack-section-title" style={{ color: "#171719", maxWidth: "560px" }}>
              BALANCE, STEWARDSHIP
              <br />
              &amp; RENEWAL.
            </h2>
          </div>

          <p style={{ fontFamily: "var(--font-sans)", fontSize: "13px", lineHeight: "19px", color: "#4e4a44", maxWidth: "360px" }}>
            Ayahuasca reads every ecosystem as a shared contract. Explore the living earth
            surface, Amazonian textile geometry, and interdependent bonds below.
          </p>
        </div>

        <div className="aya-id-grid">
          {/* CARD 1 — EARTH */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(49,157,70,0.4)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  ELEMENTAL ARCHETYPE
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  EARTH
                </div>
              </div>
              <span style={{ border: "1px solid rgba(241,235,221,0.22)", padding: "3px 7px", fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                HOVER / TAP
              </span>
            </div>

            <div
              ref={earthBoxRef}
              onPointerMove={handleEarthMove}
              onPointerDown={handleEarthMove}
              onPointerLeave={() => setSway(0)}
              style={{
                height: "220px",
                background: "radial-gradient(circle at 50% 60%, #103b20 0%, #091d11 60%, #08120c 100%)",
                borderTop: "1px solid rgba(110,231,183,0.14)",
                borderBottom: "1px solid rgba(110,231,183,0.14)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <svg viewBox="0 0 240 200" width="240" height="200" aria-label="Living botanical root and leaf structure">
                {/* Soil horizon */}
                <line x1="16" y1="128" x2="224" y2="128" stroke="rgba(134,239,172,0.28)" strokeWidth="1" strokeDasharray="3 4" />
                {/* Growing stem swaying subtly */}
                <g style={{ transform: `rotate(${sway * 0.45}deg)`, transformOrigin: "120px 128px", transition: "transform 0.35s ease-out" }}>
                  <path d="M120,128 C120,98 119,78 120,56" fill="none" stroke="#4ade80" strokeWidth="1.6" />
                  <path d="M120,98 C102,94 90,82 94,70 C106,72 116,84 120,98 Z" fill="rgba(49,157,70,0.35)" stroke="#86efac" strokeWidth="1.1" />
                  <path d="M120,90 C138,86 150,74 146,62 C134,64 124,76 120,90 Z" fill="rgba(49,157,70,0.35)" stroke="#86efac" strokeWidth="1.1" />
                  <path d="M120,66 C111,52 114,38 120,34 C126,38 129,52 120,66 Z" fill="rgba(74,222,128,0.28)" stroke="#bbf7d0" strokeWidth="1.1" />
                </g>
                {/* Underground roots */}
                <g className="aya-breath" fill="none" stroke="#319d46" strokeWidth="1.1">
                  <path d="M120,128 C120,148 104,160 76,174" />
                  <path d="M120,128 C120,150 136,162 164,174" />
                  <path d="M120,128 C118,154 114,170 106,184" />
                  <path d="M120,128 C122,154 126,170 134,184" />
                  <circle cx="76" cy="174" r="2.2" fill="#86efac" />
                  <circle cx="164" cy="174" r="2.2" fill="#86efac" />
                </g>
              </svg>
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {EARTH_CONCEPTS.map((c) => {
                  const active = c.key === earthConcept;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setEarthConcept(c.key)}
                      style={{
                        background: active ? AYA_GREEN : "transparent",
                        color: active ? "#ffffff" : "rgba(241,235,221,0.72)",
                        border: `1px solid ${active ? AYA_GREEN : "rgba(241,235,221,0.2)"}`,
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
                <strong style={{ color: "#f1ebdd" }}>{activeEarth.label}:</strong> {activeEarth.desc}
              </p>
            </div>
          </div>

          {/* CARD 2 — AMAZONIAN FOLK GEOMETRY */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(49,157,70,0.4)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  CULTURAL ROOT
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase", lineHeight: 1.05 }}>
                  AMAZONIAN FOLK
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
                background: "#0e1711",
                borderTop: "1px solid rgba(110,231,183,0.14)",
                borderBottom: "1px solid rgba(110,231,183,0.14)",
              }}
            >
              <svg viewBox="0 0 280 200" width="100%" height="100%" style={{ maxWidth: "260px" }} aria-label="Amazonian folk geometry motif">
                {/* Stepped river pathway frame */}
                <g style={{ opacity: motif === "PATHWAY" ? 1 : 0.38, transition: "opacity 0.3s ease" }}>
                  <rect x="72" y="34" width="136" height="132" fill="none" stroke="#86efac" strokeWidth={motif === "PATHWAY" ? "1.6" : "0.9"} />
                  <path d="M72,72 H102 V50 H178 V72 H208" fill="none" stroke="#4ade80" strokeWidth={motif === "PATHWAY" ? "1.5" : "0.8"} />
                  <path d="M72,128 H102 V150 H178 V128 H208" fill="none" stroke="#4ade80" strokeWidth={motif === "PATHWAY" ? "1.5" : "0.8"} />
                </g>

                {/* Vine curves */}
                <g style={{ opacity: motif === "VINE" ? 1 : 0.35, transition: "opacity 0.3s ease" }}>
                  <path d="M72,100 C102,68 178,132 208,100" fill="none" stroke="#4ade80" strokeWidth={motif === "VINE" ? "1.8" : "0.9"} />
                  <path d="M72,100 C102,132 178,68 208,100" fill="none" stroke="#319d46" strokeWidth={motif === "VINE" ? "1.8" : "0.9"} />
                </g>

                {/* Living lattice diamond */}
                <g style={{ opacity: motif === "LATTICE" ? 1 : 0.5, transition: "opacity 0.3s ease" }}>
                  <polygon points="140,56 184,100 140,144 96,100" fill="rgba(49,157,70,0.22)" stroke="#86efac" strokeWidth={motif === "LATTICE" ? "1.8" : "1"} />
                  <polygon points="140,74 166,100 140,126 114,100" fill="none" stroke="#4ade80" strokeWidth="1" />
                </g>

                {/* Origin seed */}
                <g style={{ opacity: motif === "SEED" ? 1 : 0.6, transition: "opacity 0.3s ease" }}>
                  <circle cx="140" cy="100" r={motif === "SEED" ? "10" : "6"} fill="rgba(49,157,70,0.4)" stroke="#bbf7d0" strokeWidth="1.2" />
                  <circle cx="140" cy="100" r="3" fill="#f1ebdd" />
                </g>
              </svg>
            </div>

            <div style={{ padding: "12px 18px 16px", display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {AMAZON_MOTIFS.map((m) => {
                  const active = m.key === motif;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setMotif(m.key)}
                      style={{
                        background: active ? AYA_GREEN : "transparent",
                        color: active ? "#ffffff" : "rgba(241,235,221,0.72)",
                        border: `1px solid ${active ? AYA_GREEN : "rgba(241,235,221,0.2)"}`,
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

          {/* CARD 3 — INTERDEPENDENCE */}
          <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid rgba(49,157,70,0.4)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 18px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.4px", color: "#85817b", marginBottom: "4px" }}>
                  CORE VALUES
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                  INTERDEPENDENCE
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
                background: "#0e1711",
                borderTop: "1px solid rgba(110,231,183,0.14)",
                borderBottom: "1px solid rgba(110,231,183,0.14)",
              }}
            >
              <svg viewBox="0 0 320 220" width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
                <line x1="80" y1="42" x2="240" y2="178" stroke={valueNode === "COEXISTENCE" || valueNode === "PRESERVATION" ? "#4ade80" : "rgba(241,235,221,0.18)"} strokeWidth="1.2" />
                <line x1="240" y1="42" x2="80" y2="178" stroke={valueNode === "RESPONSIBILITY" || valueNode === "BALANCE" ? "#4ade80" : "rgba(241,235,221,0.18)"} strokeWidth="1.2" />
                <circle cx="160" cy="110" r="24" fill="rgba(49,157,70,0.2)" stroke="#4ade80" strokeWidth="1" />
                <circle cx="160" cy="110" r="4" fill="#f1ebdd" />
              </svg>

              {VALUE_NODES.map((node) => {
                const isActive = node.key === valueNode;
                const pos =
                  node.key === "COEXISTENCE"
                    ? { top: "24px", left: "14px" }
                    : node.key === "RESPONSIBILITY"
                      ? { top: "24px", right: "14px" }
                      : node.key === "BALANCE"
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
                      background: isActive ? AYA_GREEN : "#171719",
                      color: isActive ? "#ffffff" : "rgba(241,235,221,0.82)",
                      border: `1px solid ${isActive ? AYA_GREEN : "rgba(241,235,221,0.24)"}`,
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
