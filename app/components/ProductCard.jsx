"use client";

import { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart, HOUSE_CONFIG } from "../context/CartContext";

const COLOR_MAP = {
  black: "#171719",
  white: "#f5f4f0",
  blue: "#2563eb",
  red: "#dc2626",
  green: "#16a34a",
  purple: "#8b3dff",
  yellow: "#eab308",
  orange: "#ea580c",
  pink: "#ec4899",
  grey: "#6b7280",
  gray: "#6b7280",
};

const HOUSE_BADGE_COLORS = {
  DATURA: { bg: "#1858d4", text: "#ffffff" },
  IBOGA: { bg: "#9638c8", text: "#ffffff" },
  PEYOTE: { bg: "#eac52b", text: "#171719" },
  AYAHUASCA: { bg: "#319d46", text: "#ffffff" },
  KAVA: { bg: "#d83b36", text: "#ffffff" },
};

export default function ProductCard({ p }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const colors = p.colors?.length ? p.colors : [];
  const sizes = p.sizes?.length ? p.sizes : [];

  const [selectedColor, setSelectedColor] = useState(colors[0] || null);
  const [selectedSize] = useState(sizes[0] || null);
  const [slideIdx, setSlideIdx] = useState(0);
  const dragStartX = useRef(null);
  const didSwipe = useRef(false);

  // Match WooCommerce variation for selected color
  const matchedVariation = useMemo(() => {
    if (!p.variations?.length) return null;
    return (
      p.variations.find(
        (v) => v.color && selectedColor && v.color.toLowerCase() === selectedColor.toLowerCase()
      ) || null
    );
  }, [p.variations, selectedColor]);

  // Always keep the 3 product images: index 0 swaps with selected color, images 1 & 2 stay fixed
  const gallery = useMemo(() => {
    const primary = matchedVariation?.image || p.images?.[0] || p.image || null;
    const secondary = (p.images || []).slice(1);
    return [primary, ...secondary].filter(Boolean);
  }, [p, matchedVariation]);

  const activeImage = gallery[slideIdx] || p.image || null;
  const activePriceStr = matchedVariation?.price || p.price || "";

  const houseKey = (p.house || "").toUpperCase();
  const badgeStyle = HOUSE_BADGE_COLORS[houseKey] || null;
  const houseCfg = HOUSE_CONFIG[houseKey];

  const handleSelectColor = (color) => {
    setSelectedColor(color);
    setSlideIdx(0);
  };

  const handlePointerDown = (e) => {
    if (gallery.length <= 1) return;
    dragStartX.current = e.clientX;
    didSwipe.current = false;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null || gallery.length <= 1) return;
    const deltaX = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(deltaX) > 30) {
      didSwipe.current = true;
      setSlideIdx((prev) =>
        deltaX < 0
          ? (prev + 1) % gallery.length
          : (prev - 1 + gallery.length) % gallery.length
      );
    }
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      ...p,
      productId: p.id,
      variationId: matchedVariation?.id || null,
      selectedColor,
      selectedSize,
      image: activeImage,
      price: activePriceStr,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article
      style={{
        background: "#ffffff",
        border: "1px solid rgba(23, 23, 25, 0.12)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        transition: "border-color 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(23, 23, 25, 0.45)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(23, 23, 25, 0.12)";
      }}
    >
      {/* 4:5 Image Frame (swipeable + blur transition) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { dragStartX.current = null; }}
        style={{
          position: "relative",
          aspectRatio: "4 / 5",
          width: "100%",
          background: "#e9e5dc",
          overflow: "hidden",
          touchAction: "pan-y",
          userSelect: "none",
          cursor: gallery.length > 1 ? "grab" : "pointer",
        }}
      >
        {/* Minimal House Badge */}
        {badgeStyle && (
          <span
            style={{
              position: "absolute",
              top: "10px",
              left: "10px",
              zIndex: 6,
              background: badgeStyle.bg,
              color: badgeStyle.text,
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              padding: "3px 7px",
              textTransform: "uppercase",
              pointerEvents: "none",
            }}
          >
            {houseCfg?.name || houseKey}
          </span>
        )}

        {/* Sale badge (only when WooCommerce product is actually on sale) */}
        {p.was && (
          <span
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              zIndex: 6,
              background: "#171719",
              color: "#f1ebdd",
              fontFamily: "var(--font-mono)",
              fontSize: "0.58rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              padding: "3px 7px",
              textTransform: "uppercase",
              pointerEvents: "none",
            }}
          >
            SALE
          </span>
        )}

        <Link
          href={`/product/${p.id}`}
          draggable={false}
          onClick={(e) => {
            if (didSwipe.current) {
              e.preventDefault();
              didSwipe.current = false;
            }
          }}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
          }}
        >
          {activeImage ? (
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={activeImage}
                alt={p.name}
                draggable={false}
                initial={{ opacity: 0, filter: "blur(8px)", scale: 1.03 }}
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={{ opacity: 0, filter: "blur(8px)", scale: 0.99 }}
                transition={{ duration: 0.24, ease: "easeInOut" }}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </AnimatePresence>
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#85817b",
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
              }}
            >
              NO IMAGE
            </div>
          )}
        </Link>

        {/* Minimal slide dots (no arrows) */}
        {gallery.length > 1 && (
          <div
            style={{
              position: "absolute",
              bottom: "10px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "5px",
              zIndex: 6,
              background: "rgba(23, 23, 25, 0.55)",
              padding: "4px 8px",
            }}
          >
            {gallery.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View image ${idx + 1}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSlideIdx(idx);
                }}
                style={{
                  width: slideIdx === idx ? "14px" : "5px",
                  height: "5px",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  background: slideIdx === idx ? "#f1ebdd" : "rgba(241, 235, 221, 0.45)",
                  transition: "all 0.2s ease",
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card Meta Area */}
      <div
        style={{
          padding: "0.9rem 0.9rem 0.95rem",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          gap: "0.55rem",
        }}
      >
        <Link
          href={`/product/${p.id}`}
          style={{
            textDecoration: "none",
            color: "#171719",
            fontFamily: "var(--font-sans)",
            fontSize: "0.92rem",
            fontWeight: 600,
            lineHeight: 1.25,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {p.name}
        </Link>

        {/* Price + Colour Swatches row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.5rem",
            marginTop: "auto",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "0.45rem" }}>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.88rem",
                fontWeight: 700,
                color: p.was ? "#dc2626" : "#171719",
              }}
            >
              {activePriceStr}
            </span>
            {p.was && (
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.78rem",
                  color: "#85817b",
                  textDecoration: "line-through",
                }}
              >
                {p.was}
              </span>
            )}
          </div>

          {colors.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: "4px", flexWrap: "wrap", justifyContent: "flex-end" }}>
              {colors.slice(0, 6).map((color) => {
                const isSelected = selectedColor === color;
                const hex = COLOR_MAP[color.toLowerCase()] || "#85817b";
                return (
                  <button
                    key={color}
                    type="button"
                    title={color}
                    aria-label={`Select color ${color}`}
                    onClick={() => handleSelectColor(color)}
                    style={{
                      width: "11px",
                      height: "11px",
                      background: hex,
                      border: isSelected ? "1.5px solid #171719" : "1px solid rgba(23,23,25,0.28)",
                      outline: isSelected ? "1px solid #171719" : "none",
                      outlineOffset: "1px",
                      padding: 0,
                      cursor: "pointer",
                    }}
                  />
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          style={{
            width: "100%",
            marginTop: "0.25rem",
            background: added ? "#2b2b2f" : "#171719",
            color: "#f1ebdd",
            border: "none",
            padding: "0.62rem 0.75rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "background 0.15s ease",
          }}
        >
          {added ? "ADDED ✓" : "QUICK ADD +"}
        </button>
      </div>
    </article>
  );
}
