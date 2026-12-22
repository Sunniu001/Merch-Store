"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart, MEMBERSHIP_PRICING } from "../context/CartContext";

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
  const { addHouseSubscription, isHouseSubscribed } = useCart();
  const [added, setAdded] = useState(false);

  const isMember = isHouseSubscribed(house.key);
  const isEarlyBird = MEMBERSHIP_PRICING.isEarlyBirdActive;
  const activeAnnual = isEarlyBird
    ? MEMBERSHIP_PRICING.earlyBirdAnnual
    : MEMBERSHIP_PRICING.regularAnnual;
  const houseTitleCase = house.key.charAt(0) + house.key.slice(1).toLowerCase();

  const handleAddMembership = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isMember) return;
    addHouseSubscription(house.key);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={() => onSelect(house.key)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(house.key);
        }
      }}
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

          {/* Expanded Membership Features & Subscription Add to Cart */}
          {isExpanded && (
            <div
              className="hack-house-membership"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="hack-house-sub-head">
                <span className="hack-house-sub-label">
                  {isMember
                    ? "MEMBER ACTIVE ✓"
                    : isEarlyBird
                      ? "EARLY BIRD MEMBERSHIP"
                      : "ANNUAL MEMBERSHIP"}
                </span>
                <span className="hack-house-sub-price">
                  <strong style={{ color: "#f1ebdd" }}>
                    ₹{activeAnnual}/{MEMBERSHIP_PRICING.billingPeriod}
                  </strong>
                  {isEarlyBird && (
                    <span className="hack-house-sub-strike">
                      ₹{MEMBERSHIP_PRICING.regularAnnual}/{MEMBERSHIP_PRICING.billingPeriod}
                    </span>
                  )}
                </span>
              </div>

              <ul className="hack-house-features">
                <li>
                  <span style={{ color: house.color }}>✓</span>{" "}
                  {Math.round(MEMBERSHIP_PRICING.memberDiscountRate * 100)}% discount on future purchases from House {houseTitleCase}
                </li>
                <li>
                  <span style={{ color: house.color }}>✓</span> Access to applicable House member pricing on eligible drops
                </li>
                <li>
                  <span style={{ color: house.color }}>✓</span> Skip, pause, and cancel where supported
                </li>
              </ul>

              <button
                type="button"
                disabled={isMember}
                onClick={handleAddMembership}
                className="hack-house-add-btn"
                style={{
                  background: isMember ? "rgba(241,235,221,0.12)" : house.color,
                  color: isMember ? "#f1ebdd" : house.badgeText,
                  borderColor: isMember ? "rgba(241,235,221,0.25)" : house.color,
                  cursor: isMember ? "default" : "pointer",
                }}
              >
                {isMember
                  ? `✓ ${house.key} MEMBER ACTIVE`
                  : added
                    ? "ADDED TO CART ✓"
                    : `ADD ${house.key} MEMBERSHIP — ₹${activeAnnual}/YR`}
              </button>
            </div>
          )}

          <div className="hack-house-cta">
            <span>EXPLORE HOUSE</span>
            <span className="hack-house-arrow">→</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FiveHouses({ onSelectHouse }) {
  const router = useRouter();
  const [activeRow1, setActiveRow1] = useState("DATURA");
  const [activeRow2, setActiveRow2] = useState(null);

  const handleSelect = (houseKey) => {
    const routes = {
      DATURA: "/houses/datura",
      IBOGA: "/houses/iboga",
      PEYOTE: "/houses/peyote",
      AYAHUASCA: "/houses/ayahuasca",
      KAVA: "/houses/kava",
    };
    if (routes[houseKey]) {
      router.push(routes[houseKey]);
      return;
    }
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

        .hack-house-card.is-expanded {
          flex: 1.9 1 0%;
          flex-direction: row;
          border-color: var(--house-color);
        }

        .hack-house-card.is-expanded .hack-house-art {
          width: 46%;
          min-height: 430px;
          background: #f1ebdd;
          overflow: hidden;
          flex-shrink: 0;
        }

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
          padding: 24px 24px 18px;
          gap: 7px;
        }

        .hack-house-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 4px;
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
          margin-bottom: 2px;
        }

        .hack-house-desc {
          font-family: var(--font-sans);
          font-size: 13px;
          line-height: 19px;
          color: #a6a29b;
          margin-bottom: 8px;
        }

        .hack-house-membership {
          background: rgba(23, 23, 25, 0.65);
          border: 1px solid rgba(241, 235, 221, 0.14);
          padding: 14px;
          margin-top: 6px;
          margin-bottom: 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .hack-house-sub-head {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          justify-content: space-between;
          gap: 8px;
          padding-bottom: 8px;
          border-bottom: 1px solid rgba(241, 235, 221, 0.1);
        }

        .hack-house-sub-label {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.1px;
          color: #eac52b;
          text-transform: uppercase;
        }

        .hack-house-sub-price {
          display: inline-flex;
          align-items: baseline;
          gap: 6px;
          font-family: var(--font-sans);
          font-size: 13px;
        }

        .hack-house-sub-strike {
          font-size: 11px;
          color: #85817b;
          text-decoration: line-through;
        }

        .hack-house-features {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 5px;
          font-family: var(--font-sans);
          font-size: 11.5px;
          line-height: 16px;
          color: rgba(241, 235, 221, 0.85);
        }

        .hack-house-add-btn {
          width: 100%;
          border: 1px solid;
          padding: 10px 12px;
          font-family: var(--font-sans);
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 1.1px;
          text-transform: uppercase;
          transition: opacity 0.15s ease;
        }

        .hack-house-add-btn:hover:not(:disabled) {
          opacity: 0.9;
        }

        .hack-house-cta {
          margin-top: auto;
          padding-top: 12px;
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
