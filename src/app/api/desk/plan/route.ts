import { cookies } from 'next/headers';
import { buildDeskPlan } from '@/lib/desk-plan';
import { resolveDeskAccess } from '@/lib/billing/desk-access';
import { GROUP_ORDER, type PipelineGroup } from '@/lib/masters';

function parseGroups(raw: unknown): PipelineGroup[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const allow = new Set(GROUP_ORDER);
  const out = raw.filter((g): g is PipelineGroup => typeof g === 'string' && allow.has(g as PipelineGroup));
  return out.length ? out : null;
}

export async function POST(request: Request) {
  let body: { message?: string; plan?: string; groups?: string[]; seatCap?: number } = {};
  try {
    body = (await request.json()) as {
      message?: string;
      plan?: string;
      groups?: string[];
      seatCap?: number;
    };
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const message = (body.message ?? '').trim();
  if (!message || message.length > 12000) {
    return Response.json({ error: 'Ask the desk in 1–12000 characters (incl. attachments).' }, { status: 400 });
  }

  const jar = await cookies();
  const ent = await resolveDeskAccess(jar);
  if (!ent.canGenerate) {
    return Response.json(ent.forbid ?? { error: 'Desk locked.', code: 'forbidden' }, { status: 403 });
  }

  const plan = ent.skipPaywall ? ent.runPlan : 'analyst';
  const seatCap =
    typeof body.seatCap === 'number' && body.seatCap > 0 ? Math.min(8, Math.floor(body.seatCap)) : null;
  return Response.json(buildDeskPlan(message, plan, { groups: parseGroups(body.groups), seatCap }));
}
