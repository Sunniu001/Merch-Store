"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const linkStyle = {
    color: "#85817b",
    textDecoration: "none",
    fontFamily: "var(--font-sans)",
    fontSize: "0.82rem",
    transition: "color 0.15s ease",
  };

  const headingStyle = {
    fontFamily: "var(--font-mono)",
    fontSize: "0.65rem",
    fontWeight: 700,
    letterSpacing: "0.12em",
    color: "#f1ebdd",
    marginBottom: "0.9rem",
    textTransform: "uppercase",
  };

  return (
    <footer
      id="contact"
      style={{
        background: "#171719",
        color: "#f1ebdd",
        padding: "clamp(2.5rem, 5vw, 4rem) 0 2rem",
      }}
    >
      <style>{`
        .hack-footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr 1.2fr;
          gap: 2rem;
          padding-bottom: 2.5rem;
          border-bottom: 1px solid rgba(241, 235, 221, 0.12);
        }
        @media (max-width: 1024px) {
          .hack-footer-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 600px) {
          .hack-footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 420px) {
          .hack-footer-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="hack-container">
        <div className="hack-footer-grid">
          {/* Brand Column */}
          <div>
            <img
              src="/HACK Logo and Favicon/HACK Logo (V) Dark.png"
              alt="HACK — Hippie Alien Cosmic Klub"
              style={{ width: "148px", height: "auto", display: "block", marginBottom: "1rem", objectFit: "contain" }}
            />
            <p style={{ color: "#85817b", fontSize: "0.82rem", lineHeight: 1.6, maxWidth: "240px" }}>
              Official Hippie Aliens Merchandise Collective. Apparel, accessories, collectibles, and original House artwork.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 style={headingStyle}>SHOP</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li><Link href="/#new-arrivals" style={linkStyle}>Shop All</Link></li>
              <li><Link href="/#new-arrivals" style={linkStyle}>New Arrivals</Link></li>
              <li><Link href="/#bestsellers" style={linkStyle}>Bestsellers</Link></li>
              <li><Link href="/#featured-collection" style={linkStyle}>Collections</Link></li>
              <li><Link href="/orders" style={linkStyle}>Track Orders</Link></li>
            </ul>
          </div>

          {/* Five Houses */}
          <div>
            <h4 style={headingStyle}>FIVE HOUSES</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li><Link href="/houses/datura" style={linkStyle}>Datura</Link></li>
              <li><Link href="/houses/iboga" style={linkStyle}>Iboga</Link></li>
              <li><Link href="/houses/peyote" style={linkStyle}>Peyote</Link></li>
              <li><Link href="/houses/ayahuasca" style={linkStyle}>Ayahuasca</Link></li>
              <li><Link href="/houses/kava" style={linkStyle}>Kava</Link></li>
            </ul>
          </div>

          {/* Support & Policies */}
          <div>
            <h4 style={headingStyle}>INFO</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li><Link href="/#brand-story" style={linkStyle}>About</Link></li>
              <li><a href="mailto:contact@hippiealiens.com" style={linkStyle}>Contact</a></li>
              <li><a href="mailto:contact@hippiealiens.com?subject=Shipping" style={linkStyle}>Shipping Info</a></li>
              <li><a href="mailto:contact@hippiealiens.com?subject=Returns" style={linkStyle}>Returns & Refunds</a></li>
              <li><a href="mailto:contact@hippiealiens.com?subject=Privacy" style={linkStyle}>Privacy Policy</a></li>
              <li><a href="mailto:contact@hippiealiens.com?subject=Terms" style={linkStyle}>Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={headingStyle}>DISPATCH</h4>
            <p style={{ color: "#85817b", fontSize: "0.78rem", lineHeight: 1.5, marginBottom: "0.75rem" }}>
              Receive transmissions on new drops and limited capsules.
            </p>
            {subscribed ? (
              <p style={{ color: "#f1ebdd", fontFamily: "var(--font-mono)", fontSize: "0.7rem" }}>
                ✓ Transmission received. You&apos;re on the list.
              </p>
            ) : (
              <form onSubmit={handleNewsletter} style={{ display: "flex", gap: "0" }}>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    background: "transparent",
                    border: "1px solid rgba(241, 235, 221, 0.25)",
                    borderRight: "none",
                    padding: "0.55rem 0.7rem",
                    color: "#f1ebdd",
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.78rem",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: "#f1ebdd",
                    color: "#171719",
                    border: "1px solid #f1ebdd",
                    padding: "0.55rem 0.9rem",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    cursor: "pointer",
                  }}
                >
                  JOIN
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar (preserved existing contact details) */}
        <div
          style={{
            paddingTop: "1.5rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "#85817b",
            letterSpacing: "0.04em",
          }}
        >
          <span>© 2026 HACK — Hippie Alien Cosmic Klub · Zura Tech Pvt. Ltd, Ranchi, JH</span>
          <span>contact@hippiealiens.com</span>
        </div>
      </div>
    </footer>
  );
}
