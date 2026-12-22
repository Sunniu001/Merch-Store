"use client";

import { useState } from "react";

const DATURA_BLUE = "#1858d4";

const PRINCIPLES = [
  {
    key: "OBSERVATION",
    num: "01",
    title: "OBSERVATION",
    short: "Looking beyond immediate appearances.",
    detail:
      "Datura begins with unhurried attention — reading subtle shifts in light, form, and behaviour before terrestrial assumptions take hold.",
  },
  {
    key: "KNOWLEDGE",
    num: "02",
    title: "KNOWLEDGE",
    short: "Accumulating understanding through inquiry.",
    detail:
      "Every unanswered question is a coordinate. Knowledge accumulates through disciplined curiosity, conversation, and patient study.",
  },
  {
    key: "REFLECTION",
    num: "03",
    title: "REFLECTION",
    short: "Considering relationships, consequences and meaning.",
    detail:
      "Like water holding the sky, reflection pauses long enough to see how action, context, and memory reshape one another.",
  },
  {
    key: "CONTINUITY",
    num: "04",
    title: "CONTINUITY",
    short: "Recognising patterns and connections across time.",
    detail:
      "Nothing exists in isolation. Continuity traces how small gestures ripple forward across seasons, cultures, and orbits.",
  },
];

export default function DaturaWorldview() {
  const [activeKey, setActiveKey] = useState("OBSERVATION");
  const active = PRINCIPLES.find((p) => p.key === activeKey) || PRINCIPLES[0];

  return (
    <section
      style={{
        background: "#f1ebdd",
        color: "#171719",
        padding: "clamp(52px, 7vw, 84px) 0",
      }}
    >
      <style>{`
        .datura-worldview-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: clamp(28px, 5vw, 56px);
          align-items: center;
        }
        .datura-diagram-nodes {
          display: grid;
          grid-template-columns: 1fr 120px 1fr;
          align-items: center;
          gap: 12px;
        }
        @keyframes daturaFlow {
          to { stroke-dashoffset: -24; }
        }
        .datura-flow-line {
          animation: daturaFlow 1.8s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .datura-flow-line { animation: none !important; }
        }
        @media (max-width: 960px) {
          .datura-worldview-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .datura-diagram-nodes {
            grid-template-columns: 1fr;
          }
          .datura-diagram-center {
            order: -1;
            margin: 0 auto;
          }
        }
      `}</style>

      <div className="hack-container">
        <div className="datura-worldview-grid">
          {/* Left: Original Supplied Datura Artwork */}
          <div
            style={{
              border: "1px solid #c9c1b0",
              padding: "6px",
              background: "#f1ebdd",
            }}
          >
            <img
              src="/houses/datura.jpg"
              alt="DATURA — The Philosophers original artwork"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Right: Editorial Copy + Interactive 4-Principle Diagram */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <div className="hack-eyebrow" style={{ color: DATURA_BLUE, marginBottom: "8px" }}>
                DATURA WORLDVIEW
              </div>
              <h2 className="hack-section-title" style={{ color: "#171719", marginBottom: "8px" }}>
                SYSTEMS WITHIN SYSTEMS.
              </h2>
              <p
                className="hack-editorial-md"
                style={{ fontStyle: "italic", color: "#3f3d3a" }}
              >
                &ldquo;Where terrestrial noise settles, patterns emerge.&rdquo;
              </p>
            </div>

            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13.5px", lineHeight: "21px", color: "#4e4a44" }}>
              Like water finding its level across ancient stepwells, House Datura approaches the
              universe with patience and composure. Rather than forcing meaning onto unfamiliar
              worlds, the Philosophers study how subtle forces — botanical cycles, human rituals,
              and celestial orbits — echo one another.
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13.5px", lineHeight: "21px", color: "#4e4a44" }}>
              Understanding is never static. It moves between four living disciplines that keep
              inquiry grounded, curious, and connected across time.
            </p>

            {/* Interactive Diagram Box */}
            <div
              style={{
                marginTop: "8px",
                border: "1px solid #c9c1b0",
                background: "#e6dfce",
              }}
            >
              <div style={{ position: "relative", padding: "22px 18px" }}>
                {/* Subtle SVG connecting lines (desktop) */}
                <svg
                  viewBox="0 0 600 180"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                    opacity: 0.7,
                  }}
                >
                  <circle cx="300" cy="90" r="76" fill="none" stroke="rgba(23,23,25,0.12)" strokeDasharray="3 4" />
                  <line
                    x1="180"
                    y1="45"
                    x2="265"
                    y2="82"
                    stroke={activeKey === "OBSERVATION" ? DATURA_BLUE : "rgba(23,23,25,0.22)"}
                    strokeWidth={activeKey === "OBSERVATION" ? "1.8" : "1"}
                    strokeDasharray="5 4"
                    className={activeKey === "OBSERVATION" ? "datura-flow-line" : ""}
                  />
                  <line
                    x1="420"
                    y1="45"
                    x2="335"
                    y2="82"
                    stroke={activeKey === "KNOWLEDGE" ? DATURA_BLUE : "rgba(23,23,25,0.22)"}
                    strokeWidth={activeKey === "KNOWLEDGE" ? "1.8" : "1"}
                    strokeDasharray="5 4"
                    className={activeKey === "KNOWLEDGE" ? "datura-flow-line" : ""}
                  />
                  <line
                    x1="180"
                    y1="135"
                    x2="265"
                    y2="98"
                    stroke={activeKey === "REFLECTION" ? DATURA_BLUE : "rgba(23,23,25,0.22)"}
                    strokeWidth={activeKey === "REFLECTION" ? "1.8" : "1"}
                    strokeDasharray="5 4"
                    className={activeKey === "REFLECTION" ? "datura-flow-line" : ""}
                  />
                  <line
                    x1="420"
                    y1="135"
                    x2="335"
                    y2="98"
                    stroke={activeKey === "CONTINUITY" ? DATURA_BLUE : "rgba(23,23,25,0.22)"}
                    strokeWidth={activeKey === "CONTINUITY" ? "1.8" : "1"}
                    strokeDasharray="5 4"
                    className={activeKey === "CONTINUITY" ? "datura-flow-line" : ""}
                  />
                </svg>

                <div className="datura-diagram-nodes" style={{ position: "relative", zIndex: 2 }}>
                  {/* Left pair */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {[PRINCIPLES[0], PRINCIPLES[2]].map((p) => {
                      const isActive = p.key === activeKey;
                      return (
                        <button
                          key={p.key}
                          type="button"
                          onClick={() => setActiveKey(p.key)}
                          style={{
                            background: isActive ? DATURA_BLUE : "#ffffff",
                            color: isActive ? "#ffffff" : "#171719",
                            border: `1px solid ${isActive ? DATURA_BLUE : "#c9c1b0"}`,
                            padding: "10px 12px",
                            textAlign: "left",
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                          }}
                        >
                          <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "1px", opacity: isActive ? 0.9 : 0.65, marginBottom: "2px" }}>
                            {p.num} // {p.title}
                          </div>
                          <div style={{ fontSize: "11px", lineHeight: "15px", opacity: isActive ? 0.95 : 0.78 }}>
                            {p.short}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Center Datura Symbol */}
                  <div
                    className="datura-diagram-center"
                    style={{
                      width: "92px",
                      height: "92px",
                      borderRadius: "50%",
                      background: "#171719",
                      color: "#f1ebdd",
                      border: `2px solid ${DATURA_BLUE}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto",
                      gap: "2px",
                    }}
                  >
                    <img
                      src="/HACK Logo and Favicon/HACK_favicon_transparent.svg"
                      alt="Datura symbol"
                      style={{ width: "26px", height: "26px", objectFit: "contain" }}
                    />
                    <span style={{ fontSize: "8px", fontWeight: 700, letterSpacing: "1.4px" }}>
                      DATURA
                    </span>
                  </div>

                  {/* Right pair */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {[PRINCIPLES[1], PRINCIPLES[3]].map((p) => {
                      const isActive = p.key === activeKey;
                      return (
                        <button
                          key={p.key}
                          type="button"
                          onClick={() => setActiveKey(p.key)}
                          style={{
                            background: isActive ? DATURA_BLUE : "#ffffff",
                            color: isActive ? "#ffffff" : "#171719",
                            border: `1px solid ${isActive ? DATURA_BLUE : "#c9c1b0"}`,
                            padding: "10px 12px",
                            textAlign: "left",
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                          }}
                        >
                          <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "1px", opacity: isActive ? 0.9 : 0.65, marginBottom: "2px" }}>
                            {p.num} // {p.title}
                          </div>
                          <div style={{ fontSize: "11px", lineHeight: "15px", opacity: isActive ? 0.95 : 0.78 }}>
                            {p.short}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active Principle Readout */}
              <div
                style={{
                  background: "#ffffff",
                  borderTop: "1px solid #c9c1b0",
                  padding: "14px 18px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.2px", color: DATURA_BLUE }}>
                    {active.title} — {active.short.toUpperCase()}
                  </span>
                  <span style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                    SELECT A PRINCIPLE
                  </span>
                </div>
                <p style={{ fontSize: "12.5px", lineHeight: "19px", color: "#3f3d3a" }}>
                  {active.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
