"use client";

import { useState } from "react";
import { EVOLUTION_LEVELS } from "../../lib/karma";

export default function EvolutionJourneyTab({ stats, evolution }) {
  const [selectedLevelNum, setSelectedLevelNum] = useState(
    evolution?.currentLevel?.level || 1
  );

  const selected =
    EVOLUTION_LEVELS.find((l) => l.level === selectedLevelNum) || EVOLUTION_LEVELS[0];
  const currentNum = evolution?.currentLevel?.level || 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "12px" }}>
        <div>
          <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>
            MY ACCOUNT // 10-STAGE PROGRESSION
          </div>
          <h1 className="hack-section-title" style={{ color: "#171719" }}>
            EVOLUTION JOURNEY.
          </h1>
        </div>
        <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1.2px", color: "#171719" }}>
          {stats.lifetimeKarma.toLocaleString()} LIFETIME KARMA
        </span>
      </div>

      {/* Selected Level Inspector */}
      <div
        style={{
          background: "#171719",
          color: "#f1ebdd",
          borderTop: "4px solid #eac52b",
          padding: "24px",
          display: "grid",
          gridTemplateColumns: "150px 1fr",
          gap: "24px",
          alignItems: "center",
        }}
        className="evo-inspector"
      >
        <style>{`
          @media (max-width: 640px) {
            .evo-inspector { grid-template-columns: 1fr !important; }
          }
        `}</style>
        <div
          style={{
            border: "1px solid rgba(241,235,221,0.22)",
            background: "#1f1f22",
            aspectRatio: "3 / 4",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px",
            textAlign: "center",
          }}
        >
          <img
            src="/HACK Logo and Favicon/HACK_favicon_transparent.svg"
            alt={selected.name}
            style={{ width: "44px", height: "44px", marginBottom: "8px", opacity: selected.level <= currentNum ? 1 : 0.45 }}
          />
          <span style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "1.2px", color: "#eac52b" }}>
            LVL {String(selected.level).padStart(2, "0")}
          </span>
        </div>

        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", marginBottom: "8px" }}>
            <span style={{ background: selected.level === currentNum ? "#eac52b" : selected.level < currentNum ? "#319d46" : "rgba(241,235,221,0.12)", color: selected.level === currentNum ? "#171719" : "#f1ebdd", fontSize: "9px", fontWeight: 700, letterSpacing: "1px", padding: "3px 8px" }}>
              {selected.level < currentNum
                ? "COMPLETED"
                : selected.level === currentNum
                  ? "CURRENT LEVEL"
                  : "UPCOMING"}
            </span>
            <span style={{ fontSize: "10px", color: "#85817b", letterSpacing: "1px" }}>
              {selected.threshold.toLocaleString()} LIFETIME KARMA · {selected.trees.toLocaleString()} TREES
            </span>
          </div>
          <h2 className="hack-display-md" style={{ color: "#f1ebdd", marginBottom: "8px" }}>
            {selected.name}.
          </h2>
          <p className="hack-editorial-sm" style={{ fontStyle: "italic", color: "rgba(241,235,221,0.85)" }}>
            {selected.description}
          </p>
        </div>
      </div>

      {/* All 10 Levels Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: "12px" }}>
        {EVOLUTION_LEVELS.map((lvl) => {
          const isCompleted = lvl.level < currentNum;
          const isCurrent = lvl.level === currentNum;
          const isSelected = lvl.level === selectedLevelNum;

          return (
            <button
              key={lvl.level}
              type="button"
              onClick={() => setSelectedLevelNum(lvl.level)}
              style={{
                background: isCurrent ? "#171719" : "#ffffff",
                color: isCurrent ? "#f1ebdd" : "#171719",
                border: isSelected
                  ? "2px solid #eac52b"
                  : isCompleted
                    ? "1px solid #319d46"
                    : "1px solid #c9c1b0",
                padding: "16px",
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                <span style={{ fontSize: "9.5px", fontWeight: 700, letterSpacing: "1.2px", color: isCurrent ? "#eac52b" : isCompleted ? "#319d46" : "#85817b" }}>
                  LVL {String(lvl.level).padStart(2, "0")}
                </span>
                <span style={{ fontSize: "8.5px", fontWeight: 700, letterSpacing: "0.8px", color: isCompleted ? "#319d46" : isCurrent ? "#eac52b" : "#85817b" }}>
                  {isCompleted ? "DONE ✓" : isCurrent ? "CURRENT" : "LOCKED"}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "16px", fontWeight: 700 }}>
                {lvl.name}
              </div>
              <div style={{ fontSize: "11px", color: isCurrent ? "rgba(241,235,221,0.72)" : "#6e6a64" }}>
                {lvl.threshold.toLocaleString()} Karma · {lvl.trees.toLocaleString()} Trees
              </div>
            </button>
          );
        })}
      </div>

      {evolution?.isMaxLevel && (
        <div style={{ background: "#171719", color: "#eac52b", padding: "18px 22px", border: "1px solid #eac52b", fontFamily: "var(--font-sans)", fontSize: "13px", fontWeight: 600 }}>
          ✦ Evolution Complete — You have reached Level 10: Gaiaforge.
        </div>
      )}
    </div>
  );
}
