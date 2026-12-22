"use client";

import { useState, useEffect, useMemo } from "react";
import ProductCard from "./ProductCard";
import { HOUSE_CONFIG } from "../context/CartContext";

const CATEGORY_TABS = [
  { key: "ALL", label: "ALL PRODUCTS" },
  { key: "T-SHIRTS", label: "T-SHIRTS", match: ["t-shirt", "t-shirts", "topwear"] },
  { key: "HOODIES", label: "HOODIES", match: ["hoodie", "hoodies", "sweatshirt"] },
  { key: "ACCESSORIES", label: "ACCESSORIES", match: ["accessories", "accessory", "cap", "caps", "bag", "tote", "socks", "scarf"] },
  { key: "COLLECTIBLES", label: "COLLECTIBLES", match: ["collectible", "collectibles", "art", "print", "poster", "vinyl"] },
];

export default function Products({ activeFilter, onFilterChange }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [internalFilter, setInternalFilter] = useState("ALL");
  const [showAllNew, setShowAllNew] = useState(false);

  const selectedFilter = activeFilter ?? internalFilter;
  const setFilter = (val) => {
    setInternalFilter(val);
    if (onFilterChange) onFilterChange(val);
  };

  useEffect(() => {
    async function getProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (Array.isArray(data)) {
          setProducts(data);
        }
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        setLoading(false);
      }
    }
    getProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedFilter === "ALL") return products;
    if (HOUSE_CONFIG[selectedFilter]) {
      return products.filter(
        (p) =>
          (p.house || "").toUpperCase() === selectedFilter ||
          (p.categories || []).some((c) => c.toUpperCase() === selectedFilter)
      );
    }
    const tab = CATEGORY_TABS.find((t) => t.key === selectedFilter);
    if (tab?.match) {
      return products.filter((p) => {
        const cats = (p.categories || []).map((c) => c.toLowerCase());
        return cats.some((c) => tab.match.some((kw) => c.includes(kw)));
      });
    }
    return products;
  }, [products, selectedFilter]);

  // New Arrivals: WooCommerce returns newest first by default
  const newArrivals = useMemo(() => {
    const sorted = [...filteredProducts].sort((a, b) => {
      const da = a.dateCreated ? new Date(a.dateCreated).getTime() : 0;
      const db = b.dateCreated ? new Date(b.dateCreated).getTime() : 0;
      return db - da;
    });
    return showAllNew ? sorted : sorted.slice(0, 4);
  }, [filteredProducts, showAllNew]);

  // Bestsellers: use actual totalSales when available, otherwise curated fallback slice of real products
  const bestsellers = useMemo(() => {
    const hasSalesData = products.some((p) => (p.totalSales || 0) > 0);
    if (hasSalesData) {
      return [...products]
        .sort((a, b) => (b.totalSales || 0) - (a.totalSales || 0))
        .slice(0, 4);
    }
    return products.slice(4, 8).length >= 4 ? products.slice(4, 8) : products.slice(0, 4);
  }, [products]);

  return (
    <>
      <style>{`
        .hack-product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }
        @media (max-width: 1024px) {
          .hack-product-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 680px) {
          .hack-product-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.75rem;
          }
        }
      `}</style>

      {/* Category Filter Bar */}
      <div
        style={{
          background: "#f1ebdd",
          borderBottom: "1px solid rgba(23, 23, 25, 0.14)",
          padding: "0.9rem 0",
        }}
      >
        <div
          className="hack-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.66rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: "#85817b",
              textTransform: "uppercase",
            }}
          >
            {HOUSE_CONFIG[selectedFilter]
              ? `FILTERED BY HOUSE // ${selectedFilter}`
              : "SHOP BY CATEGORY"}
          </span>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            {CATEGORY_TABS.map((tab) => {
              const active = selectedFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setFilter(tab.key);
                    setShowAllNew(false);
                  }}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    padding: "0.4rem 0.75rem",
                    cursor: "pointer",
                    background: active ? "#171719" : "transparent",
                    color: active ? "#f1ebdd" : "#171719",
                    border: active ? "1px solid #171719" : "1px solid rgba(23, 23, 25, 0.25)",
                    transition: "all 0.15s ease",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
            {HOUSE_CONFIG[selectedFilter] && (
              <button
                type="button"
                onClick={() => setFilter("ALL")}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  padding: "0.4rem 0.75rem",
                  cursor: "pointer",
                  background: "#171719",
                  color: "#f1ebdd",
                  border: "1px solid #171719",
                }}
              >
                {selectedFilter} ×
              </button>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 04 — NEW ARRIVALS */}
      <section
        id="new-arrivals"
        style={{
          background: "#f1ebdd",
          color: "#171719",
          padding: "clamp(3rem, 6vw, 4.5rem) 0",
        }}
      >
        <div className="hack-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1rem",
              paddingBottom: "1rem",
              borderBottom: "1px solid rgba(23, 23, 25, 0.2)",
              marginBottom: "1.75rem",
            }}
          >
            <div>
              <div className="hack-eyebrow" style={{ marginBottom: "0.4rem" }}>
                NEW ARRIVALS // {selectedFilter === "ALL" ? "LATEST DROP" : selectedFilter}
              </div>
              <h2 className="hack-section-title" style={{ color: "#171719" }}>
                FRESH FROM THE MOTHERSHIP.
              </h2>
            </div>

            {filteredProducts.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllNew((v) => !v)}
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid #171719",
                  color: "#171719",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  paddingBottom: "3px",
                  cursor: "pointer",
                }}
              >
                {showAllNew ? "SHOW LESS ↑" : `VIEW ALL PRODUCTS (${filteredProducts.length}) →`}
              </button>
            )}
          </div>

          {loading ? (
            <div style={{ padding: "3rem 0", textAlign: "center", fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "#85817b" }}>
              LOADING PRODUCTS...
            </div>
          ) : newArrivals.length > 0 ? (
            <div className="hack-product-grid">
              {newArrivals.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div
              style={{
                padding: "3rem 1.5rem",
                textAlign: "center",
                border: "1px solid rgba(23,23,25,0.16)",
                background: "rgba(255,255,255,0.5)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
                color: "#85817b",
              }}
            >
              No products found in {selectedFilter}.{" "}
              <button
                type="button"
                onClick={() => setFilter("ALL")}
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid #171719",
                  color: "#171719",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  marginLeft: "0.25rem",
                }}
              >
                View all products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 05 — BESTSELLERS */}
      <section
        id="bestsellers"
        style={{
          background: "#e6dfce",
          color: "#171719",
          padding: "clamp(3rem, 6vw, 4.5rem) 0",
          borderTop: "1px solid #c9c1b0",
        }}
      >
        <div className="hack-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1rem",
              paddingBottom: "1rem",
              borderBottom: "1px solid rgba(23, 23, 25, 0.2)",
              marginBottom: "1.75rem",
            }}
          >
            <div>
              <div className="hack-eyebrow" style={{ marginBottom: "0.4rem" }}>
                BESTSELLERS // MOST REQUESTED
              </div>
              <h2 className="hack-section-title" style={{ color: "#171719" }}>
                THE PEOPLE HAVE SPOKEN.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setFilter("ALL");
                setShowAllNew(true);
                document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                background: "transparent",
                border: "none",
                borderBottom: "1px solid #171719",
                color: "#171719",
                fontFamily: "var(--font-mono)",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                paddingBottom: "3px",
                cursor: "pointer",
              }}
            >
              SHOP BESTSELLERS →
            </button>
          </div>

          {!loading && bestsellers.length > 0 && (
            <div className="hack-product-grid">
              {bestsellers.map((p) => (
                <ProductCard key={`bs-${p.id}`} p={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
