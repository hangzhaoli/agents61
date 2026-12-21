/**
 * Two unpaid runs, then a hard lock until a pack or a paid desk is confirmed.
 * Generation APIs use signed agents61_ent (see billing/desk-access) — not forgeable PLAN_COOKIE.
 * Cookie name is versioned so an older agents61_trial_used flag does not spend this grant.
 */

import {
  EMAIL_COOKIE,
  PLAN_COOKIE,
  isDemoEmail,
  normalizeEmail,
  persistPlanCookie,
  readClientCookie,
  writeClientCookie,
} from '@/lib/demo-session';
import { clearPredTrialUsed } from '@/lib/prediction/entitlement';
import { isPaidPlan, parsePlan, type PaidPlanId, type PlanId } from '@/lib/tiers';

export const FREE_TASK_LIMIT = 2;

/** Extra free runs on top of the public grant. Test accounts only. */
const FREE_RUN_BONUS: Record<string, number> = {
  'lihangzhao2016@gmail.com': 2,
};

export function freeRunLimit(emailRaw: string | null | undefined): number {
  const email = emailOf(emailRaw);
  return FREE_TASK_LIMIT + (FREE_RUN_BONUS[email] ?? 0);
}
export const TRIAL_COOKIE = 'agents61_free_tasks_v2';
export const TRIAL_STORAGE_KEY = 'agents61_free_tasks_v2';
export const TRIAL_EVENT = 'agents61-free-task';
export const TRIAL_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
export const TEASER_BRIEF_COUNT = 3;

function emailOf(raw: string | null | undefined): string {
  if (!raw) return '';
  let value = raw.trim();
  try {
    value = decodeURIComponent(value);
  } catch {
    /* already decoded */
  }
  return normalizeEmail(value);
}

function parseUse(part: string): { email: string; used: number } | null {
  const bits = part.split(':');
  if (bits.length < 2) return null;
  const used = Number(bits.pop());
  let email = bits.join(':');
  try {
    email = decodeURIComponent(email);
  } catch {
    /* already decoded */
  }
  email = emailOf(email);
  if (!email.includes('@') || !Number.isFinite(used)) return null;
  return { email, used: Math.max(0, used) };
}

/** How many free runs this browser/account has already spent. v2 cookie only. */
export function trialUses(raw: string | null | undefined, emailRaw: string | null | undefined): number {
  const email = emailOf(emailRaw);
  if (!email.includes('@')) {
    const n = Number(raw);
    return Number.isFinite(n) ? Math.max(0, n) : 0;
  }
  if (!raw) return 0;
  for (const part of raw.split(',')) {
    const row = parseUse(part);
    if (row?.email === email) return row.used;
  }
  return 0;
}

export function trialUsedBy(raw: string | null | undefined, emailRaw: string | null | undefined): boolean {
  return trialUses(raw, emailRaw) >= freeRunLimit(emailRaw);
}

function writeUses(rows: Map<string, number>): string {
  return [...rows.entries()]
    .slice(-16)
    .map(([email, used]) => `${encodeURIComponent(email)}:${used}`)
    .join(',');
}

function rowsFrom(raw: string | null | undefined): Map<string, number> {
  const rows = new Map<string, number>();
  if (!raw) return rows;
  for (const part of raw.split(',')) {
    const row = parseUse(part);
    if (row) rows.set(row.email, row.used);
  }
  return rows;
}

/** Record one completed free run. Does not lock a failed request. */
export function mergeTrialMark(raw: string | null | undefined, emailRaw: string | null | undefined): string {
  const email = emailOf(emailRaw);
  if (!email.includes('@')) {
    return String(Math.min(freeRunLimit(null), trialUses(raw, null) + 1));
  }
  const rows = rowsFrom(raw);
  rows.set(email, Math.min(freeRunLimit(email), (rows.get(email) ?? 0) + 1));
  return writeUses(rows);
}

