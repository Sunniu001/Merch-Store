"use client";

import { KARMA_CONFIG } from "../../lib/karma";

export default function KarmaWalletTab({ stats, environmental, transactions = [] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div>
        <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>
          MY ACCOUNT // KARMA WALLET
        </div>
        <h1 className="hack-section-title" style={{ color: "#171719" }}>
          KARMA WALLET.
        </h1>
      </div>

      {/* Metrics Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
        {[
          { label: "AVAILABLE KARMA", val: stats.availableKarma.toLocaleString(), note: "Current unspent balance" },
          { label: "LIFETIME KARMA", val: stats.lifetimeKarma.toLocaleString(), note: "Never decreases on redemption" },
          { label: "TOTAL REDEEMED", val: stats.totalRedeemed.toLocaleString(), note: "Cumulative Karma spent" },
          { label: "TREES FUNDED", val: environmental.treesFunded.toLocaleString(), note: KARMA_CONFIG.treeRatioLabel, dark: true },
        ].map((card) => (
          <div
            key={card.label}
            style={{
              background: card.dark ? "#171719" : "#ffffff",
              color: card.dark ? "#f1ebdd" : "#171719",
              border: `1px solid ${card.dark ? "#171719" : "#c9c1b0"}`,
              padding: "18px",
            }}
          >
            <div style={{ fontSize: "9.5px", fontWeight: 600, letterSpacing: "1.2px", color: card.dark ? "#eac52b" : "#85817b", marginBottom: "8px" }}>
              {card.label}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "30px", fontWeight: 700, lineHeight: 1, marginBottom: "6px" }}>
              {card.val}
            </div>
            <div style={{ fontSize: "11px", color: card.dark ? "rgba(241,235,221,0.72)" : "#6e6a64" }}>
              {card.note}
            </div>
          </div>
        ))}
      </div>

      {/* Configuration Status Banner (honest: earning & redemption rates pending approval) */}
      <div
        style={{
          background: "#e6dfce",
          border: "1px solid #c9c1b0",
          borderLeft: "4px solid #eac52b",
          padding: "16px 18px",
          fontSize: "12.5px",
          lineHeight: "19px",
          color: "#3f3d3a",
        }}
      >
        <strong style={{ color: "#171719" }}>Karma Rates Pending Configuration:</strong>{" "}
        Purchase-to-Karma earning and point redemption conversion rates are currently disabled until final business rules are approved.
        Environmental attribution is active at <strong>{KARMA_CONFIG.treeRatioLabel}</strong> based strictly on Lifetime Karma earned.
      </div>

      {/* Transaction Ledger Table */}
      <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "22px", overflowX: "auto" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700, textTransform: "uppercase", marginBottom: "14px" }}>
          TRANSACTION LEDGER
        </h2>

        {transactions.length === 0 ? (
          <div style={{ padding: "28px 16px", textAlign: "center", border: "1px dashed #c9c1b0", background: "#f8f5ed", fontSize: "13px", color: "#4e4a44" }}>
            No transactions recorded in your Karma ledger yet.
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px", minWidth: "560px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #171719", textAlign: "left", fontSize: "9.5px", letterSpacing: "1.1px", color: "#85817b" }}>
                <th style={{ padding: "8px 6px" }}>ACTIVITY</th>
                <th style={{ padding: "8px 6px" }}>TYPE</th>
                <th style={{ padding: "8px 6px" }}>ORDER</th>
                <th style={{ padding: "8px 6px" }}>DATE</th>
                <th style={{ padding: "8px 6px" }}>STATUS</th>
                <th style={{ padding: "8px 6px", textAlign: "right" }}>KARMA</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => {
                const isCredit = Number(tx.amount) >= 0 && tx.type !== "redemption";
                return (
                  <tr key={tx.id} style={{ borderBottom: "1px solid rgba(23,23,25,0.08)" }}>
                    <td style={{ padding: "11px 6px", fontWeight: 600 }}>{tx.description}</td>
                    <td style={{ padding: "11px 6px", color: "#6e6a64", textTransform: "capitalize" }}>
                      {String(tx.type || "").replace(/_/g, " ")}
                    </td>
                    <td style={{ padding: "11px 6px", color: "#6e6a64" }}>
                      {tx.orderId ? `#${tx.orderId}` : "—"}
                    </td>
                    <td style={{ padding: "11px 6px", color: "#6e6a64" }}>
                      {tx.createdAt ? new Date(tx.createdAt).toLocaleDateString() : "—"}
                    </td>
                    <td style={{ padding: "11px 6px", textTransform: "uppercase", fontSize: "10px", fontWeight: 700 }}>
                      {tx.status}
                    </td>
                    <td style={{ padding: "11px 6px", textAlign: "right", fontWeight: 700, color: isCredit ? "#319d46" : "#171719" }}>
                      {isCredit ? "+" : "−"}
                      {Math.abs(Number(tx.amount))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Environmental Impact Attribution Panel */}
      <div style={{ background: "#171719", color: "#f1ebdd", padding: "22px" }}>
        <div style={{ fontSize: "9.5px", fontWeight: 700, letterSpacing: "1.2px", color: "#319d46", marginBottom: "6px" }}>
          ENVIRONMENTAL IMPACT // {KARMA_CONFIG.treeRatioLabel}
        </div>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, marginBottom: "10px" }}>
          {environmental.treesFunded.toLocaleString()} TREES FUNDED
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "12px", marginTop: "12px" }}>
          <div style={{ border: "1px solid rgba(241,235,221,0.14)", padding: "12px" }}>
            <div style={{ fontSize: "9px", color: "#85817b", letterSpacing: "1px" }}>TREES FUNDED (ATTRIBUTED)</div>
            <div style={{ fontSize: "20px", fontWeight: 700 }}>{environmental.treesFunded}</div>
          </div>
          <div style={{ border: "1px solid rgba(241,235,221,0.14)", padding: "12px" }}>
            <div style={{ fontSize: "9px", color: "#85817b", letterSpacing: "1px" }}>TREES PLANTED</div>
            <div style={{ fontSize: "14px", color: "#85817b" }}>Pending partner data</div>
          </div>
          <div style={{ border: "1px solid rgba(241,235,221,0.14)", padding: "12px" }}>
            <div style={{ fontSize: "9px", color: "#85817b", letterSpacing: "1px" }}>TREES VERIFIED</div>
            <div style={{ fontSize: "14px", color: "#85817b" }}>Pending partner data</div>
          </div>
        </div>
        <p style={{ fontSize: "11px", color: "#85817b", marginTop: "12px", lineHeight: "16px" }}>
          Redeeming Karma never reduces your tree contribution. Physical planting and verification counts will populate once our planting partner API is connected.
        </p>
      </div>
    </div>
  );
}
