import { NextResponse } from "next/server";
import { verifyWebhookSignature, webhookConfigured, razorpayConfigured } from "@/app/lib/razorpay";
import { settleOrder } from "@/app/lib/payments";
import { addOrderNote, getOrder, metaValue } from "@/app/lib/woo";
import { META_RZP_ORDER } from "@/app/lib/payments";

// Backup for the browser step: Razorpay tells us a payment succeeded even if the customer closed the
// tab or lost signal right after paying. Set this URL in Razorpay Dashboard > Settings > Webhooks:
//   https://YOUR-DOMAIN/api/razorpay/webhook      events: payment.captured, order.paid, payment.failed
export async function POST(request) {
  if (!razorpayConfigured() || !webhookConfigured()) {
    return NextResponse.json({ error: "Webhook not configured." }, { status: 503 });
  }

  const raw = await request.text(); // must be the exact bytes Razorpay signed
  if (!verifyWebhookSignature(raw, request.headers.get("x-razorpay-signature"))) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  let event;
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const payment = event?.payload?.payment?.entity;
  const rzpOrder = event?.payload?.order?.entity;
  const razorpayOrderId = payment?.order_id || rzpOrder?.id;
  const wooOrderId = payment?.notes?.woo_order_id || rzpOrder?.notes?.woo_order_id;

  // Not one of ours (e.g. a payment from the WordPress plugin): acknowledge so Razorpay stops retrying.
  if (!wooOrderId || !razorpayOrderId) return NextResponse.json({ ok: true, ignored: true });

  try {
    if (event.event === "payment.captured" || event.event === "order.paid") {
      if (!payment?.id) return NextResponse.json({ ok: true, ignored: true });
      const { alreadyPaid } = await settleOrder(wooOrderId, razorpayOrderId, payment.id);
      return NextResponse.json({ ok: true, alreadyPaid });
    }

    if (event.event === "payment.failed") {
      const order = await getOrder(wooOrderId);
      if (metaValue(order, META_RZP_ORDER) === razorpayOrderId) {
        await addOrderNote(wooOrderId, `Razorpay payment attempt failed: ${payment?.error_description || "no reason given"}.`);
      }
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[razorpay/webhook]", event?.event, err.message);
    // Mismatches are permanent: acknowledge. Anything else may be temporary: ask Razorpay to retry.
    const permanent = err.code === "ORDER_MISMATCH" || err.code === "AMOUNT_MISMATCH";
    return NextResponse.json({ error: err.message }, { status: permanent ? 200 : 500 });
  }
}
