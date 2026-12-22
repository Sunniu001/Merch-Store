"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import KavaIdentity from "../../components/houses/kava/KavaIdentity";
import HouseCollectionSection from "../../components/houses/HouseCollectionSection";
import HouseMembership from "../../components/houses/HouseMembership";
import KavaWorldview from "../../components/houses/kava/KavaWorldview";
import DiscoverOtherHouses from "../../components/houses/DiscoverOtherHouses";

const KAVA_RED = "#d83b36";

export default function KavaHousePage() {
  return (
    <div className="hack-page-shell" style={{ background: "#171719", color: "#f1ebdd" }}>
      <Navbar />
      <div style={{ height: "3px", width: "100%", background: KAVA_RED }} />

      <style>{`
        .kava-hero-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: clamp(24px, 4vw, 48px);
          align-items: center;
        }
        .kava-hero-poster {
          justify-self: end;
          width: 100%;
          max-width: 280px;
          border: 1px solid rgba(216, 59, 54, 0.55);
          padding: 4px;
          background: #171719;
        }
        @media (max-width: 820px) {
          .kava-hero-grid { grid-template-columns: 1fr; }
          .kava-hero-poster { justify-self: start; max-width: 220px; }
        }
      `}</style>

      <section
        style={{
          background: "#171719",
          color: "#f1ebdd",
          padding: "clamp(36px, 5vw, 56px) 0",
          borderBottom: "1px solid rgba(241, 235, 221, 0.12)",
        }}
      >
        <div className="hack-container">
          <div className="kava-hero-grid">
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <span style={{ background: KAVA_RED, color: "#ffffff", fontSize: "9px", fontWeight: 700, letterSpacing: "1.2px", padding: "4px 9px", textTransform: "uppercase" }}>
                  HOUSE 05 // FIRE ARCHETYPE
                </span>
                <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b", textTransform: "uppercase" }}>
                  THE ADVENTURERS OF THE UNIVERSE
                </span>
              </div>

              <h1 className="hack-display-lg" style={{ color: "#f1ebdd", marginBottom: "12px" }}>
                KAVA.
              </h1>

              <p className="hack-editorial-md" style={{ fontStyle: "italic", color: "rgba(241, 235, 221, 0.88)", marginBottom: "24px", maxWidth: "500px" }}>
                &ldquo;The unknown is not a boundary. It is an invitation.&rdquo;
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("kava-collection")?.scrollIntoView({ behavior: "smooth" })
                  }
                  style={{
                    background: KAVA_RED,
                    color: "#ffffff",
                    border: `1px solid ${KAVA_RED}`,
                    padding: "12px 22px",
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1.2px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  SHOP KAVA COLLECTION
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("kava-membership")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="hack-btn-outline-light"
                  style={{ padding: "12px 22px", fontSize: "11px" }}
                >
                  JOIN KAVA HOUSE
                </button>
              </div>
            </div>

            <div className="kava-hero-poster">
              <img
                src="/houses/kava.jpg"
                alt="House Kava original artwork"
                style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      <KavaIdentity />
      <HouseCollectionSection houseKey="KAVA" accentTextColor={KAVA_RED} />
      <HouseMembership houseKey="KAVA" collectionId="kava-collection" />
      <KavaWorldview />
      <DiscoverOtherHouses exclude="KAVA" />
      <Footer />
    </div>
  );
}
