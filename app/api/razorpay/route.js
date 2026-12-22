import { NextResponse } from 'next/server';

export async function POST(request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return NextResponse.json({ error: 'Missing Razorpay credentials' }, { status: 500 });
  }

  try {
    const body = await request.json();
    const amountInRupees = Number(body.amount);
    const currency = body.currency || 'INR';

    if (!Number.isFinite(amountInRupees) || amountInRupees <= 0) {
      return NextResponse.json({ error: 'Invalid order amount' }, { status: 400 });
    }

    const amountInPaise = Math.round(amountInRupees * 100);
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency,
        receipt: body.receipt || `rcpt_${Date.now()}`,
        notes: body.notes || {},
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Razorpay order creation error:', data);
      return NextResponse.json(
        { error: data?.error?.description || 'Failed to create Razorpay order', details: data },
        { status: response.status }
      );
    }

    return NextResponse.json({
      orderId: data.id,
      amount: data.amount,
      currency: data.currency,
      keyId,
    });
  } catch (error) {
    console.error('Razorpay API error:', error);
    return NextResponse.json({ error: 'Failed to create Razorpay order', message: error.message }, { status: 500 });
  }
}
