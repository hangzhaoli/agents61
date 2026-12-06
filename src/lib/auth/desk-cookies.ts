import { cookies } from 'next/headers';
import { clearEntitlementCookie, grantPaidDeskCookies } from '@/lib/billing/grant-desk';
import { EMAIL_COOKIE, isDemoEmail, PLAN_COOKIE, PLAN_COOKIE_MAX_AGE } from '@/lib/demo-session';
import { isPaidPlan, type PlanId } from '@/lib/tiers';

export async function writeDeskAuthCookies(email: string, plan: PlanId) {
  const jar = await cookies();
  if (isPaidPlan(plan) || isDemoEmail(email)) {
    const paid = isPaidPlan(plan) ? plan : 'analyst';
    grantPaidDeskCookies(jar, { plan: paid, email });
    return;
  }
  jar.set(PLAN_COOKIE, plan, { path: '/', maxAge: PLAN_COOKIE_MAX_AGE, sameSite: 'lax' });
  jar.set(EMAIL_COOKIE, encodeURIComponent(email), {
    path: '/',
    maxAge: PLAN_COOKIE_MAX_AGE,
    sameSite: 'lax',
  });
}

export async function clearDeskAuthCookies() {
  const jar = await cookies();
  jar.set(PLAN_COOKIE, '', { path: '/', maxAge: 0, sameSite: 'lax' });
  jar.set(EMAIL_COOKIE, '', { path: '/', maxAge: 0, sameSite: 'lax' });
  clearEntitlementCookie(jar);
}
