import { readEntitlementFromJar } from '@/lib/billing/grant-desk';
import { freeRunLimit, trialUses, TRIAL_COOKIE } from '@/lib/desk-trial';
import { reportLimitForPlan } from '@/lib/tiers';
import { cookies } from 'next/headers';
import {
  creditBalance,
  creditEmailFromJar,
  ensureStarterCredits,
} from '@/lib/billing/desk-credits';
import {
  CREDIT_MARKUP,
  CREDIT_PACKS,
  CREDIT_USD,
  STARTER_CREDITS,
  estimateConveneCredits,
} from '@/lib/billing/credit-pricing';
import { supabaseConfigured } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const jar = await cookies();
  const email = creditEmailFromJar((name) => jar.get(name)?.value);
  if (new URL(request.url).searchParams.has('summary')) {
    const token = readEntitlementFromJar((name) => jar.get(name)?.value);
    const paid = token && (!email || token.email === email) ? token : null;
    const account = paid?.email || email;
    const wallet = account.includes('@') && supabaseConfigured() ? await creditBalance(account) : null;
    const left = freeRunLimit(email) - trialUses(jar.get(TRIAL_COOKIE)?.value, email);
    return Response.json({
      plan: paid?.plan ?? 'observer',
      remaining: paid ? Math.max(0, reportLimitForPlan(paid.plan) - paid.used) : Math.max(0, left),
      balance: wallet?.balance ?? null,
    }, { headers: { 'Cache-Control': 'private, no-store' } });
  }
  if (!email.includes('@')) {
    return Response.json({
      email: '',
      balance: 0,
      starterGranted: false,
      creditsMode: false,
      packs: CREDIT_PACKS,
      economics: {
        creditUsd: CREDIT_USD,
        markup: CREDIT_MARKUP,
        starterCredits: STARTER_CREDITS,
        sampleRun: estimateConveneCredits({ seatCount: 5 }),
      },
    });
  }

  if (!supabaseConfigured()) {
    return Response.json({
      email,
      balance: 0,
      starterGranted: false,
      creditsMode: false,
      packs: CREDIT_PACKS,
      note: 'Credit ledger offline — legacy free-task gate still applies.',
    });
  }

  const wallet = await ensureStarterCredits(email);
  return Response.json({
    email: wallet.email,
    balance: wallet.balance,
    starterGranted: wallet.starterGranted,
    creditsMode: true,
    packs: CREDIT_PACKS,
    economics: {
      creditUsd: CREDIT_USD,
      markup: CREDIT_MARKUP,
      starterCredits: STARTER_CREDITS,
      sampleRun: estimateConveneCredits({ seatCount: 5 }),
    },
  });
}
