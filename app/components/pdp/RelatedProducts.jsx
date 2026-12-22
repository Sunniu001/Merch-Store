"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProductCard from "../ProductCard";

export default function RelatedProducts({ currentProductId, houseKey }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const others = data.filter((p) => String(p.id) !== String(currentProductId));
        const sameHouse = others.filter((p) => (p.house || "").toUpperCase() === (houseKey || "").toUpperCase());
        const rest = others.filter((p) => (p.house || "").toUpperCase() !== (houseKey || "").toUpperCase());
        setProducts([...sameHouse, ...rest].slice(0, 4));
      })
      .catch(() => {});
  }, [currentProductId, houseKey]);

  if (products.length === 0) return null;

  return (
    <section
      style={{
        background: "#f1ebdd",
        color: "#171719",
        padding: "clamp(48px, 6vw, 72px) 0",
      }}
    >
      <style>{`
        .hack-related-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        @media (max-width: 1024px) {
          .hack-related-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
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
            marginBottom: "28px",
          }}
        >
          <div>
            <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>
              SAME HOUSE &amp; CAPSULE
            </div>
            <h2 className="hack-section-title" style={{ color: "#171719" }}>
              YOU MIGHT ALSO DIG.
            </h2>
          </div>

          <Link
            href="/shop"
            style={{
              color: "#171719",
              textDecoration: "none",
              borderBottom: "1px solid #171719",
              paddingBottom: "3px",
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "1.4px",
              textTransform: "uppercase",
            }}
          >
            VIEW ALL PRODUCTS →
          </Link>
        </div>

        <div className="hack-related-grid">
          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
