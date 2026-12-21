import { NextResponse } from 'next/server';
import { getAdminIdentity } from '@/lib/admin/access';
import { getAdminSnapshot } from '@/lib/admin/snapshot';

export const dynamic = 'force-dynamic';

export async function GET() {
  const identity = await getAdminIdentity();
  if (!identity.email) return NextResponse.json({ error: 'Sign in required.' }, { status: 401 });
  if (!identity.allowed) return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  return NextResponse.json(await getAdminSnapshot(), { headers: { 'Cache-Control': 'no-store' } });
}
