"use client";

import Link from "next/link";
import { HOUSE_CONFIG } from "../../context/CartContext";

const ORDER = ["DATURA", "IBOGA", "PEYOTE", "AYAHUASCA", "KAVA"];

export default function ExploreByHouse({ onSelectHouse }) {
  return (
    <section
      style={{
        background: "#171719",
        color: "#f1ebdd",
        padding: "clamp(36px, 5vw, 56px) 0",
        borderBottom: "1px solid rgba(241, 235, 221, 0.12)",
      }}
    >
      <style>{`
        .hack-explore-houses {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 12px;
        }
        @media (max-width: 1024px) {
          .hack-explore-houses {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 640px) {
          .hack-explore-houses {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <div className="hack-container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          <div>
            <div className="hack-eyebrow" style={{ marginBottom: "4px" }}>
              OPTIONAL EXPLORATION
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(20px, 2.4vw, 28px)",
                fontWeight: 700,
                letterSpacing: "-0.4px",
                textTransform: "uppercase",
                color: "#f1ebdd",
              }}
            >
              EXPLORE BY HOUSE.
            </h2>
          </div>

          <Link
            href="/#five-houses"
            style={{
              color: "#f1ebdd",
              textDecoration: "none",
              borderBottom: "1px solid rgba(241, 235, 221, 0.55)",
              paddingBottom: "2px",
              fontFamily: "var(--font-sans)",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "1.2px",
              textTransform: "uppercase",
            }}
          >
            BROWSE ALL HOUSES
          </Link>
        </div>

        <div className="hack-explore-houses">
          {ORDER.map((key) => {
            const h = HOUSE_CONFIG[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  if (onSelectHouse) onSelectHouse(key);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                style={{
                  background: "#1f1f22",
                  border: "1px solid rgba(241, 235, 221, 0.14)",
                  borderTop: `3px solid ${h.color}`,
                  padding: "10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "border-color 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = h.color)}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(241, 235, 221, 0.14)";
                  e.currentTarget.style.borderTopColor = h.color;
                }}
              >
                <img
                  src={h.poster}
                  alt={h.name}
                  style={{
                    width: "44px",
                    height: "54px",
                    objectFit: "cover",
                    flexShrink: 0,
                    display: "block",
                  }}
                />
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#f1ebdd",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {h.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontStyle: "italic",
                      fontSize: "13px",
                      color: "#85817b",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {h.role.replace(/^The\s+/, "")}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
