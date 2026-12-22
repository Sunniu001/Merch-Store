"use client";

import { useState } from "react";

const ROW_1 = [
  {
    key: "DATURA",
    number: "HOUSE 01",
    colorLabel: "BLUE",
    color: "#1858d4",
    badgeText: "#ffffff",
    role: "The Philosophers",
    shortDesc: "Contemplative observers questioning terrestrial paradox.",
    fullDesc:
      "Contemplative observers questioning terrestrial paradox, time, and the quiet absurdity of human rituals.",
    image: "/houses/datura.jpg",
  },
  {
    key: "IBOGA",
    number: "HOUSE 02",
    colorLabel: "PURPLE",
    color: "#9638c8",
    badgeText: "#ffffff",
    role: "The Dreamers",
    shortDesc: "Astral visionaries weaving surrealist silhouettes from cosmic drift.",
    fullDesc:
      "Astral visionaries weaving surrealist silhouettes from nocturnal transmissions, lucid frequencies, and cosmic drift.",
    image: "/houses/iboga.jpg",
  },
];

const ROW_2 = [
  {
    key: "PEYOTE",
    number: "HOUSE 03",
    colorLabel: "YELLOW",
    color: "#eac52b",
    badgeText: "#171719",
    role: "The Optimists",
    shortDesc: "Solar travellers finding radiant humour inside human chaos.",
    fullDesc:
      "Solar travellers finding radiant humour inside human chaos, chasing desert light and electric warmth across orbits.",
    image: "/houses/peyote.jpg",
  },
  {
    key: "AYAHUASCA",
    number: "HOUSE 04",
    colorLabel: "GREEN",
    color: "#319d46",
    badgeText: "#ffffff",
    role: "The Stewards of Nature",
    shortDesc: "Guardians of living ecosystems and overgrown planetary roots.",
    fullDesc:
      "Guardians of living ecosystems and overgrown planetary roots, tuned into ancient botanical grids and deep Earth memory.",
    image: "/houses/ayahuasca.jpg",
    offsetTop: true,
  },
  {
    key: "KAVA",
    number: "HOUSE 05",
    colorLabel: "RED",
    color: "#d83b36",
    badgeText: "#ffffff",
    role: "The Adventurers",
    shortDesc: "Fearless explorers charting unmapped craters and outer orbits.",
    fullDesc:
      "Fearless explorers charting unmapped craters and outer orbits, built for velocity, boundary-pushing missions, and raw discovery.",
    image: "/houses/kava.jpg",
  },
];

function HouseCard({ house, isExpanded, onHover, onSelect, allowOffset }) {
  return (
    <button
      type="button"
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={() => onSelect(house.key)}
      className={`hack-house-card ${isExpanded ? "is-expanded" : "is-compact"} ${
        allowOffset && house.offsetTop ? "has-offset" : ""
      }`}
      style={{
        "--house-color": house.color,
        "--house-badge-text": house.badgeText,
      }}
    >
      {/* Original House Artwork */}
      <div className="hack-house-art">
        <img src={house.image} alt={`${house.key} — ${house.role}`} />
      </div>

      {/* Details Panel */}
      <div className="hack-house-body">
        <div
          className="hack-house-accent-bar"
          style={{ background: house.color }}
        />

        <div className="hack-house-content">
          <div className="hack-house-meta">
            <span
              className="hack-house-pill"
              style={{ background: house.color, color: house.badgeText }}
            >
              {house.colorLabel}
            </span>
            <span className="hack-house-num">{house.number}</span>
          </div>

          <h3 className="hack-house-title">{house.key}</h3>
          <div className="hack-house-role">{house.role}</div>

          <p className="hack-house-desc">
            {isExpanded ? house.fullDesc : house.shortDesc}
          </p>

          <div className="hack-house-cta">
            <span>EXPLORE HOUSE</span>
            <span className="hack-house-arrow">→</span>
          </div>
        </div>
      </div>
    </button>
  );
}

