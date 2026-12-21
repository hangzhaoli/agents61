import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { grantPaidDeskCookies } from '@/lib/billing/grant-desk';
import { readIntent, skuToPlan, usdtChain, verifyIncomingUsdt } from '@/lib/usdt-billing';

export async function POST(request: Request) {
  let body: { token?: string; txid?: string } = {};
  try {
    body = (await request.json()) as { token?: string; txid?: string };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const intent = body.token ? readIntent(body.token) : null;
  if (!intent) {
    return NextResponse.json({ error: 'Invoice expired. Generate a new QR.' }, { status: 400 });
  }

  if (usdtChain() !== 'trc20') {
    return NextResponse.json(
      { error: 'Auto-unlock is wired for USDT-TRC20 only. Switch USDT_CHAIN=trc20.' },
      { status: 400 }
    );
  }

  const check = await verifyIncomingUsdt({ txid: body.txid ?? '', expectedAmount: intent.amount });
  if (!check.ok) {
    return NextResponse.json({ error: check.error }, { status: 400 });
  }

  const plan = skuToPlan(intent.sku);
  const jar = await cookies();
  if (!grantPaidDeskCookies(jar, { plan, email: intent.email })) {
    return NextResponse.json(
      {
        error:
          'Payment verified but entitlement signing is not configured. Set DESK_ENTITLEMENT_SECRET and retry Confirm.',
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    ok: true,
    plan,
    email: intent.email,
    sku: intent.sku,
  });
}
