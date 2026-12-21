import { NextResponse } from 'next/server';
import { listMarkets } from '@/lib/prediction/provider';
import { buildGapRows } from '@/lib/prediction/build-rows';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/** Gap rows for desk-embedded Prediction Markets modules. */
export async function GET() {
  try {
    const { markets, live } = await listMarkets({ provider: 'polymarket' });
    const rows = buildGapRows(markets, { seed: true, seedCount: 10 });
    return NextResponse.json({ live, rows, count: rows.length });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'prediction feed failed';
    return NextResponse.json({ error: message, live: false, rows: [] }, { status: 502 });
  }
}
