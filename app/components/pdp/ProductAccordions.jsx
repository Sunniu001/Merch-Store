"use client";

import { useState } from "react";

export default function ProductAccordions({ product, onOpenSizeGuide }) {
  const [openKey, setOpenKey] = useState("description");

  const items = [
    {
      key: "description",
      title: "PRODUCT DESCRIPTION",
      content:
        product.description || product.short_description ? (
          <div
            style={{ fontFamily: "var(--font-sans)", fontSize: "13px", lineHeight: "20px", color: "#4e4a44" }}
            dangerouslySetInnerHTML={{ __html: product.description || product.short_description }}
          />
        ) : (
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "13px", lineHeight: "20px", color: "#4e4a44" }}>
            Official HACK — Hippie Alien Cosmic Klub merchandise from the House {product.house} capsule.
          </p>
        ),
    },
    {
      key: "specs",
      title: "FABRIC & SPECIFICATIONS",
      content: (
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px", fontFamily: "var(--font-sans)", fontSize: "13px", lineHeight: "20px", color: "#4e4a44" }}>
          {product.sku && <li><strong>SKU:</strong> {product.sku}</li>}
          {product.house && <li><strong>House:</strong> {product.house}</li>}
          {product.type && <li><strong>Category:</strong> {product.type}</li>}
          {product.colors?.length > 0 && <li><strong>Colours:</strong> {product.colors.join(", ")}</li>}
          {product.sizes?.length > 0 && <li><strong>Sizes:</strong> {product.sizes.join(", ")}</li>}
        </ul>
      ),
    },
    {
      key: "fit",
      title: "FIT & SIZE GUIDE",
      content: (
        <div style={{ fontFamily: "var(--font-sans)", fontSize: "13px", lineHeight: "20px", color: "#4e4a44" }}>
          <p style={{ marginBottom: "8px" }}>
            Choose your preferred fit using the size selector above.
          </p>
          {onOpenSizeGuide && (
            <button
              type="button"
              onClick={onOpenSizeGuide}
              style={{
                background: "transparent",
                border: "none",
                borderBottom: "1px solid #171719",
                color: "#171719",
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "1px",
                textTransform: "uppercase",
                cursor: "pointer",
                paddingBottom: "2px",
              }}
            >
              OPEN SIZE GUIDE
            </button>
          )}
        </div>
      ),
    },
    {
      key: "shipping",
      title: "SHIPPING INFORMATION",
      content: (
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "13px", lineHeight: "20px", color: "#4e4a44" }}>
          Orders are processed and fulfilled via WooCommerce. For shipping inquiries, contact{" "}
          <a href="mailto:contact@hippiealiens.com?subject=Shipping" style={{ color: "#171719", textDecoration: "underline" }}>
            contact@hippiealiens.com
          </a>.
        </p>
      ),
    },
    {
      key: "returns",
      title: "RETURNS & EXCHANGES",
      content: (
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "13px", lineHeight: "20px", color: "#4e4a44" }}>
          For returns, exchanges, or order assistance, reach out to{" "}
          <a href="mailto:contact@hippiealiens.com?subject=Returns" style={{ color: "#171719", textDecoration: "underline" }}>
            contact@hippiealiens.com
          </a>.
        </p>
      ),
    },
  ];

  return (
    <div style={{ borderTop: "1px solid #c9c1b0" }}>
      {items.map((item) => {
        const isOpen = openKey === item.key;
        return (
          <div key={item.key} style={{ borderBottom: "1px solid #c9c1b0" }}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenKey(isOpen ? null : item.key)}
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                padding: "14px 0",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                cursor: "pointer",
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "1.4px",
                color: "#171719",
                textTransform: "uppercase",
              }}
            >
              <span>{item.title}</span>
              <span style={{ fontSize: "14px", color: "#85817b" }}>{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && <div style={{ paddingBottom: "16px" }}>{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
