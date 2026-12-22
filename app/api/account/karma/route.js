import { NextResponse } from 'next/server';
import {
  KARMA_CONFIG,
  EVOLUTION_LEVELS,
  VALID_TRANSACTION_TYPES,
  computeKarmaStats,
  computeEvolutionState,
  computeEnvironmentalImpact,
} from '../../../lib/karma';

/**
 * Server-side Karma Ledger API.
 *
 * Architecture note:
 * When a WooCommerce customer ID is provided and authenticated, transactions
 * are persisted in the customer's private `_hack_karma_ledger` WooCommerce meta.
 * Without an authenticated WooCommerce customer session, the API returns an empty
 * authoritative ledger with configuration status clearly flagged so no fake
 * customer balances are ever persisted or exposed in production.
 */
async function fetchCustomerLedger(customerId) {
  const storeUrl = process.env.WC_STORE_URL;
  const consumerKey = process.env.WC_CONSUMER_KEY;
  const consumerSecret = process.env.WC_CONSUMER_SECRET;

  if (!storeUrl || !consumerKey || !consumerSecret || !customerId) {
    return { transactions: [], source: 'unauthenticated_session' };
  }

  try {
    const url = `${storeUrl}/wp-json/wc/v3/customers/${encodeURIComponent(customerId)}?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      return { transactions: [], source: 'woocommerce_unavailable' };
    }
    const customer = await res.json();
    const meta = (customer.meta_data || []).find((m) => m.key === '_hack_karma_ledger');
    const parsed = Array.isArray(meta?.value) ? meta.value : [];
    return { transactions: parsed, source: 'woocommerce_customer_meta' };
  } catch {
    return { transactions: [], source: 'woocommerce_error' };
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const customerId = searchParams.get('customerId');

    const { transactions, source } = await fetchCustomerLedger(customerId);
    const sorted = [...transactions].sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );

    const stats = computeKarmaStats(sorted);
    const evolution = computeEvolutionState(stats.lifetimeKarma);
    const environmental = computeEnvironmentalImpact(stats.lifetimeKarma);

    return NextResponse.json({
      source,
      config: KARMA_CONFIG,
      stats,
      evolution,
      environmental,
      levels: EVOLUTION_LEVELS,
      transactions: sorted,
    });
  } catch (error) {
    console.error('Karma API GET error:', error);
    return NextResponse.json({ error: 'Failed to load Karma ledger' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { customerId, type, amount, orderId, description } = body || {};

    if (!customerId) {
      return NextResponse.json(
        { error: 'Authenticated customer ID is required for Karma ledger updates.' },
        { status: 401 }
      );
    }

    if (!VALID_TRANSACTION_TYPES.includes(type)) {
      return NextResponse.json({ error: 'Invalid transaction type.' }, { status: 400 });
    }

    // Enforce pending configuration guards
    if (type === 'purchase_reward' && !KARMA_CONFIG.earningEnabled) {
      return NextResponse.json(
        { error: 'Karma purchase earning rate is pending configuration and currently disabled.' },
        { status: 403 }
      );
    }
    if (type === 'redemption' && !KARMA_CONFIG.redemptionEnabled) {
      return NextResponse.json(
        { error: 'Karma redemption conversion rate is pending configuration and currently disabled.' },
        { status: 403 }
      );
    }

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount === 0) {
      return NextResponse.json({ error: 'Invalid Karma amount.' }, { status: 400 });
    }

    const { transactions } = await fetchCustomerLedger(customerId);

    // Idempotency guard: prevent duplicate purchase rewards for the same orderId
    if (type === 'purchase_reward' && orderId) {
      const duplicate = transactions.find(
        (tx) => tx.type === 'purchase_reward' && String(tx.orderId) === String(orderId)
      );
      if (duplicate) {
        return NextResponse.json(
          { error: 'Purchase reward already recorded for this order.', transaction: duplicate },
          { status: 409 }
        );
      }
    }

    // Prevent negative available balance on redemption
    if (type === 'redemption') {
      const currentStats = computeKarmaStats(transactions);
      if (Math.abs(numericAmount) > currentStats.availableKarma) {
        return NextResponse.json(
          { error: 'Insufficient available Karma balance.' },
          { status: 400 }
        );
      }
    }

    const newTx = {
      id: `krm_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      customerId: String(customerId),
      type,
      amount: type === 'redemption' || type === 'refund_reversal' ? -Math.abs(numericAmount) : numericAmount,
      status: type === 'redemption' ? 'redeemed' : 'credited',
      orderId: orderId ? String(orderId) : null,
      description: description || type.replace(/_/g, ' '),
      createdAt: new Date().toISOString(),
    };

    const updatedLedger = [newTx, ...transactions];

    // Persist back to WooCommerce customer meta_data server-side
    const storeUrl = process.env.WC_STORE_URL;
    const consumerKey = process.env.WC_CONSUMER_KEY;
    const consumerSecret = process.env.WC_CONSUMER_SECRET;

    const updateUrl = `${storeUrl}/wp-json/wc/v3/customers/${encodeURIComponent(customerId)}?consumer_key=${consumerKey}&consumer_secret=${consumerSecret}`;
    const wcRes = await fetch(updateUrl, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        meta_data: [{ key: '_hack_karma_ledger', value: updatedLedger }],
      }),
    });

    if (!wcRes.ok) {
      return NextResponse.json({ error: 'Failed to persist Karma transaction to WooCommerce.' }, { status: 502 });
    }

    return NextResponse.json({
      transaction: newTx,
      stats: computeKarmaStats(updatedLedger),
      evolution: computeEvolutionState(computeKarmaStats(updatedLedger).lifetimeKarma),
      environmental: computeEnvironmentalImpact(computeKarmaStats(updatedLedger).lifetimeKarma),
    });
  } catch (error) {
    console.error('Karma API POST error:', error);
    return NextResponse.json({ error: 'Failed to record Karma transaction.' }, { status: 500 });
  }
}
