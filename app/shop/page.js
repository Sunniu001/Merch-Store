"use client";

import { useState, useEffect, useMemo, useRef, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import ShopFilterBar from "../components/shop/ShopFilterBar";
import ExploreByHouse from "../components/shop/ExploreByHouse";
import { HOUSE_CONFIG } from "../context/CartContext";

const PER_PAGE = 12;

const CATEGORY_TABS = [
  { key: "ALL", label: "ALL PRODUCTS" },
  { key: "T-SHIRTS", label: "T-SHIRTS", match: ["t-shirt", "t-shirts", "topwear"] },
  { key: "HOODIES", label: "HOODIES", match: ["hoodie", "hoodies", "sweatshirt"] },
  { key: "ACCESSORIES", label: "ACCESSORIES", match: ["accessories", "accessory", "cap", "caps", "bag", "tote", "socks", "scarf"] },
  { key: "COLLECTIBLES", label: "COLLECTIBLES", match: ["collectible", "collectibles", "vinyl", "figure"] },
  { key: "ART-PRINTS", label: "ART & PRINTS", match: ["art", "print", "prints", "poster", "silkscreen"] },
];

function matchPriceRange(price, range) {
  if (range === "ALL") return true;
  if (range === "under-500") return price < 500;
  if (range === "500-1000") return price >= 500 && price <= 1000;
  if (range === "1000-2000") return price > 1000 && price <= 2000;
  if (range === "2000-plus") return price > 2000;
  return true;
}

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const filters = useMemo(
    () => ({
      category: searchParams.get("category") || "ALL",
      house: (searchParams.get("house") || "ALL").toUpperCase(),
      price: searchParams.get("price") || "ALL",
      size: searchParams.get("size") || "ALL",
      color: searchParams.get("color") || "ALL",
      availability: searchParams.get("availability") || "ALL",
      sort: searchParams.get("sort") || "featured",
    }),
    [searchParams]
  );

  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const requestIdRef = useRef(0);
  const loadingMoreRef = useRef(false);
  const sentinelRef = useRef(null);

  const updateQueryParam = useCallback(
    (updates) => {
      const next = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([k, v]) => {
        if (!v || v === "ALL" || (k === "sort" && v === "featured")) {
          next.delete(k);
        } else {
          next.set(k, v);
        }
      });
      const qs = next.toString();
      router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
    },
    [router, searchParams]
  );

  const handleFilterChange = (key, value) => {
    updateQueryParam({ [key]: value });
  };

  const handleResetFilters = () => {
    router.replace("/shop", { scroll: false });
  };

  const fetchPage = useCallback(
    async (pageNum, append, sortValue) => {
      const reqId = ++requestIdRef.current;
      if (append) {
        if (loadingMoreRef.current) return;
        loadingMoreRef.current = true;
        setLoadingMore(true);
      } else {
        setInitialLoading(true);
        setError(null);
      }

      try {
        const res = await fetch(
          `/api/products?paginated=1&page=${pageNum}&per_page=${PER_PAGE}&sort=${encodeURIComponent(sortValue)}`,
          { cache: "no-store" }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        // Ignore stale responses if filters/sort changed mid-request
        if (reqId !== requestIdRef.current) return;

        const batch = Array.isArray(data.products) ? data.products : [];
        setProducts((prev) => {
          if (!append) return batch;
          const seen = new Set(prev.map((p) => p.id));
          return [...prev, ...batch.filter((p) => !seen.has(p.id))];
        });
        setPage(data.page || pageNum);
        setTotal(data.total ?? batch.length);
        setHasMore(Boolean(data.hasMore));
      } catch (err) {
        if (reqId !== requestIdRef.current) return;
        setError("Unable to load products right now. Please try again.");
      } finally {
        if (reqId === requestIdRef.current) {
          setInitialLoading(false);
          setLoadingMore(false);
          loadingMoreRef.current = false;
        }
      }
    },
    []
  );

  // Reset pagination & reload when sort changes
  useEffect(() => {
    setProducts([]);
    setPage(1);
    setHasMore(false);
    fetchPage(1, false, filters.sort);
  }, [filters.sort, fetchPage]);

  const handleLoadMore = useCallback(() => {
    if (!hasMore || loadingMoreRef.current || initialLoading) return;
    fetchPage(page + 1, true, filters.sort);
  }, [hasMore, initialLoading, page, filters.sort, fetchPage]);

  // Automatic infinite scroll via IntersectionObserver
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore || initialLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          handleLoadMore();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, initialLoading, handleLoadMore]);

  // Dynamic size & colour options from WooCommerce products
  const availableSizes = useMemo(() => {
    const set = new Set();
    products.forEach((p) => (p.sizes || []).forEach((s) => set.add(s)));
    return Array.from(set);
  }, [products]);

  const availableColors = useMemo(() => {
    const set = new Set();
    products.forEach((p) => (p.colors || []).forEach((c) => set.add(c)));
    return Array.from(set);
  }, [products]);

  // Client-side filter application over fetched WooCommerce batches
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (filters.category !== "ALL") {
        const tab = CATEGORY_TABS.find((t) => t.key === filters.category);
        if (tab?.match) {
          const cats = (p.categories || []).map((c) => c.toLowerCase());
          if (!cats.some((c) => tab.match.some((kw) => c.includes(kw)))) return false;
        }
      }
      if (filters.house !== "ALL" && HOUSE_CONFIG[filters.house]) {
        const matchesHouse =
          (p.house || "").toUpperCase() === filters.house ||
          (p.categories || []).some((c) => c.toUpperCase() === filters.house);
        if (!matchesHouse) return false;
      }
      if (!matchPriceRange(Number(p.numericPrice || 0), filters.price)) return false;
      if (filters.size !== "ALL") {
        if (!(p.sizes || []).some((s) => s.toLowerCase() === filters.size.toLowerCase())) return false;
      }
      if (filters.color !== "ALL") {
        if (!(p.colors || []).some((c) => c.toLowerCase() === filters.color.toLowerCase())) return false;
      }
      if (filters.availability === "instock" && p.inStock === false) return false;
      if (filters.availability === "outofstock" && p.inStock !== false) return false;
      return true;
    });
  }, [products, filters]);

  const hasActiveFilter =
    filters.category !== "ALL" ||
    filters.house !== "ALL" ||
    filters.price !== "ALL" ||
    filters.size !== "ALL" ||
    filters.color !== "ALL" ||
    filters.availability !== "ALL";

  return (
    <div style={{ background: "#f1ebdd", minHeight: "100vh", color: "#171719" }}>
      <Navbar />

      <style>{`
        .hack-shop-cats {
          display: flex;
          gap: 6px;
          overflow-x: auto;
          padding-bottom: 2px;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .hack-shop-cats::-webkit-scrollbar {
          display: none;
        }
        .hack-shop-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        @media (max-width: 1024px) {
          .hack-shop-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
          }
        }
        @media (max-width: 680px) {
          .hack-shop-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
        }
      `}</style>

      {/* Compact Shop Intro Banner */}
      <section
        style={{
          background: "#171719",
          color: "#f1ebdd",
          padding: "clamp(28px, 4vw, 44px) 0",
          borderBottom: "1px solid rgba(241, 235, 221, 0.12)",
        }}
      >
        <div
          className="hack-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <div>
            <div className="hack-eyebrow" style={{ color: "#eac52b", marginBottom: "8px" }}>
              HACK CATALOGUE // ALL TRANSMISSIONS
            </div>
            <h1
              className="hack-display-md"
              style={{ color: "#f1ebdd", marginBottom: "8px" }}
            >
              THE WHOLE
              <br />
              COLLECTION.
            </h1>
            <p
              className="hack-editorial-sm"
              style={{
                fontStyle: "italic",
                color: "rgba(241, 235, 221, 0.82)",
                maxWidth: "460px",
              }}
            >
              Apparel, objects, artwork and other transmissions from the Hippie Alien Cosmic Klub.
            </p>
          </div>

          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "1.4px",
              color: "#85817b",
              textTransform: "uppercase",
            }}
          >
            {initialLoading
              ? "LOADING..."
              : `SHOWING ${filteredProducts.length} OF ${hasActiveFilter ? filteredProducts.length : total || products.length} ITEMS`}
          </div>
        </div>
      </section>

      {/* Category Navigation + Filter Toolbar */}
      <div
        style={{
          background: "#f1ebdd",
          borderBottom: "1px solid #c9c1b0",
        }}
      >
        <div className="hack-container" style={{ paddingTop: "14px", paddingBottom: "14px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <nav className="hack-shop-cats" aria-label="Product categories">
            {CATEGORY_TABS.map((tab) => {
              const active = filters.category === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleFilterChange("category", tab.key)}
                  style={{
                    flexShrink: 0,
                    background: active ? "#171719" : "#ffffff",
                    color: active ? "#f1ebdd" : "#171719",
                    border: active ? "1px solid #171719" : "1px solid #c9c1b0",
                    padding: "8px 14px",
                    fontFamily: "var(--font-sans)",
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "1.1px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <ShopFilterBar
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
            availableSizes={availableSizes}
            availableColors={availableColors}
          />
        </div>
      </div>

      {/* Product Grid */}
      <main className="hack-container" style={{ paddingTop: "32px", paddingBottom: "56px" }}>
        {error && (
          <div
            style={{
              padding: "24px",
              border: "1px solid #d83b36",
              background: "#ffffff",
              color: "#d83b36",
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
              marginBottom: "24px",
            }}
          >
            {error}
          </div>
        )}

        {initialLoading ? (
          <div
            style={{
              padding: "64px 0",
              textAlign: "center",
              fontFamily: "var(--font-sans)",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "1.4px",
              color: "#85817b",
            }}
          >
            LOADING COLLECTION...
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="hack-shop-grid">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <div
            style={{
              padding: "56px 24px",
              textAlign: "center",
              border: "1px solid #c9c1b0",
              background: "#ffffff",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                color: "#4e4a44",
                marginBottom: "16px",
              }}
            >
              No products matched your selected filters.
            </p>
            <button type="button" onClick={handleResetFilters} className="hack-btn-dark">
              RESET FILTERS
            </button>
          </div>
        )}

        {/* Infinite Scroll Sentinel + Manual LOAD MORE PRODUCTS Button */}
        {!initialLoading && (
          <div
            style={{
              marginTop: "40px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div ref={sentinelRef} style={{ height: "1px", width: "100%" }} aria-hidden="true" />

            {hasMore ? (
              <button
                type="button"
                disabled={loadingMore}
                onClick={handleLoadMore}
                className="hack-btn-dark"
                style={{
                  minWidth: "240px",
                  opacity: loadingMore ? 0.65 : 1,
                  cursor: loadingMore ? "wait" : "pointer",
                }}
              >
                {loadingMore ? "LOADING MORE..." : "LOAD MORE PRODUCTS"}
              </button>
            ) : filteredProducts.length > 0 ? (
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "1.4px",
                  color: "#85817b",
                  textTransform: "uppercase",
                }}
              >
                YOU&apos;VE EXPLORED THE ENTIRE COLLECTION.
              </p>
            ) : null}
          </div>
        )}
      </main>

      {/* Explore By House */}
      <ExploreByHouse onSelectHouse={(houseKey) => handleFilterChange("house", houseKey)} />

      <Footer />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div style={{ background: "#171719", minHeight: "100vh", color: "#f1ebdd", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-sans)", fontSize: "12px", letterSpacing: "1.4px" }}>
          LOADING SHOP...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
