import { addOrderNote, getOrder, metaValue, updateOrder } from "./woo";
import { capturePayment, fetchPayment, RazorpayError } from "./razorpay";

export const META_RZP_ORDER = "_rzp_order_id";
export const META_RZP_PAYMENT = "_rzp_payment_id";

const PAID_STATUSES = ["processing", "completed", "on-hold", "refunded"];
export const isPaid = (order) => PAID_STATUSES.includes(order?.status);

export const toPaise = (rupees) => Math.round(parseFloat(rupees) * 100);

// Confirms with Razorpay that this payment really belongs to this order and was for the right amount,
// captures it if the account is set to manual capture, then marks the WooCommerce order as paid.
// Used by both the browser verify step and the webhook, so a customer who closes the tab right after
// paying still ends up with a paid order. Safe to call more than once for the same payment.
export async function settleOrder(wooOrderId, razorpayOrderId, paymentId) {
  let order = await getOrder(wooOrderId);

  if (metaValue(order, META_RZP_ORDER) !== razorpayOrderId) {
    throw new RazorpayError("This payment does not belong to this order.", 400, "ORDER_MISMATCH");
  }
  if (isPaid(order)) return { order, alreadyPaid: true };

  let payment = await fetchPayment(paymentId);
  const expected = toPaise(order.total);

  if (payment.order_id !== razorpayOrderId || payment.amount !== expected || payment.currency !== "INR") {
    throw new RazorpayError("Payment details do not match the order.", 400, "AMOUNT_MISMATCH");
  }
  if (payment.status === "authorized") payment = await capturePayment(paymentId, expected);
  if (payment.status !== "captured") {
    throw new RazorpayError(`Payment is not complete (status: ${payment.status}).`, 402, "NOT_CAPTURED");
  }

  order = await updateOrder(wooOrderId, {
    status: "processing",
    set_paid: true,
    transaction_id: paymentId,
    payment_method_title: payment.method ? `Razorpay (${payment.method})` : "Razorpay",
    meta_data: [{ key: META_RZP_PAYMENT, value: paymentId }],
  });
  await addOrderNote(wooOrderId, `Razorpay payment ${paymentId} captured (₹${order.total}).`);
  return { order, alreadyPaid: false };
}
