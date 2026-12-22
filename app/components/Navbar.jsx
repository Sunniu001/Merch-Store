"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const AccountIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.5C7.3 2.5 4 6.1 4 10.6c0 4.9 4.5 10.9 8 10.9s8-6 8-10.9C20 6.1 16.7 2.5 12 2.5z" />
    <ellipse cx="8.9" cy="11.2" rx="1.9" ry="2.7" transform="rotate(-22 8.9 11.2)" fill="currentColor" stroke="none" />
    <ellipse cx="15.1" cy="11.2" rx="1.9" ry="2.7" transform="rotate(22 15.1 11.2)" fill="currentColor" stroke="none" />
    <path d="M10.4 16.4c.5.5 1.1.7 1.6.7s1.1-.2 1.6-.7" />
  </svg>
);

const BagIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const MenuIcon = ({ open }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    {open ? (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ) : (
      <>
        <line x1="3" y1="7" x2="21" y2="7" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="17" x2="21" y2="17" />
      </>
    )}
  </svg>
);

const NAV_LINKS = [
  { href: "/shop", label: "SHOP" },
  { href: "/#new-arrivals", label: "NEW ARRIVALS" },
  { href: "/#featured-collection", label: "COLLECTIONS" },
  { href: "/#five-houses", label: "FIVE HOUSES", hasDropdown: true },
];

const HOUSE_LINKS = [
  { href: "/houses/datura", label: "DATURA", color: "#1858d4", role: "Philosophers" },
  { href: "/houses/iboga", label: "IBOGA", color: "#9638c8", role: "Dreamers" },
  { href: "/houses/peyote", label: "PEYOTE", color: "#eac52b", role: "Optimists" },
  { href: "/houses/ayahuasca", label: "AYAHUASCA", color: "#319d46", role: "Stewards" },
  { href: "/houses/kava", label: "KAVA", color: "#d83b36", role: "Adventurers" },
];

