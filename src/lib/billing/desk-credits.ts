/**
 * Server-side compute credit wallet.
 * Unpaid desks spend starter + purchased credits instead of a one-shot free task.
 */

import { EMAIL_COOKIE, isDemoEmail, normalizeEmail } from '@/lib/demo-session';
import { supabaseAdmin } from '@/lib/supabase/admin';
import {
  CREDITS_FORBIDDEN,
  STARTER_CREDITS,
  creditsForUsage,
  estimateConveneCredits,
  monthlyIncludedCredits,
  type TokenUsage,
} from '@/lib/billing/credit-pricing';
import { utcYearMonth } from '@/lib/billing/entitlement-token';

export { CREDITS_FORBIDDEN, estimateConveneCredits };

export type CreditBalance = {
  email: string;
  balance: number;
  starterGranted: boolean;
};

type LedgerRow = { credits: number; kind: string };

function emailOf(raw: string | null | undefined): string {
  if (!raw) return '';
  try {
    return normalizeEmail(decodeURIComponent(raw));
  } catch {
    return normalizeEmail(raw);
  }
}

export function creditEmailFromJar(get: (name: string) => string | undefined): string {
  return emailOf(get(EMAIL_COOKIE));
}

async function sumLedger(email: string): Promise<{ balance: number; starterGranted: boolean }> {
  const db = supabaseAdmin();
  if (!db) return { balance: 0, starterGranted: false };
  const { data, error } = await db
    .from('desk_compute_ledger')
    .select('credits, kind')
    .eq('buyer_email', email)
    .limit(2000);
  if (error || !data) {
    console.error('[desk-credits] sum failed', error?.message);
    return { balance: 0, starterGranted: false };
  }
  let balance = 0;
  let starterGranted = false;
  for (const row of data as LedgerRow[]) {
    balance += row.credits;
    if (row.kind === 'grant_starter') starterGranted = true;
  }
  return { balance, starterGranted };
}

async function insertLedger(
  email: string,
  kind: string,
  credits: number,
  meta: Record<string, unknown> = {}
): Promise<boolean> {
  const db = supabaseAdmin();
  if (!db) return false;
  const { error } = await db.from('desk_compute_ledger').insert({
    buyer_email: email,
    kind,
    credits,
    meta,
  });
  if (error) {
    console.error('[desk-credits] insert failed', kind, error.message);
    return false;
  }
  return true;
}

/** Ensure starter credits exist for a named email. Idempotent. */
export async function ensureStarterCredits(emailRaw: string): Promise<CreditBalance> {
  const email = emailOf(emailRaw);
  if (!email.includes('@')) {
    return { email, balance: 0, starterGranted: false };
  }
  if (isDemoEmail(email)) {
    return { email, balance: 99_999, starterGranted: true };
  }

  const before = await sumLedger(email);
  if (!before.starterGranted) {
    await insertLedger(email, 'grant_starter', STARTER_CREDITS, {
      note: 'New desk welcome credits',
      listUsd: STARTER_CREDITS * 0.01,
    });
  }
  const after = await sumLedger(email);
  return { email, balance: after.balance, starterGranted: true };
}

export async function creditBalance(emailRaw: string): Promise<CreditBalance> {
  const email = emailOf(emailRaw);
  if (!email.includes('@')) return { email, balance: 0, starterGranted: false };
  if (isDemoEmail(email)) return { email, balance: 99_999, starterGranted: true };
  const sum = await sumLedger(email);
  return { email, balance: sum.balance, starterGranted: sum.starterGranted };
}

/** Grant a purchased pack (or manual top-up). Idempotent when meta.orderId is set. */
export async function grantCreditPack(
  emailRaw: string,
  credits: number,
  meta: Record<string, unknown>
): Promise<CreditBalance | null> {
  const email = emailOf(emailRaw);
  if (!email.includes('@') || credits <= 0) return null;
  const orderId = typeof meta.orderId === 'string' ? meta.orderId.trim() : '';
  const db = supabaseAdmin();
  if (db && orderId) {
    const { data } = await db
      .from('desk_compute_ledger')
      .select('id')
      .eq('buyer_email', email)
      .eq('kind', 'grant_pack')
      .contains('meta', { orderId })
      .limit(1);
    if (data && data.length > 0) return creditBalance(email);
  }
  const ok = await insertLedger(email, 'grant_pack', credits, meta);
  if (!ok) return null;
  return creditBalance(email);
}

/** Soft monthly allotment for paid plans — once per UTC month. */
export async function ensureMonthlyCredits(emailRaw: string, plan: string): Promise<void> {
  const email = emailOf(emailRaw);
  const amount = monthlyIncludedCredits(plan);
  if (!email.includes('@') || amount <= 0) return;
  const db = supabaseAdmin();
  if (!db) return;
  const ym = utcYearMonth();
  const { data } = await db
    .from('desk_compute_ledger')
    .select('id')
    .eq('buyer_email', email)
    .eq('kind', 'grant_monthly')
    .contains('meta', { ym })
    .limit(1);
  if (data && data.length > 0) return;
  await insertLedger(email, 'grant_monthly', amount, { ym, plan });
}

export async function burnCredits(
  emailRaw: string,
  credits: number,
  meta: Record<string, unknown> = {}
): Promise<CreditBalance | null> {
  const email = emailOf(emailRaw);
  if (!email.includes('@') || credits <= 0) return creditBalance(email);
  if (isDemoEmail(email)) {
    return { email, balance: 99_999, starterGranted: true };
  }
  const before = await creditBalance(email);
  if (before.balance < credits) return null;
  const ok = await insertLedger(email, 'burn_run', -credits, meta);
  if (!ok) return null;
  return creditBalance(email);
}

export function creditsFromUsages(
  parts: Array<{ model: string; usage: TokenUsage }>
): number {
  let total = 0;
  for (const part of parts) {
    total += creditsForUsage(part.model, part.usage);
  }
  return Math.max(0, total);
}

/** When token usage is missing, fall back to the pre-flight estimate. */
export function settleRunCredits(opts: {
  estimated: number;
  actualFromUsage: number;
}): number {
  if (opts.actualFromUsage > 0) return Math.max(opts.estimated, opts.actualFromUsage);
  return opts.estimated;
}
