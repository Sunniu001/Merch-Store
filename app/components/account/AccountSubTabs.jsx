"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart, HOUSE_CONFIG, MEMBERSHIP_PRICING } from "../../context/CartContext";

export function MyHouseTab({ houseKey = "DATURA" }) {
  const { isHouseSubscribed } = useCart();
  const cfg = HOUSE_CONFIG[houseKey] || HOUSE_CONFIG.DATURA;
  const isMember = isHouseSubscribed(houseKey);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>MY ACCOUNT // MY HOUSE</div>
        <h1 className="hack-section-title" style={{ color: "#171719" }}>MY HOUSE: {cfg.name}.</h1>
      </div>

      <div style={{ background: "#171719", color: "#f1ebdd", borderTop: `4px solid ${cfg.color}`, padding: "24px", display: "grid", gridTemplateColumns: "200px 1fr", gap: "24px", alignItems: "center" }} className="acc-house-card">
        <style>{`@media (max-width: 640px) { .acc-house-card { grid-template-columns: 1fr !important; } }`}</style>
        <img src={cfg.poster} alt={cfg.name} style={{ width: "100%", height: "auto", display: "block" }} />
        <div>
          <span style={{ background: cfg.color, color: cfg.badgeText, fontSize: "9px", fontWeight: 700, letterSpacing: "1.1px", padding: "3px 8px" }}>
            {cfg.colorLabel} // {isMember ? "MEMBER ACTIVE" : "AFFILIATION"}
          </span>
          <h2 className="hack-display-md" style={{ color: "#f1ebdd", marginTop: "10px", marginBottom: "6px" }}>
            {cfg.name}
          </h2>
          <p className="hack-editorial-sm" style={{ fontStyle: "italic", color: "rgba(241,235,221,0.85)", marginBottom: "12px" }}>
            {cfg.role}
          </p>
          <p style={{ fontSize: "13px", lineHeight: "20px", color: "#a6a29b", marginBottom: "18px" }}>
            {cfg.fullDesc}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <Link href={`/houses/${houseKey.toLowerCase()}`} className="hack-btn-ivory" style={{ padding: "10px 18px", fontSize: "10.5px" }}>
              VISIT {cfg.name} HOUSE →
            </Link>
            <Link href="/shop" className="hack-btn-outline-light" style={{ padding: "10px 18px", fontSize: "10.5px" }}>
              SHOP ALL FIVE HOUSES
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HouseMembershipTab({ houseKey = "DATURA" }) {
  const { addHouseSubscription, isHouseSubscribed } = useCart();
  const cfg = HOUSE_CONFIG[houseKey] || HOUSE_CONFIG.DATURA;
  const isMember = isHouseSubscribed(houseKey);
  const activeAnnual = MEMBERSHIP_PRICING.isEarlyBirdActive
    ? MEMBERSHIP_PRICING.earlyBirdAnnual
    : MEMBERSHIP_PRICING.regularAnnual;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>MY ACCOUNT // HOUSE MEMBERSHIP</div>
        <h1 className="hack-section-title" style={{ color: "#171719" }}>HOUSE MEMBERSHIP.</h1>
      </div>

      <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", borderTop: `4px solid ${cfg.color}`, padding: "24px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "16px" }}>
          <div>
            <span style={{ background: isMember ? "#319d46" : "#eac52b", color: isMember ? "#ffffff" : "#171719", fontSize: "9px", fontWeight: 700, letterSpacing: "1px", padding: "3px 8px" }}>
              {isMember ? "ACTIVE MEMBER" : MEMBERSHIP_PRICING.isEarlyBirdActive ? "EARLY BIRD AVAILABLE" : "ANNUAL PLAN"}
            </span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "24px", fontWeight: 700, marginTop: "8px" }}>
              HOUSE {cfg.name} — ₹{activeAnnual}/{MEMBERSHIP_PRICING.billingPeriod}
            </h2>
            {MEMBERSHIP_PRICING.isEarlyBirdActive && (
              <div style={{ fontSize: "12px", color: "#85817b", textDecoration: "line-through" }}>
                Regular annual price: ₹{MEMBERSHIP_PRICING.regularAnnual}/{MEMBERSHIP_PRICING.billingPeriod}
              </div>
            )}
          </div>
        </div>

        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", color: "#3f3d3a", marginBottom: "18px" }}>
          <li>✓ {Math.round(MEMBERSHIP_PRICING.memberDiscountRate * 100)}% discount on future purchases from House {cfg.name}</li>
          <li>✓ Applicable House member pricing on eligible merchandise</li>
          <li>✓ Separate from Karma Points — never deducts from your Karma balance</li>
        </ul>

        <button
          type="button"
          disabled={isMember}
          onClick={() => addHouseSubscription(houseKey)}
          className="hack-btn-dark"
          style={{ opacity: isMember ? 0.65 : 1, cursor: isMember ? "default" : "pointer" }}
        >
          {isMember ? `✓ ${cfg.name} MEMBERSHIP ACTIVE` : `JOIN ${cfg.name} HOUSE — ₹${activeAnnual}/YR`}
        </button>

        <p style={{ fontSize: "11px", color: "#85817b", marginTop: "12px" }}>
          {MEMBERSHIP_PRICING.renewalDisclosure}
        </p>
      </div>
    </div>
  );
}

