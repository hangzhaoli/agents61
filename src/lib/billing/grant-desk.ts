/**
 * Issue desk cookies after payment proof (or ledger-backed login).
 * Generation APIs trust ENTITLEMENT_COOKIE, not the forgeable PLAN_COOKIE.
 */

import { EMAIL_COOKIE, normalizeEmail, PLAN_COOKIE, PLAN_COOKIE_MAX_AGE } from '@/lib/demo-session';
import { TRIAL_COOKIE } from '@/lib/desk-trial';
import { PRED_TRIAL_COOKIE } from '@/lib/prediction/entitlement';
import {
  ENTITLEMENT_COOKIE,
  mintEntitlementToken,
  utcYearMonth,
  verifyEntitlementToken,
  type EntitlementPayload,
} from '@/lib/billing/entitlement-token';
import { isPaidPlan, type PaidPlanId } from '@/lib/tiers';

type CookieSetter = {
  set: (
    name: string,
    value: string,
    options?: {
      path?: string;
      maxAge?: number;
      sameSite?: 'lax' | 'strict' | 'none';
      httpOnly?: boolean;
      secure?: boolean;
    }
  ) => void;
};

export type GrantDeskInput = {
  plan: PaidPlanId;
  email: string;
  maxAge?: number;
  /** Preserve monthly usage when refreshing the same email+month */
  used?: number;
  ym?: string;
};

export function grantPaidDeskCookies(jar: CookieSetter, input: GrantDeskInput): boolean {
  const email = normalizeEmail(input.email);
  if (!isPaidPlan(input.plan) || !email.includes('@')) return false;
  const maxAge = input.maxAge ?? PLAN_COOKIE_MAX_AGE;
  const ym = input.ym ?? utcYearMonth();
  const used = input.used ?? 0;
  const token = mintEntitlementToken({
    plan: input.plan,
    email,
    exp: Math.floor(Date.now() / 1000) + maxAge,
    ym,
    used,
  });

  jar.set(PLAN_COOKIE, input.plan, { path: '/', maxAge, sameSite: 'lax' });
  jar.set(EMAIL_COOKIE, encodeURIComponent(email), { path: '/', maxAge, sameSite: 'lax' });
  jar.set(TRIAL_COOKIE, '', { path: '/', maxAge: 0, sameSite: 'lax' });
  jar.set(PRED_TRIAL_COOKIE, '', { path: '/', maxAge: 0, sameSite: 'lax' });
  if (token) {
    jar.set(ENTITLEMENT_COOKIE, token, {
      path: '/',
      maxAge,
      sameSite: 'lax',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
    });
  }
  return Boolean(token);
}

export function clearEntitlementCookie(jar: CookieSetter): void {
  jar.set(ENTITLEMENT_COOKIE, '', { path: '/', maxAge: 0, sameSite: 'lax' });
}

/** Read + optionally roll the month window on a verified token. */
export function readEntitlementFromJar(
  get: (name: string) => string | undefined
): EntitlementPayload | null {
  const payload = verifyEntitlementToken(get(ENTITLEMENT_COOKIE));
  if (!payload) return null;
  const nowYm = utcYearMonth();
  if (payload.ym !== nowYm) {
    return { ...payload, ym: nowYm, used: 0 };
  }
  return payload;
}
