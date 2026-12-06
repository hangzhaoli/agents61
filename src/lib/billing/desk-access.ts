/**
 * Server-side desk generation gate: signed entitlement + monthly report quota.
 * Unsigned PLAN_COOKIE is never enough for paid access.
 */

import { resolveDeskPlan } from '@/lib/auth/seat';
import {
  ENTITLEMENT_COOKIE,
  entitlementSigningReady,
  mintEntitlementToken,
  utcYearMonth,
} from '@/lib/billing/entitlement-token';
import { grantPaidDeskCookies, readEntitlementFromJar } from '@/lib/billing/grant-desk';
import { EMAIL_COOKIE, isDemoEmail, normalizeEmail, PLAN_COOKIE, PLAN_COOKIE_MAX_AGE } from '@/lib/demo-session';
import {
  evaluateEntitlement,
  mergeTrialMark,
  TRIAL_COOKIE,
  TRIAL_COOKIE_SET,
  TRIAL_FORBIDDEN,
  type DeskEntitlement,
} from '@/lib/desk-trial';
import { isPaidPlan, reportLimitForPlan, type PlanId } from '@/lib/tiers';

export const QUOTA_FORBIDDEN = {
  error: 'Monthly report quota used. Upgrade the desk or wait until next month.',
  code: 'quota_exceeded' as const,
};

export const ENTITLEMENT_REQUIRED = {
  error:
    'Confirm a paid desk (checkout → Confirm) or sign in. A plan cookie alone no longer unlocks generation.',
  code: 'entitlement_required' as const,
};

type Jar = {
  get: (name: string) => { value: string } | undefined;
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

function emailFromJar(jar: Jar): string {
  const raw = jar.get(EMAIL_COOKIE)?.value;
  if (!raw) return '';
  try {
    return normalizeEmail(decodeURIComponent(raw));
  } catch {
    return normalizeEmail(raw);
  }
}

export type DeskAccess = DeskEntitlement & {
  email: string;
  quotaLimit: number;
  quotaUsed: number;
  forbid?: typeof TRIAL_FORBIDDEN | typeof QUOTA_FORBIDDEN | typeof ENTITLEMENT_REQUIRED;
};

/**
 * Resolve whether this request may generate. May mint/refresh the signed cookie
 * when the Waffo ledger (or demo) proves a seat.
 */
export async function resolveDeskAccess(jar: Jar): Promise<DeskAccess> {
  const email = emailFromJar(jar);
  const trialRaw = jar.get(TRIAL_COOKIE)?.value;
  const demo = Boolean(email) && isDemoEmail(email);

  const signed = readEntitlementFromJar((name) => jar.get(name)?.value);
  if (signed && (demo || !email || signed.email === email)) {
    const plan = signed.plan;
    const limit = reportLimitForPlan(plan);
    // Persist rolled month (used reset) onto the cookie.
    grantPaidDeskCookies(jar, {
      plan,
      email: signed.email,
      used: signed.used,
      ym: signed.ym,
    });
    if (signed.used >= limit) {
      return {
        skipPaywall: true,
        trialUsed: false,
        canGenerate: false,
        runPlan: plan,
        email: signed.email,
        quotaLimit: limit,
        quotaUsed: signed.used,
        forbid: QUOTA_FORBIDDEN,
      };
    }
    return {
      skipPaywall: true,
      trialUsed: false,
      canGenerate: true,
      runPlan: plan,
      email: signed.email,
      quotaLimit: limit,
      quotaUsed: signed.used,
    };
  }

  if (demo) {
    grantPaidDeskCookies(jar, { plan: 'analyst', email, used: 0 });
    return {
      skipPaywall: true,
      trialUsed: false,
      canGenerate: true,
      runPlan: 'analyst',
      email,
      quotaLimit: reportLimitForPlan('analyst'),
      quotaUsed: 0,
    };
  }

  if (email.includes('@') && entitlementSigningReady()) {
    try {
      const ledgerPlan = await resolveDeskPlan(email);
      if (isPaidPlan(ledgerPlan)) {
        grantPaidDeskCookies(jar, { plan: ledgerPlan, email, used: 0 });
        return {
          skipPaywall: true,
          trialUsed: false,
          canGenerate: true,
          runPlan: ledgerPlan,
          email,
          quotaLimit: reportLimitForPlan(ledgerPlan),
          quotaUsed: 0,
        };
      }
    } catch {
      /* fall through */
    }
  }

  // Forged or stale unpaid plan cookie — ignore for skipPaywall; trial only.
  const trial = evaluateEntitlement({
    planRaw: null,
    emailRaw: jar.get(EMAIL_COOKIE)?.value,
    trialRaw,
  });

  const forgedPaid = isPaidPlan(jar.get(PLAN_COOKIE)?.value);
  if (!trial.canGenerate && forgedPaid && entitlementSigningReady()) {
    return {
      ...trial,
      canGenerate: false,
      email,
      quotaLimit: 0,
      quotaUsed: 0,
      forbid: ENTITLEMENT_REQUIRED,
    };
  }

  return {
    ...trial,
    email,
    quotaLimit: 0,
    quotaUsed: 0,
    forbid: trial.canGenerate ? undefined : TRIAL_FORBIDDEN,
  };
}

/** After a successful paid generation, bump used and re-mint the token. */
export function consumeReportQuota(
  jar: Jar,
  access: { email: string; runPlan: PlanId; quotaUsed: number; skipPaywall: boolean }
): void {
  if (!access.skipPaywall || !isPaidPlan(access.runPlan)) return;
  if (!entitlementSigningReady()) return;
  const used = access.quotaUsed + 1;
  const maxAge = PLAN_COOKIE_MAX_AGE;
  const token = mintEntitlementToken({
    plan: access.runPlan,
    email: access.email,
    exp: Math.floor(Date.now() / 1000) + maxAge,
    ym: utcYearMonth(),
    used,
  });
  if (!token) return;
  jar.set(ENTITLEMENT_COOKIE, token, {
    path: '/',
    maxAge,
    sameSite: 'lax',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
  });
}

export function burnTrialIfNeeded(jar: Jar, access: { skipPaywall: boolean; email?: string }): void {
  if (access.skipPaywall) return;
  const prev = jar.get(TRIAL_COOKIE)?.value ?? null;
  jar.set(TRIAL_COOKIE, mergeTrialMark(prev, access.email ?? ''), TRIAL_COOKIE_SET.options);
}