export function MyOrdersTab() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>MY ACCOUNT // ORDERS</div>
        <h1 className="hack-section-title" style={{ color: "#171719" }}>MY ORDERS.</h1>
      </div>

      {loading ? (
        <div style={{ padding: "32px", textAlign: "center", fontSize: "12px", color: "#85817b", letterSpacing: "1.2px" }}>
          LOADING ORDERS...
        </div>
      ) : orders.length === 0 ? (
        <div style={{ padding: "36px", textAlign: "center", background: "#ffffff", border: "1px solid #c9c1b0" }}>
          <p style={{ fontSize: "13px", color: "#4e4a44", marginBottom: "14px" }}>No orders found yet.</p>
          <Link href="/shop" className="hack-btn-dark">EXPLORE SHOP</Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {orders.map((order) => (
            <div key={order.id} style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "18px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", marginBottom: "10px" }}>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "16px", fontWeight: 700 }}>
                    ORDER #{order.id}
                  </div>
                  <div style={{ fontSize: "11px", color: "#85817b" }}>
                    {order.date_created ? new Date(order.date_created).toLocaleDateString() : ""}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: order.status === "completed" ? "#319d46" : "#7a6100" }}>
                    {order.status}
                  </span>
                  <span style={{ fontWeight: 700, fontSize: "15px" }}>₹{order.total}</span>
                </div>
              </div>
              <div style={{ borderTop: "1px solid rgba(23,23,25,0.08)", paddingTop: "8px", fontSize: "12px", color: "#4e4a44" }}>
                {(order.line_items || []).map((item) => `${item.name} × ${item.quantity}`).join(", ")}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AccountInfoTab({ customer }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>MY ACCOUNT // PROFILE</div>
        <h1 className="hack-section-title" style={{ color: "#171719" }}>ACCOUNT INFORMATION.</h1>
      </div>

      <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
        {[
          { label: "FIRST NAME", value: customer?.firstName || "Not set" },
          { label: "LAST NAME", value: customer?.lastName || "Not set" },
          { label: "EMAIL", value: customer?.email || "Not signed in" },
          { label: "PHONE", value: customer?.billing?.phone || "Not set" },
        ].map((f) => (
          <div key={f.label} style={{ borderBottom: "1px solid rgba(23,23,25,0.12)", paddingBottom: "8px" }}>
            <div style={{ fontSize: "9.5px", fontWeight: 600, letterSpacing: "1.2px", color: "#85817b", marginBottom: "4px" }}>{f.label}</div>
            <div style={{ fontSize: "14px", fontWeight: 500, color: "#171719" }}>{f.value}</div>
          </div>
        ))}
      </div>

      {!customer && (
        <div style={{ background: "#e6dfce", border: "1px solid #c9c1b0", padding: "16px", fontSize: "12.5px", color: "#3f3d3a" }}>
          Sign in via <Link href="/login" style={{ color: "#171719", fontWeight: 700 }}>Login</Link> to sync your WooCommerce customer details.
        </div>
      )}
    </div>
  );
}

export function AddressesTab({ customer }) {
  const billing = customer?.billing || {};
  const shipping = customer?.shipping || {};
  const formatAddr = (a) =>
    [a.address_1, a.address_2, a.city, a.state, a.postcode, a.country].filter(Boolean).join(", ") ||
    "No address saved yet.";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>MY ACCOUNT // ADDRESSES</div>
        <h1 className="hack-section-title" style={{ color: "#171719" }}>ADDRESSES.</h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
        <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "20px" }}>
          <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.2px", color: "#85817b", marginBottom: "8px" }}>BILLING ADDRESS</div>
          <p style={{ fontSize: "13px", lineHeight: "20px", color: "#171719" }}>{formatAddr(billing)}</p>
        </div>
        <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "20px" }}>
          <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.2px", color: "#85817b", marginBottom: "8px" }}>SHIPPING ADDRESS</div>
          <p style={{ fontSize: "13px", lineHeight: "20px", color: "#171719" }}>{formatAddr(shipping)}</p>
        </div>
      </div>
    </div>
  );
}

export function PaymentMethodsTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>MY ACCOUNT // PAYMENTS</div>
        <h1 className="hack-section-title" style={{ color: "#171719" }}>PAYMENT METHODS.</h1>
      </div>
      <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "24px", fontSize: "13px", lineHeight: "20px", color: "#4e4a44" }}>
        Payments are processed securely through <strong>Razorpay Checkout</strong>. HACK does not store card numbers or payment credentials in the frontend.
      </div>
    </div>
  );
}

export function SettingsTab({ onLogout }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <div className="hack-eyebrow" style={{ marginBottom: "6px" }}>MY ACCOUNT // PREFERENCES</div>
        <h1 className="hack-section-title" style={{ color: "#171719" }}>SETTINGS.</h1>
      </div>
      <div style={{ background: "#ffffff", border: "1px solid #c9c1b0", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <p style={{ fontSize: "13px", color: "#4e4a44", lineHeight: "20px" }}>
          Manage notifications, privacy requests, or session state. For data or privacy inquiries contact{" "}
          <a href="mailto:contact@hippiealiens.com?subject=Privacy" style={{ color: "#171719", textDecoration: "underline" }}>
            contact@hippiealiens.com
          </a>.
        </p>
        <div>
          <button type="button" onClick={onLogout} className="hack-btn-dark">
            LOGOUT
          </button>
        </div>
      </div>
    </div>
  );
}
