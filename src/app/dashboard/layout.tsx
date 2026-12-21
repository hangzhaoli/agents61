import { Suspense } from 'react';
import { cookies } from 'next/headers';
import Rail from '@/components/desk61/Rail';
import './desk61.css';

import DeskOnboarding from '@/components/workspace/DeskOnboarding';
import FlashOfferGate from '@/components/workspace/FlashOfferGate';
import { EMAIL_COOKIE, PLAN_COOKIE } from '@/lib/demo-session';
import { syncUserEmail } from '@/lib/sync/session';
import { isPaidPlan, parsePlan } from '@/lib/tiers';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const authEmail = await syncUserEmail();
  const emailCookie = jar.get(EMAIL_COOKIE)?.value;
  const email = authEmail ?? (emailCookie ? decodeURIComponent(emailCookie) : '');
  const plan = parsePlan(jar.get(PLAN_COOKIE)?.value ?? 'observer');
  const flashEligible = !isPaidPlan(plan);

  return (
    <>
      <Suspense fallback={<div className="p-10">Opening workspace…</div>}>
        <Rail email={email} plan={plan}>{children}</Rail>
      </Suspense>
      <Suspense fallback={null}>
        <DeskOnboarding email={email} />
      </Suspense>
      <FlashOfferGate eligible={flashEligible} />
    </>
  );
}
