"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProductCard from "../ProductCard";

export default function HouseCollectionSection({ houseKey, accentTextColor }) {
  const key = houseKey.toUpperCase();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!active) return;
        if (Array.isArray(data)) {
          // Strictly filter to products unambiguously assigned to this House category
          const houseOnly = data.filter((p) =>
            (p.categories || []).some((c) => c.toUpperCase().trim() === key)
          );
          setProducts(houseOnly);
        }
      } catch {
        if (!active) return;
        setError(`Unable to load ${key} collection from WooCommerce right now.`);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [key]);

  return (
    <section
      id={`${key.toLowerCase()}-collection`}
      style={{
        background: "#f1ebdd",
        color: "#171719",
        padding: "clamp(48px, 6vw, 72px) 0",
      }}
    >
      <style>{`
        .house-products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        @media (max-width: 1024px) {
          .house-products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
          }
        }
        @media (max-width: 680px) {
          .house-products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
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
            paddingBottom: "14px",
            borderBottom: "1px solid #c9c1b0",
            marginBottom: "24px",
          }}
        >
          <div>
            <div
              className="hack-eyebrow"
              style={{ color: accentTextColor || "#171719", marginBottom: "6px" }}
            >
              HOUSE {key} // MERCHANDISE
            </div>
            <h2 className="hack-section-title" style={{ color: "#171719" }}>
              {key} COLLECTION.
            </h2>
          </div>

          <Link
            href={`/shop?house=${key}`}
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
            LOADING {key} COLLECTION...
          </div>
        ) : products.length > 0 ? (
          <div className="house-products-grid">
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
            No {key.charAt(0) + key.slice(1).toLowerCase()} products are currently assigned in WooCommerce.
          </div>
        )}
      </div>
    </section>
  );
}
