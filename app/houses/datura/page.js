"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import DaturaIdentity from "../../components/houses/datura/DaturaIdentity";
import DaturaMembership from "../../components/houses/datura/DaturaMembership";
import DaturaWorldview from "../../components/houses/datura/DaturaWorldview";
import DiscoverOtherHouses from "../../components/houses/DiscoverOtherHouses";

const DATURA_BLUE = "#1858d4";

export default function DaturaHousePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    async function loadDaturaProducts() {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!active) return;
        if (Array.isArray(data)) {
          // Strictly filter to products unambiguously assigned to DATURA in WooCommerce
          const daturaOnly = data.filter(
            (p) =>
              (p.categories || []).some((c) => c.toUpperCase().trim() === "DATURA")
          );
          setProducts(daturaOnly);
        }
      } catch (err) {
        if (!active) return;
        setError("Unable to load Datura collection from WooCommerce right now.");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadDaturaProducts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="hack-page-shell" style={{ background: "#171719", color: "#f1ebdd" }}>
      <Navbar />

      {/* Subtle Datura accent bar below shared header */}
      <div style={{ height: "3px", width: "100%", background: DATURA_BLUE }} />

      <style>{`
        .datura-hero-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: clamp(24px, 4vw, 48px);
          align-items: center;
        }
        .datura-hero-poster {
          justify-self: end;
          width: 100%;
          max-width: 280px;
          border: 1px solid rgba(24, 88, 212, 0.55);
          padding: 4px;
          background: #171719;
        }
        .datura-products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        @media (max-width: 1024px) {
          .datura-products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
          }
        }
        @media (max-width: 820px) {
          .datura-hero-grid {
            grid-template-columns: 1fr;
          }
          .datura-hero-poster {
            justify-self: start;
            max-width: 220px;
          }
        }
        @media (max-width: 680px) {
          .datura-products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
        }
      `}</style>

      {/* SECTION A — COMPACT DATURA HERO */}
      <section
        style={{
          background: "#171719",
          color: "#f1ebdd",
          padding: "clamp(36px, 5vw, 56px) 0",
          borderBottom: "1px solid rgba(241, 235, 221, 0.12)",
        }}
      >
        <div className="hack-container">
          <div className="datura-hero-grid">
            <div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "14px",
                }}
              >
                <span
                  style={{
                    background: DATURA_BLUE,
                    color: "#ffffff",
                    fontSize: "9px",
                    fontWeight: 700,
                    letterSpacing: "1.2px",
                    padding: "4px 9px",
                    textTransform: "uppercase",
                  }}
                >
                  HOUSE 01 // WATER ARCHETYPE
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "1.2px",
                    color: "#85817b",
                    textTransform: "uppercase",
                  }}
                >
                  THE PHILOSOPHERS OF THE UNIVERSE
                </span>
              </div>

              <h1
                className="hack-display-lg"
                style={{ color: "#f1ebdd", marginBottom: "12px" }}
              >
                DATURA.
              </h1>

              <p
                className="hack-editorial-md"
                style={{
                  fontStyle: "italic",
                  color: "rgba(241, 235, 221, 0.88)",
                  marginBottom: "24px",
                  maxWidth: "480px",
                }}
              >
                &ldquo;The universe has patterns. We seek to understand them.&rdquo;
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("datura-collection")?.scrollIntoView({ behavior: "smooth" })
                  }
                  style={{
                    background: DATURA_BLUE,
                    color: "#ffffff",
                    border: `1px solid ${DATURA_BLUE}`,
                    padding: "12px 22px",
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1.2px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  SHOP DATURA COLLECTION
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("datura-membership")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="hack-btn-outline-light"
                  style={{ padding: "12px 22px", fontSize: "11px" }}
                >
                  JOIN DATURA HOUSE
                </button>
              </div>
            </div>

            {/* Original Supplied Datura Artwork */}
            <div className="datura-hero-poster">
              <img
                src="/houses/datura.jpg"
                alt="House Datura original artwork"
                style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B — INTERACTIVE HOUSE IDENTITY */}
      <DaturaIdentity />

      {/* SECTION 4 — DATURA MERCHANDISE COLLECTION (LIVE WOOCOMMERCE) */}
      <section
        id="datura-collection"
        style={{
          background: "#f1ebdd",
          color: "#171719",
          padding: "clamp(48px, 6vw, 72px) 0",
        }}
      >
        <div className="hack-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "12px",
              paddingBottom: "14px",
              borderBottom: "1px solid #c9c1b0",
              marginBottom: "24px",
            }}
          >
            <div>
              <div className="hack-eyebrow" style={{ color: DATURA_BLUE, marginBottom: "6px" }}>
                HOUSE DATURA // MERCHANDISE
              </div>
              <h2 className="hack-section-title" style={{ color: "#171719" }}>
                DATURA COLLECTION.
              </h2>
            </div>

            <Link
              href="/shop?house=DATURA"
              style={{
                color: "#171719",
                textDecoration: "none",
                borderBottom: "1px solid #171719",
                paddingBottom: "3px",
                fontFamily: "var(--font-sans)",
                fontSize: "10.5px",
                fontWeight: 600,
                letterSpacing: "1.2px",
                textTransform: "uppercase",
              }}
            >
              VIEW ALL PRODUCTS →
            </Link>
          </div>

          {error && (
            <div
              style={{
                padding: "18px",
                border: "1px solid #d83b36",
                background: "#ffffff",
                color: "#d83b36",
                fontSize: "13px",
                marginBottom: "20px",
              }}
            >
              {error}
            </div>
          )}

          {loading ? (
            <div
              style={{
                padding: "48px 0",
                textAlign: "center",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "1.4px",
                color: "#85817b",
              }}
            >
              LOADING DATURA COLLECTION...
            </div>
          ) : products.length > 0 ? (
            <div className="datura-products-grid">
              {products.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div
              style={{
                padding: "40px 24px",
                textAlign: "center",
                border: "1px solid #c9c1b0",
                background: "#ffffff",
                fontSize: "13px",
                color: "#4e4a44",
              }}
            >
              No Datura products are currently assigned in WooCommerce.
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5 — OPTIONAL DATURA ANNUAL MEMBERSHIP */}
      <DaturaMembership />

      {/* SECTION 3 — DATURA WORLDVIEW */}
      <DaturaWorldview />

      {/* SECTION 6 — DISCOVER OTHER HOUSES */}
      <DiscoverOtherHouses exclude="DATURA" />

      <Footer />
    </div>
  );
}
