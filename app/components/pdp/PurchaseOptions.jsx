"use client";

import { useState } from "react";
import { MEMBERSHIP_PRICING } from "../../context/CartContext";

export default function PurchaseOptions({
  houseKey,
  houseCfg,
  purchaseModel,
  onSelectModel,
  regularPriceNumeric,
  memberProductPriceNumeric,
  currencySymbol = "₹",
  isHouseHolder,
  onJoinHouse,
}) {
  const [infoOpen, setInfoOpen] = useState(false);

  const fmt = (val) => `${currencySymbol}${Number(val || 0).toLocaleString()}`;
  const isEarlyBird = MEMBERSHIP_PRICING.isEarlyBirdActive;
  const activeAnnual = isEarlyBird
    ? MEMBERSHIP_PRICING.earlyBirdAnnual
    : MEMBERSHIP_PRICING.regularAnnual;

  return (
    <div>
      {/* Header Row */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          marginBottom: "10px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "1.4px",
            color: "#85817b",
            textTransform: "uppercase",
          }}
        >
          PURCHASE OPTION
        </span>

        <button
          type="button"
          onClick={() => setInfoOpen(true)}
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
            padding: "0 0 1px 0",
          }}
        >
          HOW DOES HOUSE MEMBERSHIP WORK?
        </button>
      </div>

      {/* OPTION A — BUY WITHOUT MEMBERSHIP */}
      <div
        role="radio"
        aria-checked={purchaseModel === "onetime"}
        tabIndex={0}
        onClick={() => onSelectModel("onetime")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onSelectModel("onetime");
        }}
        style={{
          background: "#f8f5ed",
          border: purchaseModel === "onetime" ? "1.5px solid #171719" : "1px solid #c9c1b0",
          padding: "14px 16px",
          marginBottom: "12px",
          cursor: "pointer",
          transition: "border-color 0.15s ease",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", marginBottom: "4px" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", fontWeight: 700, letterSpacing: "0.8px", color: "#171719", textTransform: "uppercase" }}>
            BUY WITHOUT MEMBERSHIP
          </span>
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "14px", fontWeight: 700, color: "#171719" }}>
            {fmt(regularPriceNumeric)}
          </span>
        </div>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "12px", lineHeight: "17px", color: "#6e6a64" }}>
          One-time purchase at the regular product price. No House membership required.
        </p>
      </div>

      {/* OPTION B — JOIN THE {HOUSE} HOUSE (SEPARATED ANNUAL MEMBERSHIP) */}
      <div
        role="radio"
        aria-checked={purchaseModel === "subscribe"}
        tabIndex={0}
        onClick={() => onSelectModel("subscribe")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onSelectModel("subscribe");
        }}
        style={{
          background: "#e6dfce",
          border: purchaseModel === "subscribe" ? `1.5px solid ${houseCfg.color}` : "1px solid #c9c1b0",
          padding: "16px",
          cursor: "pointer",
          transition: "border-color 0.15s ease",
        }}
      >
        {/* Title + Early Bird Badge */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
            marginBottom: "12px",
          }}
        >
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", fontWeight: 700, letterSpacing: "0.8px", color: "#171719", textTransform: "uppercase" }}>
            JOIN THE {houseKey} HOUSE
          </span>
          {isEarlyBird && !isHouseHolder && (
            <span
              style={{
                background: houseCfg.color,
                color: houseCfg.badgeText,
                fontFamily: "var(--font-sans)",
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "1px",
                padding: "3px 8px",
                textTransform: "uppercase",
              }}
            >
              EARLY BIRD MEMBERSHIP
            </span>
          )}
          {isHouseHolder && (
            <span
              style={{
                background: houseCfg.color,
                color: houseCfg.badgeText,
                fontFamily: "var(--font-sans)",
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "1px",
                padding: "3px 8px",
                textTransform: "uppercase",
              }}
            >
              MEMBER ACTIVE ✓
            </span>
          )}
        </div>

        {/* Separated Pricing Table (Product Price vs Annual Membership Fee) */}
        <div
          style={{
            background: "#f8f5ed",
            border: "1px solid #c9c1b0",
            padding: "10px 12px",
            marginBottom: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "8px" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", color: "#3f3d3a" }}>
              Member product price
            </span>
            <span style={{ display: "inline-flex", alignItems: "baseline", gap: "6px" }}>
              <strong style={{ fontFamily: "var(--font-sans)", fontSize: "13px", fontWeight: 700, color: "#171719" }}>
                {fmt(memberProductPriceNumeric)}
              </strong>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "#85817b", textDecoration: "line-through" }}>
                {fmt(regularPriceNumeric)}
              </span>
            </span>
          </div>

          <div
            style={{
              height: "1px",
              background: "rgba(23,23,25,0.1)",
              width: "100%",
            }}
          />

          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "8px" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", color: "#3f3d3a" }}>
              Annual House membership
            </span>
            <span style={{ display: "inline-flex", alignItems: "baseline", gap: "6px" }}>
              <strong style={{ fontFamily: "var(--font-sans)", fontSize: "13px", fontWeight: 700, color: houseKey === "PEYOTE" ? "#7a6100" : houseCfg.color }}>
                {fmt(activeAnnual)}/{MEMBERSHIP_PRICING.billingPeriod}
              </strong>
              {isEarlyBird && (
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "#85817b", textDecoration: "line-through" }}>
                  {fmt(MEMBERSHIP_PRICING.regularAnnual)}/{MEMBERSHIP_PRICING.billingPeriod}
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Benefits */}
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            marginBottom: "14px",
            fontFamily: "var(--font-sans)",
            fontSize: "12px",
            lineHeight: "17px",
            color: "#3f3d3a",
          }}
        >
          <li>✓ {Math.round(MEMBERSHIP_PRICING.memberDiscountRate * 100)}% discount on future purchases from House {houseKey.charAt(0) + houseKey.slice(1).toLowerCase()}</li>
          <li>✓ Access to applicable House member pricing on eligible merchandise</li>
          <li>✓ Existing House membership benefits, with skip, pause, and cancel where supported</li>
        </ul>

        {/* Join House Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (!isHouseHolder && onJoinHouse) {
              onJoinHouse();
            }
          }}
          style={{
            width: "100%",
            background: isHouseHolder ? houseCfg.color : "transparent",
            color: isHouseHolder ? houseCfg.badgeText : "#171719",
            border: `1px solid ${isHouseHolder ? houseCfg.color : "#85817b"}`,
            padding: "10px 14px",
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "1.2px",
            textTransform: "uppercase",
            cursor: isHouseHolder ? "default" : "pointer",
            marginBottom: "8px",
          }}
        >
          {isHouseHolder ? `✓ ${houseKey} HOUSE MEMBER` : `JOIN ${houseKey} HOUSE`}
        </button>

        <p style={{ fontFamily: "var(--font-sans)", fontSize: "10px", lineHeight: "14px", color: "#6e6a64" }}>
          {MEMBERSHIP_PRICING.renewalDisclosure}
        </p>
      </div>

      {/* Accessible Info Modal */}
      {infoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="house-membership-modal-title"
          onClick={() => setInfoOpen(false)}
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
              maxWidth: "480px",
              width: "100%",
              padding: "28px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "14px" }}>
              <div>
                <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>HOUSE MEMBERSHIP</div>
                <h3
                  id="house-membership-modal-title"
                  style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "-0.25px" }}
                >
                  HOW IT WORKS
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                aria-label="Close modal"
                style={{ background: "transparent", border: "none", fontSize: "20px", color: "#171719", cursor: "pointer", lineHeight: 1 }}
              >
                ×
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontFamily: "var(--font-sans)", fontSize: "14px", lineHeight: "21px", color: "#3f3d3a" }}>
              <p>
                Each HACK product belongs to one of the Five Houses: <strong>Datura</strong>, <strong>Iboga</strong>, <strong>Peyote</strong>, <strong>Ayahuasca</strong>, or <strong>Kava</strong>.
              </p>
              <p>
                Joining a House is an annual membership billed separately from merchandise:
                <br />• <strong>Early Bird annual membership:</strong> {fmt(MEMBERSHIP_PRICING.earlyBirdAnnual)}/{MEMBERSHIP_PRICING.billingPeriod}
                <br />• <strong>Regular annual membership:</strong> {fmt(MEMBERSHIP_PRICING.regularAnnual)}/{MEMBERSHIP_PRICING.billingPeriod}
              </p>
              <p>
                Members receive <strong>{Math.round(MEMBERSHIP_PRICING.memberDiscountRate * 100)}% off</strong> future purchases from their respective House and applicable member pricing on eligible drops. Discounts apply only to products matching the House you have joined.
              </p>
              <p style={{ fontSize: "12px", color: "#85817b" }}>
                {MEMBERSHIP_PRICING.renewalDisclosure}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setInfoOpen(false)}
              className="hack-btn-dark"
              style={{ width: "100%", marginTop: "20px" }}
            >
              GOT IT
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
