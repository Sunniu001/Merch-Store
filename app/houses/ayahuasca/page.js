"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import AyahuascaIdentity from "../../components/houses/ayahuasca/AyahuascaIdentity";
import HouseCollectionSection from "../../components/houses/HouseCollectionSection";
import HouseMembership from "../../components/houses/HouseMembership";
import AyahuascaWorldview from "../../components/houses/ayahuasca/AyahuascaWorldview";
import DiscoverOtherHouses from "../../components/houses/DiscoverOtherHouses";

const AYA_GREEN = "#319d46";

export default function AyahuascaHousePage() {
  return (
    <div className="hack-page-shell" style={{ background: "#171719", color: "#f1ebdd" }}>
      <Navbar />
      <div style={{ height: "3px", width: "100%", background: AYA_GREEN }} />

      <style>{`
        .aya-hero-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: clamp(24px, 4vw, 48px);
          align-items: center;
        }
        .aya-hero-poster {
          justify-self: end;
          width: 100%;
          max-width: 280px;
          border: 1px solid rgba(49, 157, 70, 0.55);
          padding: 4px;
          background: #171719;
        }
        @media (max-width: 820px) {
          .aya-hero-grid { grid-template-columns: 1fr; }
          .aya-hero-poster { justify-self: start; max-width: 220px; }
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
          <div className="aya-hero-grid">
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <span style={{ background: AYA_GREEN, color: "#ffffff", fontSize: "9px", fontWeight: 700, letterSpacing: "1.2px", padding: "4px 9px", textTransform: "uppercase" }}>
                  HOUSE 04 // EARTH ARCHETYPE
                </span>
                <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b", textTransform: "uppercase" }}>
                  THE STEWARDS OF NATURE
                </span>
              </div>

              <h1 className="hack-display-lg" style={{ color: "#f1ebdd", marginBottom: "12px" }}>
                AYAHUASCA.
              </h1>

              <p className="hack-editorial-md" style={{ fontStyle: "italic", color: "rgba(241, 235, 221, 0.88)", marginBottom: "24px", maxWidth: "500px" }}>
                &ldquo;Everything is connected. Nothing exists alone.&rdquo;
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("ayahuasca-collection")?.scrollIntoView({ behavior: "smooth" })
                  }
                  style={{
                    background: AYA_GREEN,
                    color: "#ffffff",
                    border: `1px solid ${AYA_GREEN}`,
                    padding: "12px 22px",
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1.2px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  SHOP AYAHUASCA COLLECTION
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("ayahuasca-membership")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="hack-btn-outline-light"
                  style={{ padding: "12px 22px", fontSize: "11px" }}
                >
                  JOIN AYAHUASCA HOUSE
                </button>
              </div>
            </div>

            <div className="aya-hero-poster">
              <img
                src="/houses/ayahuasca.jpg"
                alt="House Ayahuasca original artwork"
                style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      <AyahuascaIdentity />
      <HouseCollectionSection houseKey="AYAHUASCA" accentTextColor={AYA_GREEN} />
      <HouseMembership houseKey="AYAHUASCA" collectionId="ayahuasca-collection" />
      <AyahuascaWorldview />
      <DiscoverOtherHouses exclude="AYAHUASCA" />
      <Footer />
    </div>
  );
}
