/**
 * One unpaid task, then a hard lock until a paid desk is confirmed.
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

export const TRIAL_COOKIE = 'agents61_free_task_v1';
export const TRIAL_STORAGE_KEY = 'agents61_free_task_v1';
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

/** Emails that already spent the one free desk task. A legacy "1" does not lock a named account. */
export function parseTrialMarks(raw: string | null | undefined): string[] {
  if (!raw || raw === '1') return [];
  const seen = new Set<string>();
  for (const part of raw.split(',')) {
    const email = emailOf(part);
    if (email.includes('@')) seen.add(email);
  }
  return [...seen];
}

export function trialUsedBy(raw: string | null | undefined, emailRaw: string | null | undefined): boolean {
  const email = emailOf(emailRaw);
  if (email.includes('@')) return parseTrialMarks(raw).includes(email);
  return raw === '1';
}

export function mergeTrialMark(raw: string | null | undefined, emailRaw: string | null | undefined): string {
  const email = emailOf(emailRaw);
  if (!email.includes('@')) return raw && raw !== '1' ? raw : '1';
  const marks = parseTrialMarks(raw);
  if (!marks.includes(email)) marks.push(email);
  return marks.slice(-16).map((item) => encodeURIComponent(item)).join(',');
}

function currentEmail(): string {
  return emailOf(readClientCookie(EMAIL_COOKIE));
}

export const TRIAL_FORBIDDEN = {
  error: 'Free task used. Unlock Analyst to ask the masters again.',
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

export function persistTrialUsed(): void {
  const email = currentEmail();
  const prev = readClientCookie(TRIAL_COOKIE);
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(TRIAL_STORAGE_KEY);
  } catch {
    stored = null;
  }
  const marks = new Set([...parseTrialMarks(prev), ...parseTrialMarks(stored)]);
  if (email.includes('@')) marks.add(email);
  const value = email.includes('@')
    ? [...marks].slice(-16).map((item) => encodeURIComponent(item)).join(',')
    : '1';
  writeClientCookie(TRIAL_COOKIE, value, TRIAL_COOKIE_MAX_AGE);
  try {
    localStorage.setItem(TRIAL_STORAGE_KEY, value);
  } catch {
    /* private mode */
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(TRIAL_EVENT));
  }
}

export function clearTrialUsed(): void {
  const email = currentEmail();
  const prev = readClientCookie(TRIAL_COOKIE);
  const marks = parseTrialMarks(prev).filter((item) => item !== email);
  const value = marks.map((item) => encodeURIComponent(item)).join(',');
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
