"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductGallery from "../../components/pdp/ProductGallery";
import PurchaseOptions from "../../components/pdp/PurchaseOptions";
import ProductAccordions from "../../components/pdp/ProductAccordions";
import HouseAffiliationBanner from "../../components/pdp/HouseAffiliationBanner";
import RelatedProducts from "../../components/pdp/RelatedProducts";
import { useCart, HOUSE_CONFIG, MEMBERSHIP_PRICING } from "../../context/CartContext";

const COLOR_MAP = {
  black: "#171719",
  white: "#f5f4f0",
  blue: "#1858d4",
  red: "#d83b36",
  green: "#319d46",
  purple: "#9638c8",
  yellow: "#eac52b",
  orange: "#ea580c",
  pink: "#ec4899",
  grey: "#6b7280",
  gray: "#6b7280",
};

const formatSizeLabel = (size) => {
  const s = (size || "").toLowerCase();
  if (s.includes("double extra large") || s === "xxl") return "XXL";
  if (s.includes("extra large") || s === "xl") return "XL";
  if (s === "large" || s === "l") return "L";
  if (s === "medium" || s === "m") return "M";
  if (s === "small" || s === "s") return "S";
  return size;
};

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [purchaseModel, setPurchaseModel] = useState("onetime");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const { addToCart, addHouseSubscription, isHouseSubscribed, toggleWishlist, wishlist } = useCart();

  // PROTECTED: Legacy House Membership localStorage sync
  const [userHouse, setUserHouse] = useState(null);

  useEffect(() => {
    setUserHouse(localStorage.getItem("userHouse"));
    const handleHouseChange = () => {
      setUserHouse(localStorage.getItem("userHouse"));
    };
    window.addEventListener("userHouseChanged", handleHouseChange);
    return () => window.removeEventListener("userHouseChanged", handleHouseChange);
  }, []);

  useEffect(() => {
    async function getProduct() {
      try {
        const res = await fetch(`/api/product/${id}`);
        const data = await res.json();
        setProduct(data);
        if (data?.colors?.length) setSelectedColor(data.colors[0]);
        if (data?.sizes?.length) {
          // Prefer Medium if available, otherwise first size
          const med = data.sizes.find((s) => s.toLowerCase() === "medium" || s.toLowerCase() === "m");
          setSelectedSize(med || data.sizes[0]);
        }
      } catch (err) {
        console.error("Error fetching WooCommerce product:", err);
      } finally {
        setLoading(false);
      }
    }
    getProduct();
  }, [id]);

  // Match selected WooCommerce variation
  const matchedVariation = useMemo(() => {
    if (!product?.variations?.length) return null;
    return (
      product.variations.find(
        (v) =>
          (!v.color || !selectedColor || v.color.toLowerCase() === selectedColor.toLowerCase()) &&
          (!v.size || !selectedSize || v.size.toLowerCase() === selectedSize.toLowerCase())
      ) ||
      product.variations.find(
        (v) => v.color && selectedColor && v.color.toLowerCase() === selectedColor.toLowerCase()
      ) ||
      null
    );
  }, [product, selectedColor, selectedSize]);

  // Check if a given size option is in stock across variations
  const isSizeAvailable = (size) => {
    if (!product?.variations?.length) return true;
    const sizeVars = product.variations.filter(
      (v) => v.size && v.size.toLowerCase() === size.toLowerCase()
    );
    if (sizeVars.length === 0) return true; // Size is "Any" in WooCommerce
    return sizeVars.some((v) => v.inStock !== false);
  };

  if (loading) {
    return (
      <div style={{ background: "#f1ebdd", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar />
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-sans)",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "1.4px",
            color: "#85817b",
          }}
        >
          LOADING PRODUCT...
        </div>
      </div>
    );
  }

  if (!product || product.error) {
    return (
      <div style={{ background: "#171719", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar />
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: "16px",
            color: "#f1ebdd",
            padding: "64px 24px",
            textAlign: "center",
          }}
        >
          <h1 className="hack-section-title">PRODUCT NOT FOUND</h1>
          <p style={{ color: "#85817b" }}>Unable to locate this item in WooCommerce.</p>
          <Link href="/" className="hack-btn-ivory">
            BACK TO STORE
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const productHouse = (product.house || "DATURA").toUpperCase();
  const houseCfg = HOUSE_CONFIG[productHouse] || HOUSE_CONFIG.DATURA;
  const isHouseHolder = isHouseSubscribed(productHouse) || userHouse === productHouse;
  const isWishlisted = wishlist.some((item) => String(item.id) === String(product.id));

  // Price calculations driven from actual WooCommerce data & single MEMBERSHIP_PRICING source
  const rawPriceStr = matchedVariation?.price || product.price || "₹0";
  const currencySymbol = rawPriceStr.includes("₹") ? "₹" : rawPriceStr.includes("$") ? "$" : "₹";
  const regularPriceNumeric = parseFloat(rawPriceStr.replace(/[^\d.]/g, "")) || 0;
  const strikePrice = matchedVariation?.regularPrice || product.was || null;
  const memberProductPriceNumeric = Math.round(
    regularPriceNumeric * (1 - MEMBERSHIP_PRICING.memberDiscountRate)
  );
  const activeAnnual = MEMBERSHIP_PRICING.isEarlyBirdActive
    ? MEMBERSHIP_PRICING.earlyBirdAnnual
    : MEMBERSHIP_PRICING.regularAnnual;

  const isInStock = matchedVariation ? matchedVariation.inStock !== false : product.inStock !== false;
  const activeUnitPrice = purchaseModel === "subscribe" ? memberProductPriceNumeric : regularPriceNumeric;
  const displayButtonTotal = activeUnitPrice * quantity;
  const fmt = (val) => `${currencySymbol}${Number(val || 0).toLocaleString()}`;

  // 3-image gallery: primary image swaps with colour; remaining images stay constant
  const primaryImage = matchedVariation?.image || product.images?.[0] || product.image;
  const galleryImages = [primaryImage, ...(product.images || []).slice(1)].filter(Boolean);

  const handleAddToCart = () => {
    if (!isInStock) return;
    const isSubModel = purchaseModel === "subscribe";
    addToCart({
      ...product,
      productId: product.id,
      variationId: matchedVariation?.id || null,
      selectedColor,
      selectedSize,
      sku: matchedVariation?.sku || product.sku || null,
      name: isSubModel ? `${product.name} (${productHouse} Member)` : product.name,
      price: fmt(activeUnitPrice),
      image: primaryImage,
      isSubscription: isSubModel,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <main style={{ background: "#f1ebdd", minHeight: "100vh", color: "#171719" }}>
      <Navbar />

      <style>{`
        .hack-pdp-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: clamp(24px, 3.5vw, 48px);
          align-items: start;
        }
        .hack-pdp-gallery-col {
          position: sticky;
          top: 96px;
          align-self: start;
        }
        @media (max-width: 960px) {
          .hack-pdp-layout {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .hack-pdp-gallery-col {
            position: static;
          }
        }
      `}</style>

      {/* Breadcrumbs */}
      <div
        style={{
          borderBottom: "1px solid #c9c1b0",
          background: "#e6dfce",
          padding: "10px 0",
        }}
      >
        <div
          className="hack-container"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "1.3px",
            color: "#85817b",
            textTransform: "uppercase",
          }}
        >
          <Link href="/" style={{ color: "#85817b", textDecoration: "none" }}>
            SHOP
          </Link>{" "}
          / <span style={{ color: "#85817b" }}>{product.type || "APPAREL"}</span> /{" "}
          <span style={{ color: "#171719" }}>{product.name}</span>
        </div>
      </div>

      {/* Main Two-Column PDP */}
      <div className="hack-container" style={{ paddingTop: "28px", paddingBottom: "56px" }}>
        <div className="hack-pdp-layout">
          {/* Left: Product Gallery (50%, sticky until bottom of details / Returns & Exchanges) */}
          <div className="hack-pdp-gallery-col">
            <ProductGallery
              images={galleryImages}
              selectedIdx={selectedImg}
              onSelectIdx={setSelectedImg}
              productName={product.name}
            />
          </div>

          {/* Right: Product Info Panel (40–45%) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {/* House Badge + Stock Status */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <span
                style={{
                  background: houseCfg.color,
                  color: houseCfg.badgeText,
                  fontFamily: "var(--font-sans)",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "1.2px",
                  padding: "4px 9px",
                  textTransform: "uppercase",
                }}
              >
                HOUSE {productHouse}
              </span>

              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "1.2px",
                  color: isInStock ? "#319d46" : "#d83b36",
                  textTransform: "uppercase",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span style={{ width: "6px", height: "6px", background: isInStock ? "#319d46" : "#d83b36", display: "inline-block" }} />
                {isInStock ? "IN STOCK" : "OUT OF STOCK"}
              </span>
            </div>

            {/* Product Title & Price */}
            <div>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(24px, 2.5vw, 34px)",
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: "-0.5px",
                  textTransform: "uppercase",
                  color: "#171719",
                  marginBottom: "10px",
                }}
              >
                {product.name}
              </h1>

              <div style={{ display: "flex", alignItems: "baseline", gap: "10px", flexWrap: "wrap", marginBottom: "6px" }}>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "22px", fontWeight: 700, color: "#171719" }}>
                  {fmt(regularPriceNumeric)}
                </span>
                {strikePrice && (
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: "15px", color: "#85817b", textDecoration: "line-through" }}>
                    {strikePrice}
                  </span>
                )}
                {product.taxStatus === "taxable" && (
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "#85817b" }}>
                    Regular price · Tax included
                  </span>
                )}
              </div>

              {/* Member pricing teaser line */}
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "12px",
                  color: productHouse === "PEYOTE" ? "#7a6100" : houseCfg.color,
                  fontWeight: 600,
                }}
              >
                {houseCfg.name.charAt(0) + houseCfg.name.slice(1).toLowerCase()} House member product price:{" "}
                <strong>{fmt(memberProductPriceNumeric)}</strong> (with {fmt(activeAnnual)}/year annual membership)
              </p>
            </div>

            {/* Short Description */}
            {product.short_description && (
              <div
                style={{ fontFamily: "var(--font-sans)", fontSize: "14px", lineHeight: "20px", color: "#4e4a44" }}
                dangerouslySetInnerHTML={{ __html: product.short_description }}
              />
            )}

            {/* Colour Selector */}
            {product.colors?.length > 0 && (
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "1.2px",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                  }}
                >
                  <span style={{ color: "#85817b" }}>COLOUR</span>
                  <span style={{ color: "#171719" }}>{selectedColor}</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {product.colors.map((color) => {
                    const isSelected = selectedColor === color;
                    const hex = COLOR_MAP[color.toLowerCase()] || "#85817b";
                    return (
                      <button
                        key={color}
                        type="button"
                        title={color}
                        aria-label={`Select colour ${color}`}
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedColor(color);
                          setSelectedImg(0);
                        }}
                        style={{
                          width: "28px",
                          height: "28px",
                          background: hex,
                          border: isSelected ? "2px solid #171719" : "1px solid #c9c1b0",
                          outline: isSelected ? "1.5px solid #171719" : "none",
                          outlineOffset: "2px",
                          cursor: "pointer",
                          padding: 0,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes?.length > 0 && (
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "1.2px",
                      textTransform: "uppercase",
                      color: "#85817b",
                    }}
                  >
                    SIZE: <strong style={{ color: "#171719" }}>{formatSizeLabel(selectedSize)}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    style={{
                      background: "transparent",
                      border: "none",
                      borderBottom: "1px solid #171719",
                      color: "#171719",
                      fontFamily: "var(--font-sans)",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.8px",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      paddingBottom: "1px",
                    }}
                  >
                    SIZE GUIDE
                  </button>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    const available = isSizeAvailable(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!available}
                        onClick={() => setSelectedSize(size)}
                        style={{
                          minWidth: "48px",
                          padding: "10px 14px",
                          fontFamily: "var(--font-sans)",
                          fontSize: "12px",
                          fontWeight: 600,
                          letterSpacing: "0.6px",
                          cursor: available ? "pointer" : "not-allowed",
                          background: isSelected ? "#171719" : available ? "#ffffff" : "#e6dfce",
                          color: isSelected ? "#f1ebdd" : available ? "#171719" : "#85817b",
                          border: isSelected ? "1px solid #171719" : "1px solid #c9c1b0",
                          textDecoration: available ? "none" : "line-through",
                          opacity: available ? 1 : 0.6,
                        }}
                      >
                        {formatSizeLabel(size)}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* PURCHASE OPTIONS (Option A vs Option B — separated annual membership) */}
            <PurchaseOptions
              houseKey={productHouse}
              houseCfg={houseCfg}
              purchaseModel={purchaseModel}
              onSelectModel={setPurchaseModel}
              regularPriceNumeric={regularPriceNumeric}
              memberProductPriceNumeric={memberProductPriceNumeric}
              currencySymbol={currencySymbol}
              isHouseHolder={isHouseHolder}
              onJoinHouse={() => addHouseSubscription(productHouse)}
            />

            {/* Quantity + Add to Cart + Wishlist */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", gap: "10px" }}>
                {/* Quantity Selector */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    border: "1px solid #171719",
                    background: "#ffffff",
                    height: "48px",
                  }}
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    style={{
                      width: "38px",
                      height: "100%",
                      background: "transparent",
                      border: "none",
                      color: "#171719",
                      fontSize: "16px",
                      cursor: "pointer",
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      minWidth: "28px",
                      textAlign: "center",
                      fontFamily: "var(--font-sans)",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#171719",
                    }}
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    style={{
                      width: "38px",
                      height: "100%",
                      background: "transparent",
                      border: "none",
                      color: "#171719",
                      fontSize: "16px",
                      cursor: "pointer",
                    }}
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  type="button"
                  disabled={!isInStock}
                  onClick={handleAddToCart}
                  className="hack-btn-dark"
                  style={{
                    flex: 1,
                    height: "48px",
                    opacity: isInStock ? 1 : 0.5,
                    cursor: isInStock ? "pointer" : "not-allowed",
                  }}
                >
                  {!isInStock
                    ? "SOLD OUT"
                    : added
                      ? "ADDED TO CART ✓"
                      : `ADD TO CART — ${fmt(displayButtonTotal)}`}
                </button>
              </div>

              {/* Save to Wishlist */}
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                style={{
                  width: "100%",
                  height: "42px",
                  background: "transparent",
                  border: "1px solid #c9c1b0",
                  color: "#171719",
                  fontFamily: "var(--font-sans)",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "1.2px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                {isWishlisted ? "♥ SAVED TO WISHLIST" : "♡ SAVE TO WISHLIST"}
              </button>
            </div>

            {/* Accordions */}
            <ProductAccordions
              product={product}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
            />
          </div>
        </div>
      </div>

      {/* Full-width House Affiliation Editorial Band */}
      <HouseAffiliationBanner houseKey={productHouse} houseCfg={houseCfg} />

      {/* Related Products ("YOU MIGHT ALSO DIG.") */}
      <RelatedProducts currentProductId={product.id} houseKey={productHouse} />

      <Footer />

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Size Guide"
          onClick={() => setSizeGuideOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 500,
            background: "rgba(23,23,25,0.75)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#f1ebdd",
              color: "#171719",
              border: "1px solid #171719",
              maxWidth: "460px",
              width: "100%",
              padding: "28px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase" }}>
                SIZE GUIDE
              </h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                style={{ background: "transparent", border: "none", fontSize: "20px", color: "#171719", cursor: "pointer" }}
              >
                ×
              </button>
            </div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13px", lineHeight: "20px", color: "#4e4a44", marginBottom: "16px" }}>
              Available sizes for <strong>{product.name}</strong>:{" "}
              {product.sizes?.length ? product.sizes.join(", ") : "Standard fit"}.
              For exact garment measurements, contact{" "}
              <a href="mailto:contact@hippiealiens.com?subject=Size%20Guide" style={{ color: "#171719", textDecoration: "underline" }}>
                contact@hippiealiens.com
              </a>.
            </p>
            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="hack-btn-dark"
              style={{ width: "100%" }}
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
