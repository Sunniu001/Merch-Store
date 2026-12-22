"use client";

import Link from "next/link";
import { HOUSE_CONFIG } from "../../context/CartContext";

const ALL_HOUSES = ["DATURA", "IBOGA", "PEYOTE", "AYAHUASCA", "KAVA"];

const HOUSE_ROUTES = {
  DATURA: "/houses/datura",
  IBOGA: "/houses/iboga",
  PEYOTE: "/houses/peyote",
  AYAHUASCA: "/houses/ayahuasca",
  KAVA: "/houses/kava",
};

export default function DiscoverOtherHouses({ exclude = "DATURA" }) {
  const others = ALL_HOUSES.filter((h) => h !== exclude.toUpperCase());

  return (
    <section
      style={{
        background: "#171719",
        color: "#f1ebdd",
        padding: "clamp(48px, 6vw, 72px) 0",
        borderBottom: "1px solid rgba(241, 235, 221, 0.12)",
      }}
    >
      <style>{`
        .hack-other-houses-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        @media (max-width: 1024px) {
          .hack-other-houses-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 520px) {
          .hack-other-houses-grid {
            grid-template-columns: 1fr;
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
            marginBottom: "28px",
          }}
        >
          <div>
            <div className="hack-eyebrow" style={{ color: "#eac52b", marginBottom: "6px" }}>
              THE COLLECTIVE
            </div>
            <h2 className="hack-section-title" style={{ color: "#f1ebdd" }}>
              DISCOVER OTHER HOUSES.
            </h2>
          </div>

          <Link
            href="/#five-houses"
            style={{
              color: "#f1ebdd",
              textDecoration: "none",
              borderBottom: "1px solid rgba(241,235,221,0.55)",
              paddingBottom: "2px",
              fontFamily: "var(--font-sans)",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "1.2px",
              textTransform: "uppercase",
            }}
          >
            SHOP ALL HOUSES →
          </Link>
        </div>

        <div className="hack-other-houses-grid">
          {others.map((key) => {
            const h = HOUSE_CONFIG[key];
            return (
              <Link
                key={key}
                href={HOUSE_ROUTES[key] || `/shop?house=${key}`}
                style={{
                  textDecoration: "none",
                  background: "#1f1f22",
                  border: "1px solid rgba(241,235,221,0.14)",
                  borderTop: `3px solid ${h.color}`,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  transition: "border-color 0.2s ease, transform 0.2s ease",
                }}
              >
                <div style={{ width: "100%", aspectRatio: "3 / 4", background: "#f1ebdd", overflow: "hidden" }}>
                  <img
                    src={h.poster}
                    alt={`${h.name} — ${h.role}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>

                <div style={{ padding: "14px 16px 14px", display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
                  <span
                    style={{
                      alignSelf: "flex-start",
                      background: h.color,
                      color: h.badgeText,
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "1px",
                      padding: "2px 6px",
                      marginBottom: "4px",
                    }}
                  >
                    {h.colorLabel}
                  </span>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700, color: "#f1ebdd" }}>
                    {h.name}
                  </div>
                  <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "15px", color: "rgba(241,235,221,0.8)", marginBottom: "10px" }}>
                    {h.role.replace(/^The\s+/, "")}
                  </div>
                  <div
                    style={{
                      marginTop: "auto",
                      paddingTop: "10px",
                      borderTop: "1px solid rgba(241,235,221,0.12)",
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "1.1px",
                      color: "#f1ebdd",
                    }}
                  >
                    <span>EXPLORE {h.name}</span>
                    <span>→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
