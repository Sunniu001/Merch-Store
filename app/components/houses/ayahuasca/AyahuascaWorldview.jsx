"use client";

import { useState } from "react";

const AYA_GREEN = "#319d46";

const THREADS = [
  {
    key: "INTERDEPENDENCE",
    num: "01",
    title: "INTERDEPENDENCE",
    short: "Anchoring the shared commons.",
    detail:
      "Beneath every visible canopy sits an older network of shared roots holding soil, moisture, and memory in place.",
  },
  {
    key: "BALANCE",
    num: "02",
    title: "BALANCE",
    short: "Giving back what is taken.",
    detail:
      "Healthy ecosystems sustain themselves through reciprocity — recognising limits before extraction becomes collapse.",
  },
  {
    key: "RESPONSIBILITY",
    num: "03",
    title: "RESPONSIBILITY",
    short: "Protecting living systems.",
    detail:
      "Stewardship is active, not nostalgic. Every choice shapes the conditions inherited by the next cycle.",
  },
  {
    key: "REGENERATION",
    num: "04",
    title: "REGENERATION",
    short: "Renewal for next cycles.",
    detail:
      "Restoration lets soil, culture, and imagination recover deeper resilience than before.",
  },
];

export default function AyahuascaWorldview() {
  const [activeKey, setActiveKey] = useState("INTERDEPENDENCE");
  const active = THREADS.find((t) => t.key === activeKey) || THREADS[0];

  return (
    <section
      style={{
        background: "#f1ebdd",
        color: "#171719",
        padding: "clamp(52px, 7vw, 84px) 0",
      }}
    >
      <style>{`
        .aya-worldview-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: clamp(28px, 5vw, 56px);
          align-items: center;
        }
        .aya-nexus-grid {
          display: grid;
          grid-template-columns: 1fr 130px 1fr;
          gap: 12px;
          align-items: center;
        }
        @keyframes ayaFlow {
          to { stroke-dashoffset: -22; }
        }
        .aya-flow-line {
          animation: ayaFlow 2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .aya-flow-line { animation: none !important; }
        }
        @media (max-width: 960px) {
          .aya-worldview-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .aya-nexus-grid { grid-template-columns: 1fr; }
          .aya-nexus-center { order: -1; margin: 0 auto; }
        }
      `}</style>

      <div className="hack-container">
        <div className="aya-worldview-grid">
          <div style={{ border: "1px solid #c9c1b0", padding: "6px", background: "#f1ebdd" }}>
            <img
              src="/houses/ayahuasca.jpg"
              alt="AYAHUASCA — The Stewards of Nature original artwork"
              style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <div className="hack-eyebrow" style={{ color: AYA_GREEN, marginBottom: "8px" }}>
                AYAHUASCA WORLDVIEW
              </div>
              <h2 className="hack-section-title" style={{ color: "#171719", marginBottom: "8px" }}>
                EVERYTHING IS CONNECTED.
              </h2>
              <p className="hack-editorial-md" style={{ fontStyle: "italic", color: "#3f3d3a" }}>
                &ldquo;Life is a network of relationships, not a collection of isolated things.&rdquo;
              </p>
            </div>

            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13.5px", lineHeight: "21px", color: "#4e4a44" }}>
              House Ayahuasca sees no boundary between maker, material, and environment. What is
              worn on the body belongs to the same cycle as water, soil, and canopy.
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13.5px", lineHeight: "21px", color: "#4e4a44" }}>
              Select any node in the Living Web Nexus below to trace how nourishment and
              responsibility circulate.
            </p>

            {/* Living Web Nexus Diagram */}
            <div style={{ marginTop: "8px", border: "1px solid #c9c1b0", background: "#e6dfce" }}>
              <div style={{ position: "relative", padding: "22px 16px" }}>
                <svg
                  viewBox="0 0 600 170"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
                >
                  <path d="M180,44 C230,44 250,82 280,85" fill="none" stroke={activeKey === "INTERDEPENDENCE" ? AYA_GREEN : "rgba(23,23,25,0.22)"} strokeWidth={activeKey === "INTERDEPENDENCE" ? "2" : "1"} strokeDasharray="5 4" className={activeKey === "INTERDEPENDENCE" ? "aya-flow-line" : ""} />
                  <path d="M180,126 C230,126 250,88 280,85" fill="none" stroke={activeKey === "RESPONSIBILITY" ? AYA_GREEN : "rgba(23,23,25,0.22)"} strokeWidth={activeKey === "RESPONSIBILITY" ? "2" : "1"} strokeDasharray="5 4" className={activeKey === "RESPONSIBILITY" ? "aya-flow-line" : ""} />
                  <path d="M420,44 C370,44 350,82 320,85" fill="none" stroke={activeKey === "BALANCE" ? AYA_GREEN : "rgba(23,23,25,0.22)"} strokeWidth={activeKey === "BALANCE" ? "2" : "1"} strokeDasharray="5 4" className={activeKey === "BALANCE" ? "aya-flow-line" : ""} />
                  <path d="M420,126 C370,126 350,88 320,85" fill="none" stroke={activeKey === "REGENERATION" ? AYA_GREEN : "rgba(23,23,25,0.22)"} strokeWidth={activeKey === "REGENERATION" ? "2" : "1"} strokeDasharray="5 4" className={activeKey === "REGENERATION" ? "aya-flow-line" : ""} />
                </svg>

                <div className="aya-nexus-grid" style={{ position: "relative", zIndex: 2 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {[THREADS[0], THREADS[2]].map((t) => {
                      const isActive = t.key === activeKey;
                      return (
                        <button
                          key={t.key}
                          type="button"
                          onClick={() => setActiveKey(t.key)}
                          style={{
                            background: isActive ? AYA_GREEN : "#ffffff",
                            color: isActive ? "#ffffff" : "#171719",
                            border: `1px solid ${isActive ? AYA_GREEN : "#c9c1b0"}`,
                            padding: "10px 12px",
                            textAlign: "left",
                            cursor: "pointer",
                          }}
                        >
                          <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.9px", opacity: isActive ? 0.9 : 0.65, marginBottom: "2px" }}>
                            {t.num} // {t.title}
                          </div>
                          <div style={{ fontSize: "11px", lineHeight: "15px", opacity: isActive ? 0.95 : 0.78 }}>
                            {t.short}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="aya-nexus-center" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                    <div
                      style={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "50%",
                        background: "#171719",
                        border: `2px solid ${AYA_GREEN}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span style={{ width: "16px", height: "16px", borderRadius: "50%", background: AYA_GREEN, border: "3px solid #f1ebdd" }} />
                    </div>
                    <span style={{ fontSize: "8.5px", fontWeight: 700, letterSpacing: "1.2px", color: "#4e4a44", textAlign: "center" }}>
                      LIVING WEB NEXUS
                    </span>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {[THREADS[1], THREADS[3]].map((t) => {
                      const isActive = t.key === activeKey;
                      return (
                        <button
                          key={t.key}
                          type="button"
                          onClick={() => setActiveKey(t.key)}
                          style={{
                            background: isActive ? AYA_GREEN : "#ffffff",
                            color: isActive ? "#ffffff" : "#171719",
                            border: `1px solid ${isActive ? AYA_GREEN : "#c9c1b0"}`,
                            padding: "10px 12px",
                            textAlign: "left",
                            cursor: "pointer",
                          }}
                        >
                          <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.9px", opacity: isActive ? 0.9 : 0.65, marginBottom: "2px" }}>
                            {t.num} // {t.title}
                          </div>
                          <div style={{ fontSize: "11px", lineHeight: "15px", opacity: isActive ? 0.95 : 0.78 }}>
                            {t.short}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div style={{ background: "#ffffff", borderTop: "1px solid #c9c1b0", padding: "14px 18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.2px", color: AYA_GREEN }}>
                    {active.title} — {active.short.toUpperCase()}
                  </span>
                  <span style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                    SELECT A THREAD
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
