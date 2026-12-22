"use client";

import { useState } from "react";
import { useCart, HOUSE_CONFIG, MEMBERSHIP_PRICING } from "../../context/CartContext";

export default function HouseMembership({ houseKey = "DATURA", collectionId }) {
  const { addHouseSubscription, isHouseSubscribed } = useCart();
  const [added, setAdded] = useState(false);

  const key = houseKey.toUpperCase();
  const cfg = HOUSE_CONFIG[key] || HOUSE_CONFIG.DATURA;
  const titleCase = key.charAt(0) + key.slice(1).toLowerCase();
  const isMember = isHouseSubscribed(key);
  const isEarlyBird = MEMBERSHIP_PRICING.isEarlyBirdActive;
  const activeAnnual = isEarlyBird
    ? MEMBERSHIP_PRICING.earlyBirdAnnual
    : MEMBERSHIP_PRICING.regularAnnual;

  const handleJoin = () => {
    if (isMember) return;
    addHouseSubscription(key);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <section
      id={`${key.toLowerCase()}-membership`}
      style={{
        background: "#171719",
        color: "#f1ebdd",
        padding: "clamp(48px, 6vw, 72px) 0",
      }}
    >
      <style>{`
        .house-mem-grid {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          gap: clamp(28px, 5vw, 56px);
          align-items: center;
        }
        @media (max-width: 860px) {
          .house-mem-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="hack-container">
        <div className="house-mem-grid">
          <div>
            <span
              style={{
                display: "inline-block",
                background: cfg.color,
                color: cfg.badgeText,
                fontFamily: "var(--font-sans)",
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "1.2px",
                padding: "4px 9px",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              OPTIONAL ANNUAL MEMBERSHIP
            </span>

            <h2 className="hack-display-md" style={{ color: "#f1ebdd", marginBottom: "12px" }}>
              JOIN THE
              <br />
              {key} HOUSE.
            </h2>

            <p
              className="hack-editorial-sm"
              style={{
                fontStyle: "italic",
                color: "rgba(241, 235, 221, 0.8)",
                maxWidth: "420px",
              }}
            >
              An annual House affiliation for those who align with {cfg.role}.
              Completely optional — all {titleCase} merchandise can be purchased without joining.
            </p>
          </div>

          <div
            style={{
              background: "#1f1f22",
              border: "1px solid rgba(241, 235, 221, 0.14)",
              borderTop: `3px solid ${cfg.color}`,
              padding: "24px 26px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "12px",
                paddingBottom: "16px",
                borderBottom: "1px solid rgba(241, 235, 221, 0.12)",
                marginBottom: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "1.2px",
                    color: "#eac52b",
                    textTransform: "uppercase",
                    marginBottom: "6px",
                  }}
                >
                  {isMember
                    ? "MEMBER ACTIVE ✓"
                    : isEarlyBird
                      ? "EARLY BIRD MEMBERSHIP"
                      : "ANNUAL MEMBERSHIP"}
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "30px", fontWeight: 700, color: "#f1ebdd" }}>
                    ₹{activeAnnual}/{MEMBERSHIP_PRICING.billingPeriod}
                  </span>
                  {isEarlyBird && (
                    <span style={{ fontSize: "14px", color: "#85817b", textDecoration: "line-through" }}>
                      ₹{MEMBERSHIP_PRICING.regularAnnual}/{MEMBERSHIP_PRICING.billingPeriod}
                    </span>
                  )}
                </div>
              </div>

              <span style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b", textTransform: "uppercase" }}>
                BILLED ANNUALLY
              </span>
            </div>

            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "7px",
                fontSize: "12.5px",
                lineHeight: "18px",
                color: "rgba(241,235,221,0.85)",
                marginBottom: "20px",
              }}
            >
              <li>
                <span style={{ color: cfg.color }}>✓</span>{" "}
                {Math.round(MEMBERSHIP_PRICING.memberDiscountRate * 100)}% discount on future purchases from House {titleCase}
              </li>
              <li>
                <span style={{ color: cfg.color }}>✓</span> Access to applicable House member pricing on eligible merchandise
              </li>
              <li>
                <span style={{ color: cfg.color }}>✓</span> Existing House membership benefits, with skip, pause, and cancel where supported
              </li>
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px", marginBottom: "14px" }}>
              <button
                type="button"
                disabled={isMember}
                onClick={handleJoin}
                style={{
                  background: isMember ? "rgba(241,235,221,0.12)" : cfg.color,
                  color: isMember ? "#f1ebdd" : cfg.badgeText,
                  border: `1px solid ${isMember ? "rgba(241,235,221,0.25)" : cfg.color}`,
                  padding: "11px 22px",
                  fontFamily: "var(--font-sans)",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "1.2px",
                  textTransform: "uppercase",
                  cursor: isMember ? "default" : "pointer",
                }}
              >
                {isMember
                  ? `✓ ${key} MEMBER ACTIVE`
                  : added
                    ? "ADDED TO BAG ✓"
                    : `JOIN ${key} HOUSE`}
              </button>

              <button
                type="button"
                onClick={() =>
                  document.getElementById(collectionId || `${key.toLowerCase()}-collection`)?.scrollIntoView({ behavior: "smooth" })
                }
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid rgba(241,235,221,0.5)",
                  color: "rgba(241,235,221,0.85)",
                  fontFamily: "var(--font-sans)",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "1.1px",
                  textTransform: "uppercase",
                  paddingBottom: "2px",
                  cursor: "pointer",
                }}
              >
                SHOP WITHOUT MEMBERSHIP
              </button>
            </div>

            <p style={{ fontSize: "10.5px", lineHeight: "15px", color: "#85817b" }}>
              {MEMBERSHIP_PRICING.renewalDisclosure} Regular annual price: ₹{MEMBERSHIP_PRICING.regularAnnual}/{MEMBERSHIP_PRICING.billingPeriod}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
