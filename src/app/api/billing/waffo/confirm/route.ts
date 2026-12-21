import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { grantPaidDeskCookies } from '@/lib/billing/grant-desk';
import { EMAIL_COOKIE, normalizeEmail, PLAN_COOKIE_MAX_AGE } from '@/lib/demo-session';
import {
  findPaidWaffoSeatGraphQL,
  parseWaffoSku,
  skuToPlan,
  waffoClient,
  waffoConfigured,
  waffoTestUnlock,
} from '@/lib/waffo';
import { findPaidWaffoSeatLedger } from '@/lib/billing/waffo-ledger';
import { extraCreditBalance } from '@/lib/billing/extra-credits';
import { creditBalance } from '@/lib/billing/desk-credits';
import { findPaidWaffoExtraGraphQL, parseWaffoExtraSku } from '@/lib/waffo-extras';
import {
  creditPackBySku,
  findPaidWaffoCreditLedger,
  fulfillCreditPackPurchase,
  parseWaffoCreditSku,
} from '@/lib/waffo-credits';

export async function POST(request: Request) {
  if (!waffoClient()) {
    return NextResponse.json(
      { error: 'Waffo credentials are missing on this server.' },
      { status: 503 }
    );
  }

  let body: { email?: string; sku?: string } = {};
  try {
    body = (await request.json()) as { email?: string; sku?: string };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const email = normalizeEmail(body.email ?? '');
  if (!email.includes('@')) {
    return NextResponse.json({ error: 'Need the email you used at checkout.' }, { status: 400 });
  }

  const creditSku = parseWaffoCreditSku(body.sku);
  if (creditSku) {
    const paid = await findPaidWaffoCreditLedger({
      email,
      sku: creditSku,
      allowTest: waffoTestUnlock(),
    });
    if (!paid) {
      return NextResponse.json(
        {
          error:
            'No paid credit pack for that email yet. Card approval can take a few seconds — wait, then try again.',
        },
        { status: 404 }
      );
    }
    const pack = creditPackBySku(creditSku);
    const fulfilled = await fulfillCreditPackPurchase({
      email,
      sku: creditSku,
      orderId: paid.orderId,
    });
    if (!fulfilled) {
      return NextResponse.json(
        {
          error:
            'Payment found but credits could not be granted. Check SUPABASE_SERVICE_ROLE_KEY and the compute ledger migration.',
        },
        { status: 503 }
      );
    }
    const jar = await cookies();
    jar.set(EMAIL_COOKIE, encodeURIComponent(email), {
      path: '/',
      maxAge: PLAN_COOKIE_MAX_AGE,
      sameSite: 'lax',
    });
    const wallet = await creditBalance(email);
    return NextResponse.json({
      ok: true,
      kind: 'credits',
      sku: creditSku,
      email,
      credits: pack.credits,
      balance: wallet.balance,
      orderId: paid.orderId,
    });
  }

  const extraSku = parseWaffoExtraSku(body.sku);
  if (extraSku) {
    let balance = await extraCreditBalance(email);
    if (balance.granted <= 0) {
      try {
        const gql = await findPaidWaffoExtraGraphQL({ email, sku: extraSku });
        if (gql) balance = { ...balance, granted: gql.runs, remaining: Math.max(0, gql.runs - balance.used) };
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Could not read Waffo.';
        return NextResponse.json({ error: message }, { status: 400 });
      }
    }
    if (balance.granted <= 0) {
      return NextResponse.json(
        {
          error:
            'No paid extra pack for that email yet. Card approval can take a few seconds — wait, then try again.',
        },
        { status: 404 }
      );
    }
    const jar = await cookies();
    jar.set(EMAIL_COOKIE, encodeURIComponent(balance.email), {
      path: '/',
      maxAge: PLAN_COOKIE_MAX_AGE,
      sameSite: 'lax',
    });
    return NextResponse.json({
      ok: true,
      kind: 'extra',
      sku: extraSku,
      email: balance.email,
      remaining: balance.remaining,
      granted: balance.granted,
    });
  }

  if (!waffoConfigured()) {
    return NextResponse.json(
      { error: 'Waffo product IDs are missing on this server.' },
      { status: 503 }
    );
  }

  const sku = parseWaffoSku(body.sku);

  // 1) Webhook ledger (Supabase) — authoritative once events land.
  let seat = null;
  try {
    seat = await findPaidWaffoSeatLedger({ email, sku, allowTest: waffoTestUnlock() });
  } catch {
    seat = null;
  }

  // 2) GraphQL fallback — exact external-ref proof of payment.
  if (!seat && sku) {
    try {
      seat = await findPaidWaffoSeatGraphQL({ email, sku });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not read Waffo.';
      return NextResponse.json({ error: message }, { status: 400 });
    }
  }

  if (!seat) {
    return NextResponse.json(
      {
        error:
          'No paid Waffo seat for that email yet. Card approval can take a few seconds — wait, then try again.',
      },
      { status: 404 }
    );
  }

  const plan = skuToPlan(seat.sku);
  const jar = await cookies();
  const signed = grantPaidDeskCookies(jar, { plan, email: seat.email });
  if (!signed) {
    return NextResponse.json(
      {
        error:
          'Payment found but the server cannot sign desk entitlement. Set DESK_ENTITLEMENT_SECRET (or SUPABASE_SERVICE_ROLE_KEY) and retry Confirm.',
      },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, plan, email: seat.email, sku: seat.sku });
}