/** UI lock after the server says the free runs are gone. */
export function exhaustTrialMark(raw: string | null | undefined, emailRaw: string | null | undefined): string {
  const email = emailOf(emailRaw);
  if (!email.includes('@')) return String(freeRunLimit(null));
  const rows = rowsFrom(raw);
  rows.set(email, freeRunLimit(email));
  return writeUses(rows);
}

function currentEmail(): string {
  return emailOf(readClientCookie(EMAIL_COOKIE));
}

export const TRIAL_FORBIDDEN = {
  error: 'Credits or free grant used. Top up compute credits or unlock Analyst.',
  code: 'trial_used' as const,
};

export type DeskEntitlement = {
  skipPaywall: boolean;
  trialUsed: boolean;
  canGenerate: boolean;
  /** Seating for this run. Unpaid trial uses Analyst 16 so there is something to lock. */
  runPlan: PlanId;
};

export function evaluateEntitlement(input: {
  planRaw?: string | null;
  emailRaw?: string | null;
  trialRaw?: string | null;
}): DeskEntitlement {
  const email = emailOf(input.emailRaw);
  const demo = Boolean(email) && isDemoEmail(email);
  const paid = isPaidPlan(input.planRaw);
  const skipPaywall = paid || demo;
  const trialUsed = trialUsedBy(input.trialRaw, email);
  return {
    skipPaywall,
    trialUsed,
    canGenerate: skipPaywall || !trialUsed,
    runPlan: paid ? parsePlan(input.planRaw) : 'analyst',
  };
}

export function entitlementFromJar(get: (name: string) => string | undefined): DeskEntitlement {
  return evaluateEntitlement({
    planRaw: get(PLAN_COOKIE),
    emailRaw: get(EMAIL_COOKIE),
    trialRaw: get(TRIAL_COOKIE),
  });
}

export function readTrialUsedFor(email?: string | null): boolean {
  const who = emailOf(email || currentEmail());
  const cookie = readClientCookie(TRIAL_COOKIE);
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(TRIAL_STORAGE_KEY);
  } catch {
    stored = null;
  }
  if (who.includes('@')) return trialUsedBy(cookie, who) || trialUsedBy(stored, who);
  return trialUsedBy(cookie, null) || trialUsedBy(stored, null);
}

export function readTrialUsed(): boolean {
  return readTrialUsedFor(currentEmail());
}

function rememberTrial(value: string): void {
  if (value) writeClientCookie(TRIAL_COOKIE, value, TRIAL_COOKIE_MAX_AGE);
  else writeClientCookie(TRIAL_COOKIE, '', 0);
  try {
    if (value) localStorage.setItem(TRIAL_STORAGE_KEY, value);
    else localStorage.removeItem(TRIAL_STORAGE_KEY);
  } catch {
    /* private mode */
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(TRIAL_EVENT));
  }
}

/** Copy the server cookie after a finished run. Does not add another use. */
export function mirrorTrialCookie(): void {
  const cookie = readClientCookie(TRIAL_COOKIE) ?? '';
  rememberTrial(cookie);
}

/** Lock the desk after the server refuses another free run. */
export function persistTrialUsed(): void {
  const email = currentEmail();
  const prev = readClientCookie(TRIAL_COOKIE);
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(TRIAL_STORAGE_KEY);
  } catch {
    stored = null;
  }
  const base = trialUses(prev, email) >= trialUses(stored, email) ? prev : stored;
  rememberTrial(exhaustTrialMark(base, email));
}

export function clearTrialUsed(): void {
  const email = currentEmail();
  const prev = readClientCookie(TRIAL_COOKIE);
  if (!email.includes('@')) {
    rememberTrial('');
    return;
  }
  const rows = rowsFrom(prev);
  rows.delete(email);
  rememberTrial(writeUses(rows));
}

export function unlockPaidDesk(plan: PaidPlanId): void {
  persistPlanCookie(plan);
  clearTrialUsed();
  clearPredTrialUsed();
}

export const TRIAL_COOKIE_SET = {
  name: TRIAL_COOKIE,
  value: '1',
  options: {
    path: '/',
    maxAge: TRIAL_COOKIE_MAX_AGE,
    sameSite: 'lax' as const,
  },
};
