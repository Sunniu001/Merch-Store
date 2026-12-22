"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function ProductGallery({ images = [], selectedIdx = 0, onSelectIdx, productName = "" }) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const dragStartX = useRef(null);

  const activeImage = images[selectedIdx] || images[0] || null;

  const handlePointerDown = (e) => {
    if (images.length <= 1) return;
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null || images.length <= 1) return;
    const deltaX = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(deltaX) > 30) {
      onSelectIdx(
        deltaX < 0
          ? (selectedIdx + 1) % images.length
          : (selectedIdx - 1 + images.length) % images.length
      );
    }
  };

  return (
    <>
      <style>{`
        .hack-pdp-gallery {
          display: flex;
          flex-direction: row;
          gap: 10px;
          align-items: flex-start;
          width: 100%;
        }
        .hack-pdp-thumbs {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 62px;
          flex-shrink: 0;
        }
        .hack-pdp-thumb-btn {
          width: 62px;
          flex-shrink: 0;
        }
        .hack-pdp-main {
          flex: 1;
          min-width: 0;
          position: relative;
          background: #eae6dc;
          border: 1px solid #c9c1b0;
          height: clamp(380px, 68vh, 660px);
          max-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 0;
          touch-action: pan-y;
          user-select: none;
        }
        .hack-pdp-mobile-dots {
          display: none;
        }
        @media (max-width: 820px) {
          .hack-pdp-gallery {
            flex-direction: column-reverse;
            gap: 10px;
          }
          .hack-pdp-thumbs {
            flex-direction: row;
            width: 100%;
            overflow-x: auto;
          }
          .hack-pdp-thumb-btn {
            width: 62px;
          }
          .hack-pdp-main {
            width: 100%;
            height: min(62vh, 460px);
          }
          .hack-pdp-mobile-dots {
            display: flex;
            position: absolute;
            bottom: 12px;
            left: 50%;
            transform: translateX(-50%);
            gap: 6px;
            z-index: 6;
            background: rgba(23, 23, 25, 0.65);
            padding: 5px 9px;
          }
        }
      `}</style>

      <div className="hack-pdp-gallery">
        {/* Compact Vertical Thumbnails (Desktop) / Horizontal Row (Mobile) */}
        {images.length > 1 && (
          <div className="hack-pdp-thumbs" role="tablist" aria-label="Product images">
            {images.map((src, idx) => {
              const isActive = idx === selectedIdx;
              return (
                <button
                  key={src + idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View image ${idx + 1}`}
                  onClick={() => onSelectIdx(idx)}
                  className="hack-pdp-thumb-btn"
                  style={{
                    background: "#eae6dc",
                    border: isActive ? "2px solid #171719" : "1px solid #c9c1b0",
                    padding: 0,
                    cursor: "pointer",
                    overflow: "hidden",
                    opacity: isActive ? 1 : 0.72,
                    transition: "border-color 0.15s ease, opacity 0.15s ease",
                    aspectRatio: "4 / 5",
                  }}
                >
                  <img
                    src={src}
                    alt={`${productName} view ${idx + 1}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Primary Stage (object-fit: contain, max-height ~68vh, zero unnecessary padding) */}
        <div
          className="hack-pdp-main"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { dragStartX.current = null; }}
          style={{ cursor: images.length > 1 ? "grab" : "zoom-in" }}
        >
          {activeImage ? (
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={activeImage}
                alt={productName}
                draggable={false}
                initial={{ opacity: 0, filter: "blur(8px)", scale: 1.02 }}
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={{ opacity: 0, filter: "blur(8px)", scale: 0.99 }}
                transition={{ duration: 0.24, ease: "easeInOut" }}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </AnimatePresence>
          ) : (
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", color: "#85817b", letterSpacing: "1.2px" }}>
              NO IMAGE AVAILABLE
            </span>
          )}

          {/* Zoom Trigger */}
          {activeImage && (
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Zoom product image"
              style={{
                position: "absolute",
                bottom: "12px",
                right: "12px",
                zIndex: 6,
                background: "#ffffff",
                color: "#171719",
                border: "1px solid #c9c1b0",
                fontFamily: "var(--font-sans)",
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "1.2px",
                padding: "5px 10px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
              ZOOM
            </button>
          )}

          {/* Mobile Dots */}
          {images.length > 1 && (
            <div className="hack-pdp-mobile-dots">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View image ${idx + 1}`}
                  onClick={() => onSelectIdx(idx)}
                  style={{
                    width: selectedIdx === idx ? "16px" : "6px",
                    height: "6px",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    background: selectedIdx === idx ? "#f1ebdd" : "rgba(241,235,221,0.45)",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {zoomOpen && activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product image"
          onClick={() => setZoomOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 500,
            background: "rgba(23, 23, 25, 0.94)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            cursor: "zoom-out",
          }}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom"
            style={{
              position: "absolute",
              top: "20px",
              right: "24px",
              background: "#f1ebdd",
              color: "#171719",
              border: "none",
              padding: "8px 14px",
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "1.2px",
              cursor: "pointer",
            }}
          >
            CLOSE ×
          </button>
          <img
            src={activeImage}
            alt={productName}
            style={{
              maxWidth: "92vw",
              maxHeight: "90vh",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>
      )}
    </>
  );
}
