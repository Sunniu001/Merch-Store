"use client";

import { useState } from "react";

const KAVA_RED = "#d83b36";

const WAYPOINTS = [
  {
    key: "COURAGE",
    num: "01",
    title: "COURAGE",
    short: "Leaving safe harbor.",
    detail:
      "Every expedition begins with a deliberate decision to trade certainty for movement toward an unmapped edge.",
  },
  {
    key: "EXPLORATION",
    num: "02",
    title: "EXPLORATION",
    short: "Reading open currents.",
    detail:
      "Seeking unfamiliar places, cultures, and perspectives turns curiosity into lived territory.",
  },
  {
    key: "RESILIENCE",
    num: "03",
    title: "RESILIENCE",
    short: "Adapting through adversity.",
    detail:
      "Storms are part of navigation; resilience keeps the trajectory steady until new land appears.",
  },
  {
    key: "DISCOVERY",
    num: "04",
    title: "DISCOVERY",
    short: "Bringing stories home.",
    detail:
      "What is learned beyond the horizon expands the map for everyone who follows.",
  },
];

export default function KavaWorldview() {
  const [activeKey, setActiveKey] = useState("COURAGE");
  const active = WAYPOINTS.find((w) => w.key === activeKey) || WAYPOINTS[0];

  return (
    <section
      style={{
        background: "#f1ebdd",
        color: "#171719",
        padding: "clamp(52px, 7vw, 84px) 0",
      }}
    >
      <style>{`
        .kava-worldview-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: clamp(28px, 5vw, 56px);
          align-items: center;
        }
        .kava-waypoints-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }
        @keyframes kavaArcDash {
          to { stroke-dashoffset: -18; }
        }
        .kava-arc-dash {
          animation: kavaArcDash 1.8s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .kava-arc-dash { animation: none !important; }
        }
        @media (max-width: 960px) {
          .kava-worldview-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .kava-waypoints-row { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      <div className="hack-container">
        <div className="kava-worldview-grid">
          <div style={{ border: "1px solid #c9c1b0", padding: "6px", background: "#f1ebdd" }}>
            <img
              src="/houses/kava.jpg"
              alt="KAVA — The Adventurers original artwork"
              style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <div className="hack-eyebrow" style={{ color: KAVA_RED, marginBottom: "8px" }}>
                KAVA WORLDVIEW
              </div>
              <h2 className="hack-section-title" style={{ color: "#171719", marginBottom: "8px" }}>
                BEYOND THE HORIZON.
              </h2>
              <p className="hack-editorial-md" style={{ fontStyle: "italic", color: "#3f3d3a" }}>
                &ldquo;Every unknown world begins with the courage to take the first step.&rdquo;
              </p>
            </div>

            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13.5px", lineHeight: "21px", color: "#4e4a44" }}>
              House Kava refuses the comfort of staying parked in known coordinates. Guided by fire
              and open-water navigation, the Adventurers test what lies beyond familiar borders.
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13.5px", lineHeight: "21px", color: "#4e4a44" }}>
              Select any waypoint along the Horizon Trajectory below to inspect how Kava charts
              the unknown.
            </p>

            {/* Horizon Trajectory Arc Diagram (distinct from Datura, Iboga, Peyote, Ayahuasca!) */}
            <div style={{ marginTop: "8px", border: "1px solid #c9c1b0", background: "#e6dfce" }}>
              <div style={{ padding: "18px 16px 16px" }}>
                <svg viewBox="0 0 600 66" width="100%" height="62" aria-hidden="true" style={{ display: "block", marginBottom: "6px" }}>
                  <path
                    d="M75,52 Q300,-6 525,52"
                    fill="none"
                    stroke="rgba(23,23,25,0.22)"
                    strokeWidth="1.2"
                    strokeDasharray="5 4"
                    className="kava-arc-dash"
                  />
                  {[
                    { key: "COURAGE", x: 75, y: 52 },
                    { key: "EXPLORATION", x: 225, y: 26 },
                    { key: "RESILIENCE", x: 375, y: 26 },
                    { key: "DISCOVERY", x: 525, y: 52 },
                  ].map((pt) => {
                    const isActive = pt.key === activeKey;
                    return (
                      <circle
                        key={pt.key}
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? "6" : "4"}
                        fill={isActive ? KAVA_RED : "#171719"}
                      />
                    );
                  })}
                </svg>

                <div className="kava-waypoints-row">
                  {WAYPOINTS.map((w) => {
                    const isActive = w.key === activeKey;
                    return (
                      <button
                        key={w.key}
                        type="button"
                        onClick={() => setActiveKey(w.key)}
                        style={{
                          background: isActive ? KAVA_RED : "#ffffff",
                          color: isActive ? "#ffffff" : "#171719",
                          border: `1px solid ${isActive ? KAVA_RED : "#c9c1b0"}`,
                          padding: "10px",
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <div style={{ fontSize: "8.5px", fontWeight: 700, letterSpacing: "0.8px", opacity: isActive ? 0.9 : 0.65, marginBottom: "3px" }}>
                          {w.num} // {w.title}
                        </div>
                        <div style={{ fontSize: "10.5px", lineHeight: "14px", opacity: isActive ? 0.95 : 0.78 }}>
                          {w.short}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ background: "#ffffff", borderTop: "1px solid #c9c1b0", padding: "14px 18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.2px", color: KAVA_RED }}>
                    {active.title} — {active.short.toUpperCase()}
                  </span>
                  <span style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                    SELECT A WAYPOINT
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
