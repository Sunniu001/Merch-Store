// Server-only helpers for the WooCommerce REST API (the store's order database).

export class WooError extends Error {
  constructor(message, status = 500, details = null) {
    super(message);
    this.name = "WooError";
    this.status = status;
    this.details = details;
  }
}

export async function woo(path, { method = "GET", body } = {}) {
  const base = (process.env.WC_STORE_URL || "").trim().replace(/\/+$/, "");
  const key = (process.env.WC_CONSUMER_KEY || "").trim();
  const secret = (process.env.WC_CONSUMER_SECRET || "").trim();
  if (!base || !key || !secret) throw new WooError("Missing WooCommerce credentials", 500);

  const sep = path.includes("?") ? "&" : "?";
  const url = `${base}/wp-json/wc/v3${path}${sep}consumer_key=${encodeURIComponent(key)}&consumer_secret=${encodeURIComponent(secret)}`;

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new WooError(data?.message || `WooCommerce error ${res.status}`, res.status, data);
  return data;
}

export const getOrder = (id) => woo(`/orders/${encodeURIComponent(id)}`);
export const updateOrder = (id, body) => woo(`/orders/${encodeURIComponent(id)}`, { method: "PUT", body });
export const addOrderNote = (id, note) =>
  woo(`/orders/${encodeURIComponent(id)}/notes`, { method: "POST", body: { note, customer_note: false } }).catch(() => null);

export const metaValue = (order, key) => order?.meta_data?.find((m) => m.key === key)?.value;

// ---------------------------------------------------------------------------------------------
// Checkout input -> WooCommerce order body. The price always comes from WooCommerce itself, never
// from the browser, so a customer can't change what they pay by editing the cart in their browser.
// ---------------------------------------------------------------------------------------------
export const SUBSCRIPTION_PRICE = 299; // matches subPrice in CartContext HOUSE_CONFIG

const clean = (v, max = 200) => String(v ?? "").trim().slice(0, max);

export function validateCheckout(body) {
  const b = body?.billing || {};
  const billing = {
    first_name: clean(b.first_name, 60),
    last_name: clean(b.last_name, 60),
    email: clean(b.email, 120).toLowerCase(),
    phone: clean(b.phone, 20).replace(/[^\d+]/g, ""),
    address_1: clean(b.address_1, 200),
    city: clean(b.city, 80),
    state: clean(b.state, 60),
    postcode: clean(b.postcode, 12),
    country: "IN",
  };

  const errors = [];
  if (!billing.first_name) errors.push("First name is required.");
  if (!billing.last_name) errors.push("Last name is required.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billing.email)) errors.push("Enter a valid email address.");
  if (!/^(\+?91)?[6-9]\d{9}$/.test(billing.phone.replace(/^0/, ""))) errors.push("Enter a valid 10-digit mobile number.");
  if (!billing.address_1) errors.push("Street address is required.");
  if (!billing.city) errors.push("City is required.");
  if (!/^\d{6}$/.test(billing.postcode)) errors.push("Enter a valid 6-digit PIN code.");

  const raw = Array.isArray(body?.line_items) ? body.line_items : [];
  if (raw.length === 0 || raw.length > 50) errors.push("Your cart is empty.");

  const physical = [];
  const subscriptions = [];
  for (const item of raw) {
    const quantity = Math.min(Math.max(parseInt(item?.quantity, 10) || 1, 1), 20);
    if (item?.isHouseSubscription) {
      subscriptions.push({ house: clean(item.house, 20).toUpperCase(), name: clean(item.name, 120) });
    } else if (Number.isInteger(Number(item?.id)) && Number(item.id) > 0) {
      physical.push({
        product_id: Number(item.id),
        ...(item.variationId ? { variation_id: Number(item.variationId) } : {}),
        quantity,
        meta_data: [
          ...(item.selectedColor ? [{ key: "Color", value: clean(item.selectedColor, 40) }] : []),
          ...(item.selectedSize ? [{ key: "Size", value: clean(item.selectedSize, 40) }] : []),
        ],
      });
    } else {
      errors.push("One of the items in your cart is no longer available.");
    }
  }

  return { errors, billing, physical, subscriptions };
}

export function buildOrderBody({ billing, physical, subscriptions }) {
  return {
    status: "pending",
    payment_method: "razorpay",
    payment_method_title: "Razorpay",
    set_paid: false,
    billing,
    shipping: {
      first_name: billing.first_name,
      last_name: billing.last_name,
      address_1: billing.address_1,
      city: billing.city,
      state: billing.state,
      postcode: billing.postcode,
      country: billing.country,
    },
    line_items: physical,
    ...(subscriptions.length
      ? {
          fee_lines: subscriptions.map((s) => ({
            name: s.name || `${s.house} House Subscription`,
            total: String(SUBSCRIPTION_PRICE),
            tax_status: "none",
          })),
        }
      : {}),
  };
}
