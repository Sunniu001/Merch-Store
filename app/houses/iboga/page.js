"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import IbogaIdentity from "../../components/houses/iboga/IbogaIdentity";
import HouseCollectionSection from "../../components/houses/HouseCollectionSection";
import HouseMembership from "../../components/houses/HouseMembership";
import IbogaWorldview from "../../components/houses/iboga/IbogaWorldview";
import DiscoverOtherHouses from "../../components/houses/DiscoverOtherHouses";

const IBOGA_PURPLE = "#9638c8";

export default function IbogaHousePage() {
  return (
    <div className="hack-page-shell" style={{ background: "#171719", color: "#f1ebdd" }}>
      <Navbar />
      <div style={{ height: "3px", width: "100%", background: IBOGA_PURPLE }} />

      <style>{`
        .iboga-hero-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: clamp(24px, 4vw, 48px);
          align-items: center;
        }
        .iboga-hero-poster {
          justify-self: end;
          width: 100%;
          max-width: 280px;
          border: 1px solid rgba(150, 56, 200, 0.55);
          padding: 4px;
          background: #171719;
        }
        @media (max-width: 820px) {
          .iboga-hero-grid { grid-template-columns: 1fr; }
          .iboga-hero-poster { justify-self: start; max-width: 220px; }
        }
      `}</style>

      {/* Hero */}
      <section
        style={{
          background: "#171719",
          color: "#f1ebdd",
          padding: "clamp(36px, 5vw, 56px) 0",
          borderBottom: "1px solid rgba(241, 235, 221, 0.12)",
        }}
      >
        <div className="hack-container">
          <div className="iboga-hero-grid">
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <span style={{ background: IBOGA_PURPLE, color: "#ffffff", fontSize: "9px", fontWeight: 700, letterSpacing: "1.2px", padding: "4px 9px", textTransform: "uppercase" }}>
                  HOUSE 02 // AIR ARCHETYPE
                </span>
                <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b", textTransform: "uppercase" }}>
                  THE DREAMERS OF THE UNIVERSE
                </span>
              </div>

              <h1 className="hack-display-lg" style={{ color: "#f1ebdd", marginBottom: "12px" }}>
                IBOGA.
              </h1>

              <p className="hack-editorial-md" style={{ fontStyle: "italic", color: "rgba(241, 235, 221, 0.88)", marginBottom: "24px", maxWidth: "500px" }}>
                &ldquo;Reality is only the beginning of what can be imagined.&rdquo;
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("iboga-collection")?.scrollIntoView({ behavior: "smooth" })
                  }
                  style={{
                    background: IBOGA_PURPLE,
                    color: "#ffffff",
                    border: `1px solid ${IBOGA_PURPLE}`,
                    padding: "12px 22px",
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1.2px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  SHOP IBOGA COLLECTION
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("iboga-membership")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="hack-btn-outline-light"
                  style={{ padding: "12px 22px", fontSize: "11px" }}
                >
                  JOIN IBOGA HOUSE
                </button>
              </div>
            </div>

            <div className="iboga-hero-poster">
              <img
                src="/houses/iboga.jpg"
                alt="House Iboga original artwork"
                style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      <IbogaIdentity />
      <HouseCollectionSection houseKey="IBOGA" accentTextColor={IBOGA_PURPLE} />
      <HouseMembership houseKey="IBOGA" collectionId="iboga-collection" />
      <IbogaWorldview />
      <DiscoverOtherHouses exclude="IBOGA" />
      <Footer />
    </div>
  );
}