export default function FiveHouses({ onSelectHouse }) {
  // Default expanded in Row 1 is DATURA (matching the reference screenshot)
  const [activeRow1, setActiveRow1] = useState("DATURA");
  // Row 2 expands any house on hover; resets cleanly on mouse leave
  const [activeRow2, setActiveRow2] = useState(null);

  const handleSelect = (houseKey) => {
    if (onSelectHouse) onSelectHouse(houseKey);
    document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="five-houses"
      style={{
        background: "#171719",
        color: "#f1ebdd",
        padding: "clamp(64px, 8vw, 96px) 0",
      }}
    >
      <style>{`
        .hack-houses-header {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 40px;
        }

        .hack-houses-row-1,
        .hack-houses-row-2 {
          display: flex;
          gap: 20px;
          align-items: stretch;
        }

        .hack-houses-row-1 {
          margin-bottom: 24px;
        }

        .hack-house-card {
          position: relative;
          display: flex;
          background: #1f1f22;
          border: 1px solid rgba(241, 235, 221, 0.14);
          padding: 0;
          text-align: left;
          cursor: pointer;
          overflow: hidden;
          min-width: 0;
          transition:
            flex 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.25s ease,
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .hack-house-card:hover {
          border-color: var(--house-color);
        }

        /* Compact (vertical) state */
        .hack-house-card.is-compact {
          flex: 1 1 0%;
          flex-direction: column;
        }

        .hack-house-card.is-compact .hack-house-art {
          width: 100%;
          height: 300px;
          background: #f1ebdd;
          overflow: hidden;
          flex-shrink: 0;
        }

        /* Expanded (horizontal side-by-side like Datura in screenshot) */
        .hack-house-card.is-expanded {
          flex: 1.75 1 0%;
          flex-direction: row;
          border-color: var(--house-color);
        }

        .hack-house-card.is-expanded .hack-house-art {
          width: 52%;
          min-height: 400px;
          background: #f1ebdd;
          overflow: hidden;
          flex-shrink: 0;
        }

        /* Middle card subtle editorial drop in Row 2 */
        .hack-houses-row-2 .hack-house-card.has-offset:not(.is-expanded) {
          margin-top: 28px;
        }

        .hack-house-art img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .hack-house-card:hover .hack-house-art img {
          transform: scale(1.03);
        }

        .hack-house-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-width: 0;
          background: #1f1f22;
        }

        .hack-house-accent-bar {
          width: 100%;
          height: 4px;
          flex-shrink: 0;
        }

        .hack-house-content {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: 20px 22px 18px;
          gap: 6px;
        }

        .hack-house-card.is-expanded .hack-house-content {
          padding: 26px 26px 22px;
          gap: 8px;
        }

        .hack-house-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 6px;
        }

        .hack-house-pill {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          padding: 3px 8px;
        }

        .hack-house-num {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.2px;
          color: #85817b;
          text-transform: uppercase;
        }

        .hack-house-title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(20px, 2vw, 28px);
          line-height: 1.08;
          letter-spacing: -0.4px;
          color: #f1ebdd;
          text-transform: uppercase;
        }

        .hack-house-role {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 500;
          font-size: 18px;
          line-height: 1.3;
          color: rgba(241, 235, 221, 0.88);
          margin-bottom: 4px;
        }

        .hack-house-desc {
          font-family: var(--font-sans);
          font-size: 13px;
          line-height: 19px;
          color: #85817b;
          margin-bottom: 14px;
        }

        .hack-house-cta {
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid rgba(241, 235, 221, 0.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.2px;
          color: #f1ebdd;
          text-transform: uppercase;
        }

        .hack-house-arrow {
          transition: transform 0.2s ease;
        }

        .hack-house-card:hover .hack-house-arrow {
          transform: translateX(4px);
        }

        @media (max-width: 960px) {
          .hack-houses-row-1,
          .hack-houses-row-2 {
            flex-direction: column;
          }
          .hack-house-card.is-expanded,
          .hack-house-card.is-compact {
            flex-direction: column;
            flex: none;
            width: 100%;
            margin-top: 0 !important;
          }
          .hack-house-card.is-expanded .hack-house-art,
          .hack-house-card.is-compact .hack-house-art {
            width: 100%;
            height: 320px;
            min-height: 0;
          }
        }
      `}</style>

      <div className="hack-container">
        <div className="hack-houses-header">
          <div>
            <div className="hack-eyebrow" style={{ marginBottom: "10px" }}>
              FIVE ENVIRONMENTS // ONE CIVILISATION
            </div>
            <h2
              className="hack-display-md"
              style={{ color: "#f1ebdd", maxWidth: "680px" }}
            >
              FIVE HOUSES.
              <br />
              FIVE WAYS OF
              <br />
              SEEING THE
              <br />
              UNIVERSE.
            </h2>
          </div>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
              lineHeight: "18px",
              color: "#85817b",
              maxWidth: "240px",
              textAlign: "right",
            }}
          >
            Original House artworks. Distinct philosophical worlds.
          </p>
        </div>

        {/* Row 1: DATURA (expanded by default) + IBOGA */}
        <div
          className="hack-houses-row-1"
          onMouseLeave={() => setActiveRow1("DATURA")}
        >
          {ROW_1.map((house) => (
            <HouseCard
              key={house.key}
              house={house}
              isExpanded={activeRow1 === house.key}
              onHover={() => setActiveRow1(house.key)}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {/* Row 2: PEYOTE + AYAHUASCA + KAVA (any expands on hover) */}
        <div
          className="hack-houses-row-2"
          onMouseLeave={() => setActiveRow2(null)}
        >
          {ROW_2.map((house) => (
            <HouseCard
              key={house.key}
              house={house}
              isExpanded={activeRow2 === house.key}
              onHover={() => setActiveRow2(house.key)}
              onSelect={handleSelect}
              allowOffset
            />
          ))}
        </div>
      </div>
    </section>
  );
}
