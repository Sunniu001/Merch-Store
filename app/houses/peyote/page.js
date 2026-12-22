"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PeyoteIdentity from "../../components/houses/peyote/PeyoteIdentity";
import HouseCollectionSection from "../../components/houses/HouseCollectionSection";
import HouseMembership from "../../components/houses/HouseMembership";
import PeyoteWorldview from "../../components/houses/peyote/PeyoteWorldview";
import DiscoverOtherHouses from "../../components/houses/DiscoverOtherHouses";

const PEYOTE_YELLOW = "#eac52b";
const PEYOTE_TEXT_DARK = "#7a6100";

export default function PeyoteHousePage() {
  return (
    <div className="hack-page-shell" style={{ background: "#171719", color: "#f1ebdd" }}>
      <Navbar />
      <div style={{ height: "3px", width: "100%", background: PEYOTE_YELLOW }} />

      <style>{`
        .peyote-hero-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: clamp(24px, 4vw, 48px);
          align-items: center;
        }
        .peyote-hero-poster {
          justify-self: end;
          width: 100%;
          max-width: 280px;
          border: 1px solid rgba(234, 197, 43, 0.55);
          padding: 4px;
          background: #171719;
        }
        @media (max-width: 820px) {
          .peyote-hero-grid { grid-template-columns: 1fr; }
          .peyote-hero-poster { justify-self: start; max-width: 220px; }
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
          <div className="peyote-hero-grid">
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <span style={{ background: PEYOTE_YELLOW, color: "#171719", fontSize: "9px", fontWeight: 700, letterSpacing: "1.2px", padding: "4px 9px", textTransform: "uppercase" }}>
                  HOUSE 03 // LIGHT ARCHETYPE
                </span>
                <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b", textTransform: "uppercase" }}>
                  THE OPTIMISTS OF THE UNIVERSE
                </span>
              </div>

              <h1 className="hack-display-lg" style={{ color: "#f1ebdd", marginBottom: "12px" }}>
                PEYOTE.
              </h1>

              <p className="hack-editorial-md" style={{ fontStyle: "italic", color: "rgba(241, 235, 221, 0.88)", marginBottom: "24px", maxWidth: "500px" }}>
                &ldquo;Existence is extraordinary. Make something of it.&rdquo;
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("peyote-collection")?.scrollIntoView({ behavior: "smooth" })
                  }
                  style={{
                    background: PEYOTE_YELLOW,
                    color: "#171719",
                    border: `1px solid ${PEYOTE_YELLOW}`,
                    padding: "12px 22px",
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1.2px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  SHOP PEYOTE COLLECTION
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("peyote-membership")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="hack-btn-outline-light"
                  style={{ padding: "12px 22px", fontSize: "11px" }}
                >
                  JOIN PEYOTE HOUSE
                </button>
              </div>
            </div>

            <div className="peyote-hero-poster">
              <img
                src="/houses/peyote.jpg"
                alt="House Peyote original artwork"
                style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      <PeyoteIdentity />
      <HouseCollectionSection houseKey="PEYOTE" accentTextColor={PEYOTE_TEXT_DARK} />
      <HouseMembership houseKey="PEYOTE" collectionId="peyote-collection" />
      <PeyoteWorldview />
      <DiscoverOtherHouses exclude="PEYOTE" />
      <Footer />
    </div>
  );
}
