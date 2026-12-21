import { readEntitlementFromJar } from '@/lib/billing/grant-desk';
import { PLAN_COOKIE } from '@/lib/demo-session';
import { parsePlan, type PlanId } from '@/lib/tiers';
import { cookies } from 'next/headers';

export { syncUserEmail } from '@/lib/sync/session';

export async function syncUserPlan(): Promise<PlanId> {
  const jar = await cookies();
  const signed = readEntitlementFromJar((name) => jar.get(name)?.value);
  if (signed) return signed.plan;
  return parsePlan(jar.get(PLAN_COOKIE)?.value);
}
