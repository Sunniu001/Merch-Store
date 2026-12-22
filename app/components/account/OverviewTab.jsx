"use client";

import Link from "next/link";
import { HOUSE_CONFIG, MEMBERSHIP_PRICING } from "../../context/CartContext";
import { KARMA_CONFIG } from "../../lib/karma";

export default function OverviewTab({
  customerName = "TRAVELLER",
  houseKey = "DATURA",
  isHouseMember = false,
  stats,
  evolution,
  environmental,
  transactions = [],
  onNavigate,
}) {
  const houseCfg = HOUSE_CONFIG[houseKey] || HOUSE_CONFIG.DATURA;
  const activeAnnual = MEMBERSHIP_PRICING.isEarlyBirdActive
    ? MEMBERSHIP_PRICING.earlyBirdAnnual
    : MEMBERSHIP_PRICING.regularAnnual;

  const currentLvl = evolution?.currentLevel;
  const nextLvl = evolution?.nextLevel;
  const pct = evolution?.progressPercent ?? 0;

  // Curved trajectory indicator coordinate (quadratic Bezier from (18,46) -> Q(220,4) -> (422,46))
  const t = Math.max(0.04, Math.min(0.98, pct / 100));
  const dotX = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 220 + t * t * 422;
  const dotY = (1 - t) * (1 - t) * 46 + 2 * (1 - t) * t * 4 + t * t * 46;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Row */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <span className="hack-eyebrow">MY ACCOUNT // OVERVIEW</span>
            <span
              style={{
                background: houseCfg.color,
                color: houseCfg.badgeText,
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "1.1px",
                padding: "3px 8px",
                textTransform: "uppercase",
              }}
            >
              HOUSE {houseKey}
            </span>
          </div>
          <h1 className="hack-section-title" style={{ color: "#171719" }}>
            WELCOME BACK, {customerName.toUpperCase()}.
          </h1>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <button
            type="button"
            className="hack-btn-dark"
            style={{ padding: "10px 18px", fontSize: "10.5px" }}
            onClick={() => onNavigate("karma")}
          >
            KARMA WALLET
          </button>
          <button
            type="button"
            onClick={() => onNavigate("evolution")}
            style={{
              background: "transparent",
              color: "#171719",
              border: "1px solid #171719",
              padding: "10px 18px",
              fontFamily: "var(--font-sans)",
              fontSize: "10.5px",
              fontWeight: 600,
              letterSpacing: "1.2px",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            EVOLUTION JOURNEY
          </button>
        </div>
      </div>

      {/* Hero Dark Evolution Identity Card */}
      <section
        style={{
          background: "#171719",
          color: "#f1ebdd",
          borderTop: "4px solid #eac52b",
          padding: "clamp(20px, 3vw, 32px)",
          display: "grid",
          gridTemplateColumns: "minmax(0, 210px) 1fr",
          gap: "clamp(20px, 3vw, 32px)",
          alignItems: "center",
        }}
        className="acc-evo-hero"
      >
        <style>{`
          @media (max-width: 720px) {
            .acc-evo-hero {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

        {/* Configurable Evolution Artwork Frame */}
        <div
          style={{
            border: "1px solid rgba(241,235,221,0.22)",
            background: "#1f1f22",
            aspectRatio: "3 / 4",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            textAlign: "center",
            maxWidth: "210px",
          }}
        >
          <img
            src="/HACK Logo and Favicon/HACK_favicon_transparent.svg"
            alt={currentLvl ? currentLvl.name : "Evolution origin"}
            style={{ width: "64px", height: "64px", opacity: 0.9, marginBottom: "10px" }}
          />
          <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "1.2px", color: "#eac52b", marginBottom: "4px" }}>
            {currentLvl ? `LVL ${String(currentLvl.level).padStart(2, "0")}` : "ORIGIN"}
          </div>
          <div style={{ fontSize: "10px", color: "#85817b", lineHeight: "14px" }}>
            {currentLvl ? currentLvl.name : "Beginning of Journey"}
          </div>
        </div>

        {/* Identity Copy + Curved Trajectory Arc */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", minWidth: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <span
                style={{
                  background: "#eac52b",
                  color: "#171719",
                  fontSize: "9px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                  padding: "3px 8px",
                  textTransform: "uppercase",
                }}
              >
                {currentLvl
                  ? `LEVEL ${String(currentLvl.level).padStart(2, "0")} // ${currentLvl.archetype}`
                  : "LEVEL 00 // ORIGIN"}
              </span>
              <span style={{ fontSize: "9.5px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b" }}>
                CURRENT EVOLUTION IDENTITY
              </span>
            </div>

            <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.2px", color: "#f1ebdd" }}>
              {stats.lifetimeKarma.toLocaleString()} LIFETIME KARMA
            </span>
          </div>

          <h2 className="hack-display-md" style={{ color: "#f1ebdd" }}>
            {currentLvl ? `${currentLvl.name.toUpperCase()}.` : "UNEVOLVED SEED."}
          </h2>

          <p className="hack-editorial-sm" style={{ fontStyle: "italic", color: "rgba(241,235,221,0.85)", maxWidth: "560px" }}>
            {currentLvl
              ? currentLvl.description
              : "Your evolutionary journey starts here. Reach 250 Lifetime Karma to awaken Level 01 — Abyssal Fin."}
          </p>

          {/* Evolution Trajectory Box */}
          <div
            style={{
              background: "#1f1f22",
              border: "1px solid rgba(241,235,221,0.12)",
              padding: "14px 16px",
              marginTop: "4px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <span style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "1.2px", color: "#eac52b" }}>
                EVOLUTION TRAJECTORY
              </span>
              <span style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
                {evolution?.isMaxLevel
                  ? "MAX LEVEL REACHED"
                  : `${(evolution?.karmaToNext ?? 250).toLocaleString()} KARMA TO LEVEL ${String(nextLvl?.level || 1).padStart(2, "0")}`}
              </span>
            </div>

            <svg viewBox="0 0 440 58" width="100%" height="52" aria-hidden="true" style={{ display: "block" }}>
              <path
                d="M18,46 Q220,4 422,46"
                fill="none"
                stroke="rgba(241,235,221,0.2)"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
              <circle cx="18" cy="46" r="4" fill="#eac52b" />
              <circle cx="422" cy="46" r="4" fill="none" stroke="rgba(241,235,221,0.45)" strokeWidth="1.5" />
              <polygon
                points={`${dotX},${dotY - 6} ${dotX + 6},${dotY} ${dotX},${dotY + 6} ${dotX - 6},${dotY}`}
                fill="#eac52b"
              />
            </svg>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", fontSize: "10px", marginTop: "4px" }}>
              <div>
                <div style={{ fontWeight: 700, color: "#f1ebdd", letterSpacing: "0.8px" }}>
                  {currentLvl ? `LVL ${String(currentLvl.level).padStart(2, "0")}: ${currentLvl.name.toUpperCase()}` : "START: 0 KARMA"}
                </div>
                <div style={{ color: "#85817b" }}>
                  {currentLvl ? `${currentLvl.threshold.toLocaleString()} Karma threshold` : "Origin point"}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700, color: "#eac52b", letterSpacing: "0.8px" }}>
                  {nextLvl ? `NEXT: LVL ${String(nextLvl.level).padStart(2, "0")} ${nextLvl.name.toUpperCase()}` : "EVOLUTION COMPLETE"}
                </div>
                <div style={{ color: "#85817b" }}>
                  {nextLvl ? `${nextLvl.threshold.toLocaleString()} Karma threshold` : "Level 10 reached"}
                </div>
              </div>
            </div>
          </div>

          <p style={{ fontSize: "10.5px", color: "#85817b" }}>
            Evolution Level is calculated from Lifetime Karma earned. Redeeming Karma in the store never reduces your Evolution Level.
          </p>
        </div>
      </section>

      {/* 3 Primary Stat Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        {/* Available Karma */}
        <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b" }}>
            AVAILABLE KARMA
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "34px", fontWeight: 700, color: "#171719", lineHeight: 1 }}>
            {stats.availableKarma.toLocaleString()}
          </div>
          <p style={{ fontSize: "11.5px", lineHeight: "17px", color: "#4e4a44" }}>
            Unspent Karma Points. Earning and redemption rates are pending approval.
          </p>
          <button
            type="button"
            onClick={() => onNavigate("karma")}
            style={{ marginTop: "auto", background: "transparent", border: "none", padding: 0, textAlign: "left", fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "#171719", cursor: "pointer" }}
          >
            OPEN KARMA WALLET →
          </button>
        </div>

        {/* Lifetime Karma */}
        <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b" }}>
            LIFETIME KARMA
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "34px", fontWeight: 700, color: "#171719", lineHeight: 1 }}>
            {stats.lifetimeKarma.toLocaleString()}
          </div>
          <p style={{ fontSize: "11.5px", lineHeight: "17px", color: "#4e4a44" }}>
            Cumulative Karma earned across your account history. Never decreases when points are redeemed.
          </p>
          <button
            type="button"
            onClick={() => onNavigate("evolution")}
            style={{ marginTop: "auto", background: "transparent", border: "none", padding: 0, textAlign: "left", fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "#171719", cursor: "pointer" }}
          >
            VIEW 10 EVOLUTION LEVELS →
          </button>
        </div>

        {/* Trees Funded (honest attribution — no unverified planting claims!) */}
        <div style={{ background: "#171719", color: "#f1ebdd", border: "1px solid #171719", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
            <span style={{ background: "#319d46", color: "#ffffff", fontSize: "9px", fontWeight: 700, letterSpacing: "1px", padding: "2px 7px" }}>
              TREES FUNDED
            </span>
            <span style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "1px", color: "#85817b" }}>
              {KARMA_CONFIG.treeRatioLabel}
            </span>
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "34px", fontWeight: 700, color: "#f1ebdd", lineHeight: 1 }}>
            {environmental.treesFunded.toLocaleString()}
          </div>
          <p style={{ fontSize: "11.5px", lineHeight: "17px", color: "rgba(241,235,221,0.78)" }}>
            Attributed from Lifetime Karma ({KARMA_CONFIG.karmaPerTree} Karma = 1 Tree). Planting partner verification pending integration.
          </p>
          <button
            type="button"
            onClick={() => onNavigate("karma")}
            style={{ marginTop: "auto", background: "transparent", border: "none", padding: 0, textAlign: "left", fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "#eac52b", cursor: "pointer" }}
          >
            ENVIRONMENTAL IMPACT →
          </button>
        </div>
      </div>

      {/* Bottom Split: Recent Activity + My House / Membership */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.35fr 0.85fr",
          gap: "16px",
          alignItems: "start",
        }}
        className="acc-bottom-split"
      >
        <style>{`
          @media (max-width: 860px) {
            .acc-bottom-split {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

        {/* Recent Karma Ledger Preview */}
        <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "22px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <div>
              <div style={{ fontSize: "9.5px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b", marginBottom: "4px" }}>
                RECENT ACTIVITY
              </div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, textTransform: "uppercase", color: "#171719" }}>
                KARMA LEDGER PREVIEW
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("karma")}
              style={{ background: "transparent", border: "none", borderBottom: "1px solid #171719", color: "#171719", fontSize: "10px", fontWeight: 700, letterSpacing: "1px", cursor: "pointer", paddingBottom: "2px" }}
            >
              FULL HISTORY
            </button>
          </div>

          {transactions.length === 0 ? (
            <div style={{ padding: "24px 16px", border: "1px dashed #c9c1b0", background: "#f8f5ed", textAlign: "center" }}>
              <p style={{ fontSize: "13px", color: "#4e4a44", marginBottom: "6px" }}>
                No Karma transactions recorded yet.
              </p>
              <p style={{ fontSize: "11px", color: "#85817b" }}>
                Sign in with your WooCommerce customer account or await Karma rate activation to begin tracking activity.
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column" }}>
              {transactions.slice(0, 4).map((tx) => {
                const isCredit = Number(tx.amount) >= 0 && tx.type !== "redemption";
                return (
                  <div
                    key={tx.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 0",
                      borderTop: "1px solid rgba(23,23,25,0.08)",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: 600, color: "#171719" }}>
                        {tx.description}
                      </div>
                      <div style={{ fontSize: "11px", color: "#85817b" }}>
                        {tx.orderId ? `Order #${tx.orderId} · ` : ""}
                        {tx.createdAt ? new Date(tx.createdAt).toLocaleDateString() : ""} · {tx.status}
                      </div>
                    </div>
                    <span
                      style={{
                        background: isCredit ? "#319d46" : "#e6dfce",
                        color: isCredit ? "#ffffff" : "#171719",
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.8px",
                        padding: "4px 8px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {isCredit ? "+" : "−"}
                      {Math.abs(Number(tx.amount))} KARMA
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Stack: My House + House Membership */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ background: "#171719", color: "#f1ebdd", borderTop: `3px solid ${houseCfg.color}`, padding: "18px", display: "flex", gap: "14px", alignItems: "center" }}>
            <img
              src={houseCfg.poster}
              alt={houseCfg.name}
              style={{ width: "68px", height: "86px", objectFit: "cover", flexShrink: 0, display: "block" }}
            />
            <div style={{ minWidth: 0 }}>
              <span style={{ background: houseCfg.color, color: houseCfg.badgeText, fontSize: "8.5px", fontWeight: 700, letterSpacing: "1px", padding: "2px 6px" }}>
                MY HOUSE // {houseCfg.colorLabel}
              </span>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700, marginTop: "6px" }}>
                {houseCfg.name}
              </div>
              <p style={{ fontSize: "11px", color: "#85817b", lineHeight: "15px", marginTop: "4px", marginBottom: "8px" }}>
                {houseCfg.role}. House affiliation never restricts shopping across all Five Houses.
              </p>
              <Link
                href={`/houses/${houseKey.toLowerCase()}`}
                style={{ fontSize: "9.5px", fontWeight: 700, letterSpacing: "1px", color: "#eac52b", textDecoration: "none" }}
              >
                EXPLORE {houseKey} HOUSE →
              </Link>
            </div>
          </div>

          <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "18px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ fontSize: "9.5px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b" }}>
                HOUSE MEMBERSHIP
              </span>
              <span style={{ background: isHouseMember ? "#319d46" : "#eac52b", color: isHouseMember ? "#ffffff" : "#171719", fontSize: "8.5px", fontWeight: 700, letterSpacing: "0.8px", padding: "2px 6px" }}>
                {isHouseMember ? "ACTIVE" : MEMBERSHIP_PRICING.isEarlyBirdActive ? "EARLY BIRD" : "OPTIONAL"}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "6px" }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 700, color: "#171719" }}>
                ₹{activeAnnual}/{MEMBERSHIP_PRICING.billingPeriod}
              </span>
              {MEMBERSHIP_PRICING.isEarlyBirdActive && (
                <span style={{ fontSize: "12px", color: "#85817b", textDecoration: "line-through" }}>
                  ₹{MEMBERSHIP_PRICING.regularAnnual}/{MEMBERSHIP_PRICING.billingPeriod}
                </span>
              )}
            </div>
            <p style={{ fontSize: "11.5px", color: "#4e4a44", lineHeight: "16px", marginBottom: "10px" }}>
              Separate from Karma Points. Includes 10% discount on future House {houseKey.charAt(0) + houseKey.slice(1).toLowerCase()} purchases.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("membership")}
              style={{ background: "transparent", border: "none", borderBottom: "1px solid #171719", color: "#171719", fontSize: "10px", fontWeight: 700, letterSpacing: "1px", paddingBottom: "2px", cursor: "pointer" }}
            >
              MANAGE MEMBERSHIP →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
