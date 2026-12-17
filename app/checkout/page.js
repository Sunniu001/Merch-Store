"use client";

import { useRef, useState } from "react";
import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useRouter } from "next/navigation";

const RAZORPAY_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

let scriptPromise = null;
function loadRazorpay() {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.Razorpay) return Promise.resolve(window.Razorpay);
  scriptPromise ||= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = RAZORPAY_SCRIPT;
    s.async = true;
    s.onload = () => resolve(window.Razorpay);
    s.onerror = () => {
      scriptPromise = null; // allow a retry
      reject(new Error("Couldn't load the payment window. Check your connection and try again."));
    };
    document.body.appendChild(s);
  });
  return scriptPromise;
}

const parsePrice = (price) => parseFloat(String(price || "0").replace(/[^0-9.]/g, "")) || 0;
const inr = (n) => {
  const v = Number(n) || 0;
  return `₹${v.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })}`;
};

export default function CheckoutPage() {
  const { cart, clearCart, activateHouseSubscriptions } = useCart();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null); // { type: "error" | "info", text }
  const [testMode, setTestMode] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "", address: "", city: "", zip: "",
  });
  // The order already created for this exact cart + address, so "try again" after a cancelled or failed
  // payment reuses it instead of creating a second unpaid order.
  const session = useRef(null);

  const total = cart.reduce((acc, item) => acc + parsePrice(item.price) * item.quantity, 0);

  const setField = (name) => (e) => setFormData((f) => ({ ...f, [name]: e.target.value }));

  const buildPayload = () => ({
    billing: {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      address_1: formData.address,
      city: formData.city,
      postcode: formData.zip,
      country: "IN",
    },
    line_items: cart.map((item) => ({
      id: item.productId || item.id,
      variationId: item.variationId || null,
      quantity: item.quantity,
      isHouseSubscription: Boolean(item.isHouseSubscription),
      house: item.house || null,
      selectedColor: item.selectedColor || null,
      selectedSize: item.selectedSize || null,
      name: item.name,
    })),
  });

  const finishPayment = async (s, response) => {
    setMessage({ type: "info", text: "Payment received. Confirming your order…" });
    try {
      const res = await fetch("/api/checkout/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: s.orderId, ...response }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "We couldn't confirm your payment.");

      const boughtHouses = cart.filter((i) => i.isHouseSubscription && i.house).map((i) => i.house);
      if (boughtHouses.length) activateHouseSubscriptions(boughtHouses);
      session.current = null;
      clearCart();
      router.push(`/thank-you?order=${encodeURIComponent(data.orderNumber || s.orderNumber)}`);
    } catch (err) {
      setBusy(false);
      setMessage({ type: "error", text: err.message });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage(null);

    try {
      const payload = buildPayload();
      const fingerprint = JSON.stringify(payload);

      // 1. Create the order on the server (it works out the real total) and a Razorpay order for it.
      let s = session.current?.fingerprint === fingerprint ? session.current : null;
      if (!s) {
        const res = await fetch("/api/checkout/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          if (data.hint) console.warn("[checkout]", data.hint);
          throw new Error(data.error || "We couldn't start the payment. Please try again.");
        }
        s = { ...data, fingerprint };
        session.current = s;
      }
      setTestMode(s.mode === "test");

      if (Math.abs(parseFloat(s.total) - total) >= 1) {
        setMessage({ type: "info", text: `Price updated to ${inr(s.total)} (current store price).` });
      }

      // 2. Open Razorpay's secure payment window.
      const Razorpay = await loadRazorpay();
      const rzp = new Razorpay({
        key: s.key,
        amount: s.amount,
        currency: s.currency,
        order_id: s.razorpayOrderId,
        name: "Hippie Aliens",
        description: `Order #${s.orderNumber}`,
        prefill: {
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          contact: formData.phone,
        },
        notes: { order: String(s.orderId) },
        theme: { color: "#a8d400" },
        modal: {
          confirm_close: true,
          ondismiss: () => {
            setBusy(false);
            setMessage({ type: "info", text: "Payment cancelled. Your cart is saved, press Pay when you're ready." });
          },
        },
        // 3. Razorpay hands back a signed receipt; the server checks it before the order counts as paid.
        handler: (response) => finishPayment(s, response),
      });
      rzp.on("payment.failed", (resp) => {
        setMessage({ type: "error", text: resp?.error?.description || "The payment failed. You can try again." });
      });
      rzp.open();
    } catch (err) {
      setBusy(false);
      setMessage({ type: "error", text: err.message || "Something went wrong. Please try again." });
    }
  };

  if (cart.length === 0 && !busy) {
    return (
      <div style={{ background: "var(--bg)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <h1 style={{ fontFamily: "var(--font-wack)", color: "var(--text)" }}>YOUR CART IS EMPTY</h1>
        <button onClick={() => router.push("/")} style={{ marginTop: "1rem", background: "var(--lime)", color: "#000", border: "none", padding: "0.8rem 2rem", borderRadius: "999px", fontFamily: "var(--font-wack)", cursor: "pointer" }}>GO SHOP 👽</button>
      </div>
    );
  }

  const inputStyle = {
    width: "100%", padding: "1rem", borderRadius: "12px", border: "1px solid var(--border)",
    background: "var(--card-bg)", color: "var(--text)", fontFamily: "var(--font-fun)",
    fontSize: "1rem", marginTop: "0.5rem",
  };
  const labelStyle = { color: "var(--muted)", fontSize: "0.8rem", letterSpacing: "0.04em" };

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Navbar />

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "8rem 2rem 4rem" }}>
        <h1 style={{ fontFamily: "var(--font-wack)", fontSize: "3rem", color: "var(--lime)", marginBottom: "2rem" }}>CHECKOUT 🛸</h1>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem" }}>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label htmlFor="firstName" style={labelStyle}>FIRST NAME</label>
                <input id="firstName" required autoComplete="given-name" style={inputStyle} value={formData.firstName} onChange={setField("firstName")} />
              </div>
              <div>
                <label htmlFor="lastName" style={labelStyle}>LAST NAME</label>
                <input id="lastName" required autoComplete="family-name" style={inputStyle} value={formData.lastName} onChange={setField("lastName")} />
              </div>
            </div>
            <div>
              <label htmlFor="email" style={labelStyle}>EMAIL</label>
              <input id="email" required type="email" autoComplete="email" style={inputStyle} value={formData.email} onChange={setField("email")} />
            </div>
            <div>
              <label htmlFor="phone" style={labelStyle}>MOBILE NUMBER</label>
              <input id="phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit number" style={inputStyle} value={formData.phone} onChange={setField("phone")} />
            </div>
            <div>
              <label htmlFor="address" style={labelStyle}>STREET ADDRESS</label>
              <input id="address" required autoComplete="street-address" style={inputStyle} value={formData.address} onChange={setField("address")} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label htmlFor="city" style={labelStyle}>CITY</label>
                <input id="city" required autoComplete="address-level2" style={inputStyle} value={formData.city} onChange={setField("city")} />
              </div>
              <div>
                <label htmlFor="zip" style={labelStyle}>PIN CODE</label>
                <input id="zip" required inputMode="numeric" autoComplete="postal-code" maxLength={6} pattern="\d{6}" title="6-digit PIN code" style={inputStyle} value={formData.zip} onChange={setField("zip")} />
              </div>
            </div>

            {message && (
              <div
                role={message.type === "error" ? "alert" : "status"}
                style={{
                  padding: "0.9rem 1.1rem", borderRadius: "12px", fontFamily: "var(--font-fun)", fontSize: "0.95rem", lineHeight: 1.4,
                  color: message.type === "error" ? "#ff8a8a" : "var(--text)",
                  background: message.type === "error" ? "rgba(255,68,68,0.12)" : "rgba(0,184,204,0.12)",
                  border: `1px solid ${message.type === "error" ? "rgba(255,68,68,0.5)" : "rgba(0,184,204,0.5)"}`,
                }}
              >
                {message.text}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              style={{
                background: "var(--lime)", color: "#000", border: "none", padding: "1.2rem",
                borderRadius: "999px", fontFamily: "var(--font-wack)", fontSize: "1.2rem",
                marginTop: "0.5rem", cursor: busy ? "wait" : "pointer", opacity: busy ? 0.7 : 1,
              }}
            >
              {busy ? "OPENING SECURE PAYMENT... ☄️" : `PAY ${inr(total)} NOW`}
            </button>

            <p style={{ textAlign: "center", color: "var(--muted)", fontSize: "0.85rem", fontFamily: "var(--font-fun)" }}>
              🔒 Secure payment by Razorpay · UPI, cards, net banking &amp; wallets
              {testMode && <span style={{ display: "block", color: "var(--orange)", marginTop: "0.3rem" }}>TEST MODE: no real money is charged</span>}
            </p>
          </form>

          {/* Summary */}
          <div style={{ background: "var(--card-bg)", borderRadius: "30px", padding: "2rem", border: "1px solid var(--border)", height: "fit-content" }}>
            <h3 style={{ fontFamily: "var(--font-wack)", color: "var(--sky)", marginBottom: "1.5rem" }}>ORDER SUMMARY</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {cart.map((item) => (
                <div key={item.cartItemId || item.id} style={{ display: "flex", justifyContent: "space-between", gap: "1rem", fontSize: "0.9rem" }}>
                  <span style={{ color: "var(--text)" }}>
                    {item.name} × {item.quantity}
                    {(item.selectedSize || item.selectedColor) && (
                      <span style={{ display: "block", color: "var(--muted)", fontSize: "0.8rem" }}>
                        {[item.selectedColor, item.selectedSize].filter(Boolean).join(" · ")}
                      </span>
                    )}
                  </span>
                  <span style={{ color: "var(--lime)", whiteSpace: "nowrap" }}>{inr(parsePrice(item.price) * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px dashed var(--border)", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: "var(--font-fun)", color: "var(--muted)" }}>Total</span>
              <span style={{ fontFamily: "var(--font-wack)", fontSize: "1.5rem", color: "var(--lime)" }}>{inr(total)}</span>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
