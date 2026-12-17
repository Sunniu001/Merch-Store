import { NextResponse } from "next/server";
import { woo, updateOrder, addOrderNote, validateCheckout, buildOrderBody, WooError } from "@/app/lib/woo";
import { createRazorpayOrder, keyId, razorpayConfigured, razorpayMode, RazorpayError } from "@/app/lib/razorpay";
import { META_RZP_ORDER, toPaise } from "@/app/lib/payments";

// Step 1 of paying. Creates the (unpaid) WooCommerce order, then a Razorpay order for exactly that
// total. The amount is taken from WooCommerce, never from the browser.
export async function POST(request) {
  if (!razorpayConfigured()) {
    return NextResponse.json(
      { error: "Online payment isn't set up yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to the server environment." },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const input = validateCheckout(body);
  if (input.errors.length) {
    return NextResponse.json({ error: input.errors[0], errors: input.errors }, { status: 400 });
  }

  let order;
  try {
    order = await woo("/orders", { method: "POST", body: buildOrderBody(input) });
  } catch (err) {
    console.error("[checkout/create] WooCommerce order failed:", err.message, err.details);
    const status = err instanceof WooError && err.status < 500 ? 400 : 502;
    return NextResponse.json({ error: "We couldn't create your order. Please check your cart and try again." }, { status });
  }

  const amountPaise = toPaise(order.total);
  if (!Number.isFinite(amountPaise) || amountPaise < 100) {
    await updateOrder(order.id, { status: "cancelled" }).catch(() => {});
    return NextResponse.json({ error: "This order has no payable amount. Please refresh and try again." }, { status: 400 });
  }

  try {
    const rzpOrder = await createRazorpayOrder({
      amountPaise,
      receipt: `wc-${order.id}`,
      notes: { woo_order_id: String(order.id) },
    });

    await updateOrder(order.id, { meta_data: [{ key: META_RZP_ORDER, value: rzpOrder.id }] });
    await addOrderNote(order.id, `Razorpay order ${rzpOrder.id} created. Waiting for payment.`);

    return NextResponse.json({
      orderId: order.id,
      orderNumber: order.number || String(order.id),
      razorpayOrderId: rzpOrder.id,
      key: keyId(),
      mode: razorpayMode(),
      amount: rzpOrder.amount, // paise
      currency: rzpOrder.currency,
      total: order.total,
    });
  } catch (err) {
    console.error("[checkout/create] Razorpay order failed:", err.message);
    await updateOrder(order.id, { status: "failed" }).catch(() => {});
    await addOrderNote(order.id, `Could not start Razorpay payment: ${err.message}`);

    const authProblem = err instanceof RazorpayError && err.status === 401;
    return NextResponse.json(
      {
        error: authProblem
          ? "Payments are temporarily unavailable (the store's Razorpay keys were rejected). Please contact the store."
          : "We couldn't start the payment. Please try again.",
        // Only the store owner needs this; it never contains a secret.
        hint: authProblem
          ? "Razorpay said 'Authentication failed'. Check RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET: same mode (test or live), copied without spaces, and not regenerated since."
          : undefined,
      },
      { status: authProblem ? 503 : 502 }
    );
  }
}
