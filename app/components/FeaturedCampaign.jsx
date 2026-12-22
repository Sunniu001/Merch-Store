"use client";

// Configurable featured campaign content
const FEATURED_CAMPAIGN = {
  eyebrow: "FEATURED COLLECTION // CAPSULE DROP",
  headline: "ORBITAL ARCHIVE DROP.",
  description:
    "Limited-run graphic streetwear, house capsules, and heavyweight essentials designed for cosmic travellers.",
  ctaLabel: "SHOP THE DROP →",
  image: "/Hero2.jpg",
  imageAlt: "HACK featured collection campaign look",
};

export default function FeaturedCampaign() {
  const scrollToShop = () => {
    document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="featured-collection"
      style={{
        background: "#f1ebdd",
        color: "#171719",
        padding: "clamp(3.5rem, 7vw, 5.5rem) 0",
      }}
    >
      <style>{`
        .hack-campaign-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(2rem, 5vw, 4rem);
          align-items: center;
        }
        @media (max-width: 820px) {
          .hack-campaign-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="hack-container">
        <div className="hack-campaign-grid">
          {/* Campaign Photo Frame (reusing existing campaign photography) */}
          <div
            style={{
              border: "1px solid rgba(23, 23, 25, 0.25)",
              padding: "6px",
              background: "#f1ebdd",
            }}
          >
            <div style={{ aspectRatio: "16 / 10", overflow: "hidden", background: "#171719" }}>
              <img
                src={FEATURED_CAMPAIGN.image}
                alt={FEATURED_CAMPAIGN.imageAlt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>

          {/* Editorial Copy */}
          <div>
            <span
              style={{
                display: "inline-block",
                background: "#171719",
                color: "#f1ebdd",
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                padding: "4px 10px",
                marginBottom: "1rem",
              }}
            >
              {FEATURED_CAMPAIGN.eyebrow}
            </span>

            <h2
              className="hack-section-title"
              style={{ color: "#171719", marginBottom: "1rem" }}
            >
              {FEATURED_CAMPAIGN.headline}
            </h2>

            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "clamp(1.1rem, 1.8vw, 1.32rem)",
                color: "#3f3d3a",
                lineHeight: 1.45,
                marginBottom: "1.75rem",
                maxWidth: "460px",
              }}
            >
              {FEATURED_CAMPAIGN.description}
            </p>

            <button type="button" className="hack-btn-dark" onClick={scrollToShop}>
              {FEATURED_CAMPAIGN.ctaLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
