import { NextResponse } from "next/server";
import { razorpayConfigured, verifyPaymentSignature, RazorpayError } from "@/app/lib/razorpay";
import { settleOrder } from "@/app/lib/payments";
import { WooError } from "@/app/lib/woo";

// Step 3 of paying. Razorpay Checkout calls the browser back with a signed receipt; this checks the
// signature, confirms the payment with Razorpay, and marks the WooCommerce order as paid.
export async function POST(request) {
  if (!razorpayConfigured()) {
    return NextResponse.json({ error: "Online payment isn't set up." }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = body || {};

  if (!orderId || !verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
    return NextResponse.json({ error: "We couldn't verify this payment." }, { status: 400 });
  }

  try {
    const { order, alreadyPaid } = await settleOrder(orderId, razorpay_order_id, razorpay_payment_id);
    return NextResponse.json({ ok: true, alreadyPaid, orderId: order.id, orderNumber: order.number || String(order.id), total: order.total });
  } catch (err) {
    console.error("[checkout/verify]", err.message);
    const status = err instanceof RazorpayError || err instanceof WooError ? err.status : 500;
    return NextResponse.json(
      {
        error:
          "Your payment went through, but we couldn't confirm the order just yet. Don't pay again: we'll finish it automatically, and you'll get an email. Quote order #" +
          orderId +
          " if you need help.",
        retryable: true,
      },
      { status: status >= 400 && status < 600 ? status : 500 }
    );
  }
}