export default function Navbar() {
  const { cart, setIsCartOpen } = useCart();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [housesOpen, setHousesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState([]);

  const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  useEffect(() => {
    if (!searchOpen || products.length > 0) return;
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d)) setProducts(d);
      })
      .catch(() => {});
  }, [searchOpen, products.length]);

  const searchResults = searchQuery.trim()
    ? products
        .filter((p) => {
          const q = searchQuery.toLowerCase();
          return (
            (p.name || "").toLowerCase().includes(q) ||
            (p.house || "").toLowerCase().includes(q) ||
            (p.categories || []).some((c) => c.toLowerCase().includes(q))
          );
        })
        .slice(0, 6)
    : [];

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        background: "#171719",
        borderBottom: "1px solid rgba(241, 235, 221, 0.12)",
        width: "100%",
      }}
    >
      <style>{`
        .hack-nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .hack-nav-mobile-btn {
          display: none;
        }
        @media (max-width: 860px) {
          .hack-nav-links {
            display: none;
          }
          .hack-nav-mobile-btn {
            display: flex;
          }
        }
      `}</style>

      <div
        className="hack-container"
        style={{
          height: "76px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        {/* Left: Mobile Menu + Supplied HACK Logo (Dark bg variant) */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <button
            type="button"
            className="hack-nav-mobile-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            style={{
              background: "transparent",
              border: "none",
              color: "#f1ebdd",
              cursor: "pointer",
              padding: "4px",
              alignItems: "center",
            }}
          >
            <MenuIcon open={menuOpen} />
          </button>

          <Link
            href="/"
            aria-label="HACK — Hippie Alien Cosmic Klub"
            style={{ display: "inline-flex", alignItems: "center", flexShrink: 0 }}
          >
            <img
              src="/HACK Logo and Favicon/HACK Logo (L) Dark.png"
              alt="HACK — Hippie Alien Cosmic Klub"
              style={{
                height: "48px",
                width: "auto",
                display: "block",
                objectFit: "contain",
              }}
            />
          </Link>
        </div>

        {/* Center: Primary Navigation */}
        <nav className="hack-nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.label}
                style={{ position: "relative" }}
                onMouseEnter={() => setHousesOpen(true)}
                onMouseLeave={() => setHousesOpen(false)}
              >
                <Link
                  href={item.href}
                  style={{
                    color: "#f1ebdd",
                    textDecoration: "none",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    opacity: 0.9,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  {item.label} ▾
                </Link>
                {housesOpen && (
                  <div
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      paddingTop: "12px",
                      zIndex: 250,
                    }}
                  >
                    <div
                      style={{
                        background: "#171719",
                        border: "1px solid rgba(241, 235, 221, 0.18)",
                        minWidth: "210px",
                        padding: "6px 0",
                      }}
                    >
                      {HOUSE_LINKS.map((h) => (
                        <Link
                          key={h.label}
                          href={h.href}
                          onClick={() => setHousesOpen(false)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "12px",
                            padding: "9px 14px",
                            textDecoration: "none",
                            color: "#f1ebdd",
                            borderLeft: `3px solid ${h.color}`,
                            fontFamily: "var(--font-sans)",
                            fontSize: "11px",
                            fontWeight: 600,
                            letterSpacing: "1px",
                          }}
                        >
                          <span>{h.label}</span>
                          <span style={{ fontSize: "10px", color: "#85817b", fontWeight: 400 }}>{h.role}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                style={{
                  color: "#f1ebdd",
                  textDecoration: "none",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  opacity: 0.9,
                  transition: "opacity 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.9")}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Right: Search, Account, Bag */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button
            type="button"
            onClick={() => setSearchOpen((o) => !o)}
            aria-label="Search products"
            style={{
              background: "transparent",
              border: "none",
              color: "#f1ebdd",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              padding: "4px",
            }}
          >
            <SearchIcon />
          </button>

          <Link
            href="/account"
            aria-label="Account"
            style={{
              color: "#f1ebdd",
              display: "inline-flex",
              alignItems: "center",
              padding: "4px",
            }}
          >
            <AccountIcon />
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            style={{
              background: "transparent",
              border: "1px solid rgba(241, 235, 221, 0.35)",
              color: "#f1ebdd",
              padding: "0.42rem 0.85rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            <BagIcon />
            BAG ({cartCount})
          </button>
        </div>
      </div>

      {/* Inline Search Drawer */}
      {searchOpen && (
        <div
          style={{
            background: "#101012",
            borderTop: "1px solid rgba(241, 235, 221, 0.12)",
            padding: "1rem 0",
          }}
        >
          <div className="hack-container">
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <input
                type="text"
                autoFocus
                placeholder="Search products, houses (Datura, Iboga, Peyote, Ayahuasca, Kava)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid rgba(241, 235, 221, 0.35)",
                  color: "#f1ebdd",
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.95rem",
                  padding: "0.5rem 0",
                  outline: "none",
                }}
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#85817b",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  cursor: "pointer",
                }}
              >
                CLOSE
              </button>
            </div>

            {searchQuery.trim() && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                  gap: "0.75rem",
                  marginTop: "1rem",
                }}
              >
                {searchResults.length > 0 ? (
                  searchResults.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                        router.push(`/product/${p.id}`);
                      }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        background: "#171719",
                        border: "1px solid rgba(241, 235, 221, 0.12)",
                        padding: "0.5rem",
                        color: "#f1ebdd",
                        textAlign: "left",
                        cursor: "pointer",
                      }}
                    >
                      {p.image && (
                        <img
                          src={p.image}
                          alt={p.name}
                          style={{ width: "44px", height: "54px", objectFit: "cover", flexShrink: 0 }}
                        />
                      )}
                      <div>
                        <div style={{ fontSize: "0.8rem", fontWeight: 600 }}>{p.name}</div>
                        <div style={{ fontSize: "0.72rem", color: "#85817b" }}>{p.price}</div>
                      </div>
                    </button>
                  ))
                ) : (
                  <p style={{ color: "#85817b", fontSize: "0.85rem", fontFamily: "var(--font-mono)" }}>
                    No products matched &ldquo;{searchQuery}&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          style={{
            background: "#101012",
            borderTop: "1px solid rgba(241, 235, 221, 0.12)",
            padding: "1rem 1.25rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.9rem",
          }}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "#f1ebdd",
                textDecoration: "none",
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/orders"
            onClick={() => setMenuOpen(false)}
            style={{
              color: "#85817b",
              textDecoration: "none",
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
              letterSpacing: "0.1em",
            }}
          >
            ORDERS
          </Link>
        </div>
      )}
    </header>
  );
}
