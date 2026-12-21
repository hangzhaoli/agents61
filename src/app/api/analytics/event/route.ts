import { NextResponse } from 'next/server';
import { syncUserEmail } from '@/lib/sync/session';
import { supabaseAdmin } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let body: { name?: unknown; properties?: unknown } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 64) : '';
  if (!name || !/^[a-z0-9_.:-]+$/i.test(name)) return NextResponse.json({ ok: false }, { status: 400 });
  const properties = body.properties && typeof body.properties === 'object' && !Array.isArray(body.properties)
    ? Object.fromEntries(Object.entries(body.properties as Record<string, unknown>).filter(([, value]) => ['string', 'number', 'boolean'].includes(typeof value)).slice(0, 20))
    : {};
  const db = supabaseAdmin();
  if (!db) return NextResponse.json({ ok: false, stored: false }, { status: 202 });
  const email = await syncUserEmail();
  const { error } = await db.from('desk_product_events').insert({
    event_name: name,
    user_email: email,
    properties,
    path: request.headers.get('referer') ?? null,
    user_agent: request.headers.get('user-agent')?.slice(0, 300) ?? null,
  });
  // Missing analytics migration should never break the product.
  if (error) return NextResponse.json({ ok: false, stored: false }, { status: 202 });
  return NextResponse.json({ ok: true, stored: true }, { status: 202 });
}
