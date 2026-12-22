"use client";

import { useState } from "react";

const IBOGA_PURPLE = "#9638c8";

const BRANCHES = [
  {
    key: "IMAGINATION",
    num: "01",
    title: "IMAGINATION",
    short: "Inventing unseen worlds.",
    detail:
      "Iboga begins where certainty ends — asking what silhouettes, symbols, and societies could exist if no inherited rulebook remained.",
  },
  {
    key: "PERCEPTION",
    num: "02",
    title: "PERCEPTION",
    short: "Reframing familiar angles.",
    detail:
      "By tilting the lens just slightly, ordinary terrestrial objects reveal strange humor, rhythm, and latent beauty.",
  },
  {
    key: "POSSIBILITY",
    num: "03",
    title: "POSSIBILITY",
    short: "Testing open horizons.",
    detail:
      "Consensus reality is treated as an early draft. Possibility invites curiosity before skepticism closes the door.",
  },
  {
    key: "TRANSFORMATION",
    num: "04",
    title: "TRANSFORMATION",
    short: "Turning vision into form.",
    detail:
      "Dreamlike ideas become wearable, tangible artifacts — bridging inner imagination and shared cultural space.",
  },
];

export default function IbogaWorldview() {
  const [activeKey, setActiveKey] = useState("IMAGINATION");
  const active = BRANCHES.find((b) => b.key === activeKey) || BRANCHES[0];

  return (
    <section
      style={{
        background: "#f1ebdd",
        color: "#171719",
        padding: "clamp(52px, 7vw, 84px) 0",
      }}
    >
      <style>{`
        .iboga-worldview-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: clamp(28px, 5vw, 56px);
          align-items: center;
        }
        .iboga-branch-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }
        @keyframes ibogaPrismFlow {
          to { stroke-dashoffset: -20; }
        }
        .iboga-prism-line {
          animation: ibogaPrismFlow 1.8s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .iboga-prism-line { animation: none !important; }
        }
        @media (max-width: 960px) {
          .iboga-worldview-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .iboga-branch-row { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      <div className="hack-container">
        <div className="iboga-worldview-grid">
          <div style={{ border: "1px solid #c9c1b0", padding: "6px", background: "#f1ebdd" }}>
            <img
              src="/houses/iboga.jpg"
              alt="IBOGA — The Dreamers original artwork"
              style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <div className="hack-eyebrow" style={{ color: IBOGA_PURPLE, marginBottom: "8px" }}>
                IBOGA WORLDVIEW
              </div>
              <h2 className="hack-section-title" style={{ color: "#171719", marginBottom: "8px" }}>
                BEYOND THE VISIBLE.
              </h2>
              <p className="hack-editorial-md" style={{ fontStyle: "italic", color: "#3f3d3a" }}>
                &ldquo;What exists is only one version of what could be.&rdquo;
              </p>
            </div>

            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13.5px", lineHeight: "21px", color: "#4e4a44" }}>
              House Iboga treats consensus reality as an early draft. Moving like air through
              open thresholds, the Dreamers look past what is merely familiar to test what
              happens when perception bends.
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13.5px", lineHeight: "21px", color: "#4e4a44" }}>
              From a single imaginative spark, four divergent currents carry unconventional
              thought toward new form.
            </p>

            {/* Branching Prism Diagram (distinct from Datura!) */}
            <div style={{ marginTop: "8px", border: "1px solid #c9c1b0", background: "#e6dfce" }}>
              <div style={{ padding: "20px 16px 18px" }}>
                <div className="iboga-branch-row">
                  {BRANCHES.map((b) => {
                    const isActive = b.key === activeKey;
                    return (
                      <button
                        key={b.key}
                        type="button"
                        onClick={() => setActiveKey(b.key)}
                        style={{
                          background: isActive ? IBOGA_PURPLE : "#ffffff",
                          color: isActive ? "#ffffff" : "#171719",
                          border: `1px solid ${isActive ? IBOGA_PURPLE : "#c9c1b0"}`,
                          padding: "10px",
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <div style={{ fontSize: "8.5px", fontWeight: 700, letterSpacing: "0.8px", opacity: isActive ? 0.9 : 0.65, marginBottom: "4px" }}>
                          {b.num} // {b.title}
                        </div>
                        <div style={{ fontSize: "10.5px", lineHeight: "14px", opacity: isActive ? 0.95 : 0.78 }}>
                          {b.short}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Converging Prism SVG Lines */}
                <svg viewBox="0 0 600 62" preserveAspectRatio="none" width="100%" height="58" aria-hidden="true" style={{ display: "block" }}>
                  {[75, 225, 375, 525].map((x, idx) => {
                    const isActive = BRANCHES[idx].key === activeKey;
                    return (
                      <line
                        key={x}
                        x1={x}
                        y1="0"
                        x2="300"
                        y2="58"
                        stroke={isActive ? IBOGA_PURPLE : "rgba(23,23,25,0.25)"}
                        strokeWidth={isActive ? "2" : "1"}
                        strokeDasharray="5 4"
                        className={isActive ? "iboga-prism-line" : ""}
                      />
                    );
                  })}
                </svg>

                {/* Central Origin Prism Pill */}
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <div
                    style={{
                      background: "#171719",
                      color: "#f1ebdd",
                      border: `1px solid ${IBOGA_PURPLE}`,
                      padding: "8px 18px",
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "1.4px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span style={{ width: "6px", height: "6px", background: IBOGA_PURPLE, transform: "rotate(45deg)", display: "inline-block" }} />
                    IBOGA // ORIGIN PRISM
                  </div>
                </div>
              </div>

              {/* Active Branch Readout */}
              <div style={{ background: "#ffffff", borderTop: "1px solid #c9c1b0", padding: "14px 18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.2px", color: IBOGA_PURPLE }}>
                    {active.title} — {active.short.toUpperCase()}
                  </span>
                  <span style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                    SELECT A BRANCH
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
