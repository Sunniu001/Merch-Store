"use client";

import { useState } from "react";
import { HOUSE_CONFIG } from "../../context/CartContext";

const selectStyle = {
  background: "#ffffff",
  color: "#171719",
  border: "1px solid #c9c1b0",
  padding: "7px 26px 7px 10px",
  fontFamily: "var(--font-sans)",
  fontSize: "10px",
  fontWeight: 600,
  letterSpacing: "1px",
  textTransform: "uppercase",
  cursor: "pointer",
  outline: "none",
  minWidth: "120px",
};

export default function ShopFilterBar({
  filters,
  onChange,
  onReset,
  availableSizes = [],
  availableColors = [],
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeCount = [
    filters.house !== "ALL",
    filters.price !== "ALL",
    filters.size !== "ALL",
    filters.color !== "ALL",
    filters.availability !== "ALL",
  ].filter(Boolean).length;

  const renderControls = (isDrawer = false) => (
    <div
      style={{
        display: "flex",
        flexDirection: isDrawer ? "column" : "row",
        flexWrap: isDrawer ? "nowrap" : "wrap",
        gap: isDrawer ? "12px" : "8px",
        alignItems: isDrawer ? "stretch" : "center",
      }}
    >
      <select
        aria-label="Filter by house"
        value={filters.house}
        onChange={(e) => onChange("house", e.target.value)}
        style={selectStyle}
      >
        <option value="ALL">HOUSE: ALL</option>
        {Object.keys(HOUSE_CONFIG).map((h) => (
          <option key={h} value={h}>
            HOUSE: {h}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by price"
        value={filters.price}
        onChange={(e) => onChange("price", e.target.value)}
        style={selectStyle}
      >
        <option value="ALL">PRICE: ALL</option>
        <option value="under-500">PRICE: UNDER ₹500</option>
        <option value="500-1000">PRICE: ₹500 – ₹1,000</option>
        <option value="1000-2000">PRICE: ₹1,000 – ₹2,000</option>
        <option value="2000-plus">PRICE: ₹2,000+</option>
      </select>

      <select
        aria-label="Filter by size"
        value={filters.size}
        onChange={(e) => onChange("size", e.target.value)}
        style={selectStyle}
      >
        <option value="ALL">SIZE: ALL</option>
        {availableSizes.map((s) => (
          <option key={s} value={s}>
            SIZE: {s.toUpperCase()}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by colour"
        value={filters.color}
        onChange={(e) => onChange("color", e.target.value)}
        style={selectStyle}
      >
        <option value="ALL">COLOUR: ALL</option>
        {availableColors.map((c) => (
          <option key={c} value={c}>
            COLOUR: {c.toUpperCase()}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by availability"
        value={filters.availability}
        onChange={(e) => onChange("availability", e.target.value)}
        style={selectStyle}
      >
        <option value="ALL">AVAILABILITY: ALL</option>
        <option value="instock">IN STOCK</option>
        <option value="outofstock">OUT OF STOCK</option>
      </select>

      {activeCount > 0 && (
        <button
          type="button"
          onClick={onReset}
          style={{
            background: "transparent",
            border: "none",
            borderBottom: "1px solid #171719",
            color: "#171719",
            fontFamily: "var(--font-sans)",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "1px",
            padding: "4px 2px",
            cursor: "pointer",
            textTransform: "uppercase",
            alignSelf: isDrawer ? "flex-start" : "center",
          }}
        >
          RESET ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <>
      <style>{`
        .hack-filter-desktop {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .hack-filter-mobile {
          display: none;
        }
        @media (max-width: 860px) {
          .hack-filter-desktop {
            display: none;
          }
          .hack-filter-mobile {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
          }
        }
      `}</style>

      {/* Desktop Compact Horizontal Toolbar */}
      <div className="hack-filter-desktop">
        {renderControls(false)}

        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "1.2px",
              color: "#85817b",
            }}
          >
            SORT:
          </span>
          <select
            aria-label="Sort products"
            value={filters.sort}
            onChange={(e) => onChange("sort", e.target.value)}
            style={selectStyle}
          >
            <option value="featured">FEATURED</option>
            <option value="newest">NEWEST</option>
            <option value="price-asc">PRICE: LOW TO HIGH</option>
            <option value="price-desc">PRICE: HIGH TO LOW</option>
            <option value="popularity">POPULARITY</option>
          </select>
        </div>
      </div>

      {/* Mobile Compact Bar */}
      <div className="hack-filter-mobile">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          style={{
            background: "#171719",
            color: "#f1ebdd",
            border: "1px solid #171719",
            padding: "8px 14px",
            fontFamily: "var(--font-sans)",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "1.2px",
            textTransform: "uppercase",
            cursor: "pointer",
          }}
        >
          FILTERS {activeCount > 0 ? `(${activeCount})` : ""}
        </button>

        <select
          aria-label="Sort products"
          value={filters.sort}
          onChange={(e) => onChange("sort", e.target.value)}
          style={{ ...selectStyle, flex: 1, maxWidth: "180px" }}
        >
          <option value="featured">SORT: FEATURED</option>
          <option value="newest">NEWEST</option>
          <option value="price-asc">PRICE: LOW TO HIGH</option>
          <option value="price-desc">PRICE: HIGH TO LOW</option>
          <option value="popularity">POPULARITY</option>
        </select>
      </div>

      {/* Mobile Filter Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
          onClick={() => setDrawerOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 400,
            background: "rgba(23, 23, 25, 0.72)",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(320px, 90vw)",
              height: "100%",
              background: "#f1ebdd",
              color: "#171719",
              padding: "24px 20px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #c9c1b0", paddingBottom: "12px" }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700, textTransform: "uppercase" }}>
                FILTERS
              </span>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setDrawerOpen(false)}
                style={{ background: "transparent", border: "none", fontSize: "20px", color: "#171719", cursor: "pointer" }}
              >
                ×
              </button>
            </div>

            {renderControls(true)}

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="hack-btn-dark"
              style={{ width: "100%", marginTop: "auto" }}
            >
              APPLY FILTERS
            </button>
          </div>
        </div>
      )}
    </>
  );
}
