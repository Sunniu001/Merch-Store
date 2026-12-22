import { NextResponse } from 'next/server';

export async function GET(request) {
  const storeUrl = process.env.WC_STORE_URL;
  const consumerKey = process.env.WC_CONSUMER_KEY;
  const consumerSecret = process.env.WC_CONSUMER_SECRET;

  if (!storeUrl || !consumerKey || !consumerSecret) {
    return NextResponse.json({ error: 'Missing WooCommerce credentials' }, { status: 500 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json({
        authenticated: false,
        message: 'No customer session active.',
        customer: null,
      });
    }

    const url = `${storeUrl}/wp-json/wc/v3/customers?email=${encodeURIComponent(email)}&consumer_key=${consumerKey}&consumer_secret=${consumerSecret}`;
    const res = await fetch(url, { cache: 'no-store' });

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch customer record' }, { status: res.status });
    }

    const list = await res.json();
    const customer = Array.isArray(list) ? list[0] : null;

    if (!customer) {
      return NextResponse.json({ authenticated: false, customer: null });
    }

    return NextResponse.json({
      authenticated: true,
      customer: {
        id: customer.id,
        firstName: customer.first_name || '',
        lastName: customer.last_name || '',
        email: customer.email || '',
        username: customer.username || '',
        billing: customer.billing || {},
        shipping: customer.shipping || {},
        avatarUrl: customer.avatar_url || null,
      },
    });
  } catch (error) {
    console.error('Customer GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch customer' }, { status: 500 });
  }
}

export async function PATCH(request) {
  const storeUrl = process.env.WC_STORE_URL;
  const consumerKey = process.env.WC_CONSUMER_KEY;
  const consumerSecret = process.env.WC_CONSUMER_SECRET;

  if (!storeUrl || !consumerKey || !consumerSecret) {
    return NextResponse.json({ error: 'Missing WooCommerce credentials' }, { status: 500 });
  }

  try {
    const body = await request.json();
    const { id, firstName, lastName, billing, shipping } = body || {};

    if (!id) {
      return NextResponse.json({ error: 'Customer ID is required' }, { status: 400 });
    }

    const payload = {};
    if (firstName !== undefined) payload.first_name = firstName;
    if (lastName !== undefined) payload.last_name = lastName;
    if (billing !== undefined) payload.billing = billing;
    if (shipping !== undefined) payload.shipping = shipping;

    const url = `${storeUrl}/wp-json/wc/v3/customers/${encodeURIComponent(id)}?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}`;
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to update customer profile' }, { status: res.status });
    }

    const updated = await res.json();
    return NextResponse.json({
      customer: {
        id: updated.id,
        firstName: updated.first_name || '',
        lastName: updated.last_name || '',
        email: updated.email || '',
        billing: updated.billing || {},
        shipping: updated.shipping || {},
      },
    });
  } catch (error) {
    console.error('Customer PATCH error:', error);
    return NextResponse.json({ error: 'Failed to update customer' }, { status: 500 });
  }
}
