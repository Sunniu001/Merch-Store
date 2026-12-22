"use client";

import { useState } from "react";

const PEYOTE_YELLOW = "#eac52b";
const PEYOTE_TEXT_DARK = "#7a6100";

const RAYS = [
  {
    key: "EXPRESSION",
    num: "01",
    title: "EXPRESSION",
    short: "Making inner joy visible in form and colour.",
    detail:
      "Peyote believes garments, music, and graphic art are how a civilisation celebrates being awake in the universe.",
  },
  {
    key: "CONNECTION",
    num: "02",
    title: "CONNECTION",
    short: "Gathering people into shared warmth.",
    detail:
      "Meaning amplifies across a room. Shared humour, stories, and rituals turn isolated travellers into a living community.",
  },
  {
    key: "CREATIVITY",
    num: "03",
    title: "CREATIVITY",
    short: "Turning raw existence into art and play.",
    detail:
      "Everything around us is material for making something brighter, stranger, and worth remembering.",
  },
  {
    key: "OPTIMISM",
    num: "04",
    title: "OPTIMISM",
    short: "Finding possibility inside difficult moments.",
    detail:
      "Even across chaotic terrain, Peyote looks for the warm horizon — choosing radiant momentum over cynicism.",
  },
];

export default function PeyoteWorldview() {
  const [activeKey, setActiveKey] = useState("EXPRESSION");
  const active = RAYS.find((r) => r.key === activeKey) || RAYS[0];

  return (
    <section
      style={{
        background: "#f1ebdd",
        color: "#171719",
        padding: "clamp(52px, 7vw, 84px) 0",
      }}
    >
      <style>{`
        .peyote-worldview-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: clamp(28px, 5vw, 56px);
          align-items: center;
        }
        .peyote-solar-diagram {
          display: grid;
          grid-template-columns: 150px 1fr;
          gap: 12px;
          align-items: stretch;
        }
        @keyframes peyoteCoreSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .peyote-core-spin {
          transform-origin: 24px 24px;
          animation: peyoteCoreSpin 28s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .peyote-core-spin { animation: none !important; }
        }
        @media (max-width: 960px) {
          .peyote-worldview-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 580px) {
          .peyote-solar-diagram { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="hack-container">
        <div className="peyote-worldview-grid">
          <div style={{ border: "1px solid #c9c1b0", padding: "6px", background: "#f1ebdd" }}>
            <img
              src="/houses/peyote.jpg"
              alt="PEYOTE — The Optimists original artwork"
              style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <div className="hack-eyebrow" style={{ color: PEYOTE_TEXT_DARK, marginBottom: "8px" }}>
                PEYOTE WORLDVIEW
              </div>
              <h2 className="hack-section-title" style={{ color: "#171719", marginBottom: "8px" }}>
                THE ART OF BEING ALIVE.
              </h2>
              <p className="hack-editorial-md" style={{ fontStyle: "italic", color: "#3f3d3a" }}>
                &ldquo;The universe is not merely something to observe. It is something to experience.&rdquo;
              </p>
            </div>

            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13.5px", lineHeight: "21px", color: "#4e4a44" }}>
              House Peyote refuses to treat seriousness as the only measure of depth. The Optimists
              meet a chaotic cosmos with humour, colour, and shared celebration — turning difficult
              terrain into something worth gathering around.
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13.5px", lineHeight: "21px", color: "#4e4a44" }}>
              Like sunlight refracting into four warm bands, Peyote&apos;s philosophy radiates outward
              through expression, connection, creativity, and optimism.
            </p>

            {/* Solar Core Radiating Ray Diagram (distinct from Datura & Iboga!) */}
            <div style={{ marginTop: "8px", border: "1px solid #c9c1b0", background: "#e6dfce" }}>
              <div style={{ padding: "18px" }}>
                <div className="peyote-solar-diagram">
                  <div
                    style={{
                      background: "#171719",
                      color: PEYOTE_YELLOW,
                      border: `1.5px solid ${PEYOTE_YELLOW}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "18px 12px",
                      gap: "10px",
                      textAlign: "center",
                    }}
                  >
                    <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
                      <g className="peyote-core-spin">
                        {Array.from({ length: 8 }).map((_, i) => {
                          const a = (i * 45 * Math.PI) / 180;
                          return (
                            <line
                              key={i}
                              x1="24"
                              y1="24"
                              x2={24 + Math.cos(a) * 20}
                              y2={24 + Math.sin(a) * 20}
                              stroke={PEYOTE_YELLOW}
                              strokeWidth="1.4"
                            />
                          );
                        })}
                      </g>
                      <circle cx="24" cy="24" r="9" fill="#171719" stroke={PEYOTE_YELLOW} strokeWidth="1.4" />
                      <circle cx="24" cy="24" r="3" fill="#fef08a" />
                    </svg>
                    <span style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "1.4px" }}>
                      PEYOTE
                      <br />
                      SOLAR CORE
                    </span>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {RAYS.map((r) => {
                      const isActive = r.key === activeKey;
                      return (
                        <button
                          key={r.key}
                          type="button"
                          onClick={() => setActiveKey(r.key)}
                          style={{
                            background: isActive ? PEYOTE_YELLOW : "#ffffff",
                            color: "#171719",
                            border: `1px solid ${isActive ? "#c9a400" : "#c9c1b0"}`,
                            padding: "10px 12px",
                            textAlign: "left",
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                          }}
                        >
                          <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "1px", marginBottom: "2px" }}>
                            {r.num} // {r.title}
                          </div>
                          <div style={{ fontSize: "11px", lineHeight: "15px", color: isActive ? "#171719" : "#4e4a44" }}>
                            {r.short}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div style={{ background: "#ffffff", borderTop: "1px solid #c9c1b0", padding: "14px 18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.2px", color: PEYOTE_TEXT_DARK }}>
                    {active.title} — {active.short.toUpperCase()}
                  </span>
                  <span style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                    SELECT A RAY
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
