import crypto from "node:crypto";

// Server-only Razorpay helpers. Keys come from environment variables (never sent to the browser,
// except the public Key ID which Razorpay Checkout needs).

export class RazorpayError extends Error {
  constructor(message, status = 502, code = null) {
    super(message);
    this.name = "RazorpayError";
    this.status = status;
    this.code = code;
  }
}

// .trim() because a stray space copied with a key is the most common cause of "Authentication failed".
export const keyId = () => (process.env.RAZORPAY_KEY_ID || "").trim();
const keySecret = () => (process.env.RAZORPAY_KEY_SECRET || "").trim();
const webhookSecret = () => (process.env.RAZORPAY_WEBHOOK_SECRET || "").trim();
const apiBase = () => (process.env.RAZORPAY_API_BASE || "https://api.razorpay.com/v1").replace(/\/+$/, "");

export const razorpayConfigured = () => Boolean(keyId() && keySecret());
export const razorpayMode = () => (keyId().startsWith("rzp_live_") ? "live" : "test");

export async function razorpay(path, { method = "GET", body } = {}) {
  if (!razorpayConfigured()) throw new RazorpayError("Razorpay keys are not configured on the server.", 500, "NOT_CONFIGURED");

  const auth = Buffer.from(`${keyId()}:${keySecret()}`).toString("base64");
  const res = await fetch(`${apiBase()}${path}`, {
    method,
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const description = data?.error?.description || `Razorpay error ${res.status}`;
    throw new RazorpayError(description, res.status === 401 ? 401 : 502, data?.error?.code || null);
  }
  return data;
}

export const createRazorpayOrder = ({ amountPaise, receipt, notes }) =>
  razorpay("/orders", {
    method: "POST",
    body: { amount: amountPaise, currency: "INR", receipt: String(receipt).slice(0, 40), notes },
  });

export const fetchPayment = (id) => razorpay(`/payments/${encodeURIComponent(id)}`);

export const capturePayment = (id, amountPaise) =>
  razorpay(`/payments/${encodeURIComponent(id)}/capture`, { method: "POST", body: { amount: amountPaise, currency: "INR" } });

const safeEqual = (a, b) => {
  const x = Buffer.from(String(a || ""), "utf8");
  const y = Buffer.from(String(b || ""), "utf8");
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

// Signature Razorpay Checkout returns after a successful payment: HMAC_SHA256(order_id|payment_id).
export function verifyPaymentSignature(orderId, paymentId, signature) {
  if (!orderId || !paymentId || !signature || !keySecret()) return false;
  const expected = crypto.createHmac("sha256", keySecret()).update(`${orderId}|${paymentId}`).digest("hex");
  return safeEqual(expected, signature);
}

// Webhook signature: HMAC_SHA256(raw request body) with the webhook secret.
export function verifyWebhookSignature(rawBody, signature) {
  const secret = webhookSecret();
  if (!secret || !signature) return false;
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeEqual(expected, signature);
}

export const webhookConfigured = () => Boolean(webhookSecret());
