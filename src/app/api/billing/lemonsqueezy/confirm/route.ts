import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { grantPaidDeskCookies } from '@/lib/billing/grant-desk';
import { normalizeEmail } from '@/lib/demo-session';
import { findPaidLemonSeat, lemonConfigured, parseLemonSku } from '@/lib/lemon-squeezy';

export async function POST(request: Request) {
  if (!lemonConfigured()) {
    return NextResponse.json(
      { error: 'Lemon Squeezy is not live until API credentials are set.' },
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
  const sku = parseLemonSku(body.sku);
  let seat;
  try {
    seat = await findPaidLemonSeat({ email, sku });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not read Lemon Squeezy.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
  if (!seat) {
    return NextResponse.json(
      { error: 'No paid Lemon Squeezy seat for that email yet. Wait a few seconds after checkout and try again.' },
      { status: 404 }
    );
  }

  const jar = await cookies();
  if (!grantPaidDeskCookies(jar, { plan: seat.plan, email: seat.email })) {
    return NextResponse.json(
      {
        error:
          'Payment found but entitlement signing is not configured. Set DESK_ENTITLEMENT_SECRET and retry Confirm.',
      },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, plan: seat.plan, email: seat.email, sku: seat.sku });
}
