"use client";

import { useState, useEffect } from "react";

// PROTECTED: Original hero campaign imagery preserved unchanged
const HERO_IMAGES = [
  "/Hero1.jpg",
  "/Hero2.jpg",
  "/Hero3.jpg",
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        position: "relative",
        width: "100%",
        background: "#171719",
        overflow: "hidden",
      }}
    >
      <style>{`
        .hack-hero-inner {
          min-height: 620px;
          height: clamp(580px, 72vh, 720px);
          padding: 48px 0;
          position: relative;
          display: flex;
          align-items: center;
        }
        .hack-hero-headline {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 5.2vw, 4.25rem);
          font-weight: 800;
          line-height: 0.95;
          letter-spacing: -1.5px;
          color: #f1ebdd;
          text-transform: uppercase;
          max-width: 600px;
        }
        @media (max-width: 768px) {
          .hack-hero-inner {
            min-height: 480px;
            height: auto;
            padding: 56px 0 64px;
          }
          .hack-hero-headline {
            font-size: clamp(2rem, 8.5vw, 2.85rem);
          }
        }
      `}</style>

      <div className="hack-hero-inner">
        {/* Background Slides (original campaign photographs) */}
        {HERO_IMAGES.map((src, idx) => {
          const active = idx === currentSlide;
          return (
            <img
              key={src}
              src={src}
              alt={`HACK campaign look ${idx + 1}`}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center center",
                opacity: active ? 1 : 0,
                transition: "opacity 1s ease",
                zIndex: 1,
                pointerEvents: "none",
              }}
            />
          );
        })}

        {/* Editorial dark scrim so headline stays crisp while merch remains visible on the right */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(23,23,25,0.92) 0%, rgba(23,23,25,0.72) 42%, rgba(23,23,25,0.18) 100%)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />

        {/* Content */}
        <div className="hack-container" style={{ position: "relative", zIndex: 3, width: "100%" }}>
          <div style={{ maxWidth: "560px" }}>
            <h1 className="hack-hero-headline">
              WE ARE
              <br />
              NOT FROM
              <br />
              AROUND
              <br />
              HERE.
            </h1>

            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "clamp(1.1rem, 2vw, 1.38rem)",
                color: "rgba(241, 235, 221, 0.9)",
                marginTop: "1rem",
                marginBottom: "1.6rem",
                lineHeight: 1.3,
              }}
            >
              But we have some thoughts about your planet.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <button
                type="button"
                className="hack-btn-ivory"
                onClick={() => scrollTo("new-arrivals")}
              >
                SHOP NOW
              </button>
              <button
                type="button"
                className="hack-btn-outline-light"
                onClick={() => scrollTo("brand-story")}
              >
                DISCOVER HACK
              </button>
            </div>
          </div>
        </div>

        {/* Restrained slide indicators */}
        <div
          style={{
            position: "absolute",
            bottom: "16px",
            right: "clamp(1.25rem, 4vw, 3rem)",
            display: "flex",
            gap: "6px",
            zIndex: 4,
          }}
        >
          {HERO_IMAGES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Show hero slide ${idx + 1}`}
              onClick={() => setCurrentSlide(idx)}
              style={{
                width: currentSlide === idx ? "24px" : "10px",
                height: "2px",
                border: "none",
                padding: 0,
                cursor: "pointer",
                background: currentSlide === idx ? "#f1ebdd" : "rgba(241, 235, 221, 0.35)",
                transition: "all 0.25s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
