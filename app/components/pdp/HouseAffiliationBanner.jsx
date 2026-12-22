"use client";

import Link from "next/link";

export default function HouseAffiliationBanner({ houseKey, houseCfg }) {
  if (!houseCfg) return null;

  return (
    <section
      style={{
        background: "#171719",
        color: "#f1ebdd",
        padding: "clamp(48px, 6vw, 72px) 0",
      }}
    >
      <style>{`
        .hack-pdp-house-banner {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: clamp(28px, 5vw, 56px);
          align-items: center;
        }
        @media (max-width: 760px) {
          .hack-pdp-house-banner {
            grid-template-columns: 1fr;
          }
          .hack-pdp-house-poster {
            max-width: 280px;
          }
        }
      `}</style>

      <div className="hack-container">
        <div className="hack-pdp-house-banner">
          {/* Original House Artwork Poster */}
          <div
            className="hack-pdp-house-poster"
            style={{
              borderTop: `4px solid ${houseCfg.color}`,
              background: "#f1ebdd",
              overflow: "hidden",
            }}
          >
            <img
              src={houseCfg.poster}
              alt={`${houseKey} — ${houseCfg.role}`}
              style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
            />
          </div>

          {/* Editorial Copy */}
          <div>
            <span
              style={{
                display: "inline-block",
                background: houseCfg.color,
                color: houseCfg.badgeText,
                fontFamily: "var(--font-sans)",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "1.2px",
                padding: "4px 10px",
                textTransform: "uppercase",
                marginBottom: "16px",
              }}
            >
              HOUSE AFFILIATION // {houseCfg.colorLabel}
            </span>

            <h2
              className="hack-display-md"
              style={{ color: "#f1ebdd", marginBottom: "14px" }}
            >
              {houseKey} — {houseCfg.role.toUpperCase()}.
            </h2>

            <p
              className="hack-editorial-md"
              style={{
                fontStyle: "italic",
                color: "rgba(241, 235, 221, 0.85)",
                maxWidth: "560px",
                marginBottom: "24px",
              }}
            >
              {houseCfg.fullDesc}
            </p>

            <Link
              href={`/houses/${houseKey.toLowerCase()}`}
              style={{
                display: "inline-block",
                color: "#f1ebdd",
                textDecoration: "none",
                borderBottom: "1px solid #f1ebdd",
                paddingBottom: "3px",
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "1.4px",
                textTransform: "uppercase",
              }}
            >
              EXPLORE HOUSE {houseKey} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
