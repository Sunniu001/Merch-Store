"use client";

export default function BrandStory() {
  return (
    <section
      id="brand-story"
      style={{
        background: "#171719",
        color: "#f1ebdd",
        padding: "clamp(2.75rem, 5vw, 4rem) 0",
        borderBottom: "1px solid rgba(241, 235, 221, 0.12)",
      }}
    >
      <style>{`
        .hack-story-grid {
          display: grid;
          grid-template-columns: auto 1.2fr 0.9fr;
          gap: clamp(1.5rem, 4vw, 3rem);
          align-items: center;
        }
        @media (max-width: 820px) {
          .hack-story-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
        }
      `}</style>

      <div className="hack-container">
        <div className="hack-story-grid">
          {/* Supplied HACK transparent SVG glyph */}
          <img
            src="/HACK Logo and Favicon/HACK_favicon_transparent.svg"
            alt="HACK glyph"
            style={{
              width: "68px",
              height: "68px",
              display: "block",
              objectFit: "contain",
            }}
          />

          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#eac52b",
                marginBottom: "0.45rem",
              }}
            >
              THE HIPPIE ALIENS UNIVERSE
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                color: "#f1ebdd",
                marginBottom: "0.35rem",
              }}
            >
              EARTH IS A STRANGE PLACE.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "1.1rem",
                color: "rgba(241, 235, 221, 0.85)",
              }}
            >
              We came for the sunsets. Stayed for the chaos.
            </p>
          </div>

          <div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.82rem",
                color: "#85817b",
                lineHeight: 1.6,
                marginBottom: "0.9rem",
              }}
            >
              HACK (Hippie Alien Cosmic Klub) is the official apparel, art, and
              collectibles label of the Hippie Aliens universe. Five Houses.
              Countless perspectives. One extremely confusing planet.
            </p>
            <button
              type="button"
              onClick={() =>
                document.getElementById("five-houses")?.scrollIntoView({ behavior: "smooth" })
              }
              style={{
                background: "transparent",
                border: "none",
                borderBottom: "1px solid #f1ebdd",
                color: "#f1ebdd",
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                paddingBottom: "3px",
                cursor: "pointer",
              }}
            >
              EXPLORE THE FIVE HOUSES →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
