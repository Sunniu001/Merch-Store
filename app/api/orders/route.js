import { NextResponse } from 'next/server';
import crypto from 'crypto';

function verifyRazorpaySignature({ razorpay_order_id, razorpay_payment_id, razorpay_signature }, keySecret) {
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !keySecret) {
    return false;
  }
  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(razorpay_signature, 'utf8');

  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export async function POST(request) {
  const storeUrl = process.env.WC_STORE_URL;
  const consumerKey = process.env.WC_CONSUMER_KEY;
  const consumerSecret = process.env.WC_CONSUMER_SECRET;
  const razorpaySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!storeUrl || !consumerKey || !consumerSecret) {
    return NextResponse.json({ error: 'Missing WooCommerce credentials' }, { status: 500 });
  }

  try {
    const body = await request.json();
    const { billing, line_items, razorpay } = body;

    // Verify Razorpay payment signature before placing the order
    const isPaymentValid = verifyRazorpaySignature(razorpay || {}, razorpaySecret);
    if (!isPaymentValid) {
      return NextResponse.json({ error: 'Invalid or missing Razorpay payment signature' }, { status: 400 });
    }

    const physicalItems = (line_items || []).filter(
      (item) => !item.isHouseSubscription && Number.isFinite(Number(item.id))
    );
    const subItems = (line_items || []).filter((item) => item.isHouseSubscription);

    // If order only contains virtual House Subscriptions, confirm locally
    if (physicalItems.length === 0 && subItems.length > 0) {
      return NextResponse.json({
        id: `SUB-${Date.now()}`,
        status: 'completed',
        payment_id: razorpay.razorpay_payment_id,
        subscriptions: subItems.map((s) => s.house),
      });
    }

    // WooCommerce REST API endpoint for orders
    const url = `${storeUrl}/wp-json/wc/v3/orders?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        payment_method: 'razorpay',
        payment_method_title: 'Razorpay',
        set_paid: true,
        transaction_id: razorpay.razorpay_payment_id,
        billing: billing,
        shipping: billing,
        meta_data: [
          { key: 'razorpay_order_id', value: razorpay.razorpay_order_id },
          { key: 'razorpay_payment_id', value: razorpay.razorpay_payment_id },
        ],
        line_items: physicalItems.map((item) => ({
          product_id: Number(item.id),
          ...(item.variationId ? { variation_id: Number(item.variationId) } : {}),
          quantity: item.quantity,
          meta_data: [
            ...(item.selectedColor ? [{ key: 'Color', value: item.selectedColor }] : []),
            ...(item.selectedSize ? [{ key: 'Size', value: item.selectedSize }] : []),
          ],
        })),
        ...(subItems.length > 0
          ? {
              fee_lines: subItems.map((s) => ({
                name: s.name || `${s.house} House Annual Membership`,
                total: String(parseFloat(String(s.price || '249').replace(/[^\d.]/g, '')) || 249),
              })),
            }
          : {}),
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json({ error: 'WooCommerce API error', details: errorData }, { status: response.status });
    }

    const orderData = await response.json();
    return NextResponse.json(orderData);
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json({ error: 'Failed to create order', message: error.message }, { status: 500 });
  }
}

export async function GET() {
  const storeUrl = process.env.WC_STORE_URL;
  const consumerKey = process.env.WC_CONSUMER_KEY;
  const consumerSecret = process.env.WC_CONSUMER_SECRET;

  try {
    const url = `${storeUrl}/wp-json/wc/v3/orders?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}`;
    const response = await fetch(url, { cache: 'no-store' });
    const orders = await response.json();
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}
