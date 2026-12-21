import { cookies } from 'next/headers';
import { burnTrialIfNeeded, resolveDeskAccess } from '@/lib/billing/desk-access';
import { parseDeskMode } from '@/lib/desk-mode';
import { parseScreenMarket, runLineupScreen, type ScreenMarket } from '@/lib/lineup-screen';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let body: { slugs?: string[]; market?: string; mode?: string } = {};
  try {
    body = (await request.json()) as { slugs?: string[]; market?: string; mode?: string };
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const slugs = Array.isArray(body.slugs) ? body.slugs.slice(0, 61) : [];
  if (!slugs.length) {
    return Response.json({ error: 'Line up at least one unlocked master.' }, { status: 400 });
  }

  const jar = await cookies();
  const ent = await resolveDeskAccess(jar);
  if (!ent.canGenerate) {
    return Response.json(ent.forbid ?? { error: 'Desk locked.', code: 'forbidden' }, { status: 403 });
  }

  const plan = ent.skipPaywall ? ent.runPlan : 'analyst';
  burnTrialIfNeeded(jar, ent);

  const market: ScreenMarket = parseScreenMarket(body.market);
  const mode = parseDeskMode(body.mode);
  const result = runLineupScreen({ plan, slugs, market, mode });
  if (!result.briefs.length) {
    return Response.json(
      { error: 'Those seats are locked on this desk. Empty seats stay empty.' },
      { status: 400 }
    );
  }

  return Response.json({ plan, ...result });
}
