'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Lock } from 'lucide-react';
import ClerkPane from '@/components/workspace/ClerkPane';
import NewcomerGuide from '@/components/landing/NewcomerGuide';
import { GROUP_META, GROUP_ORDER, MASTERS } from '@/lib/masters';
import WatchlistPanel from '@/components/workspace/WatchlistPanel';
import QuantLabPanel from '@/components/quant/QuantLabPanel';
import PaperAccountPanel from '@/components/paper/PaperAccountPanel';
import CryptoDeskPane from '@/components/workspace/CryptoDeskPane';
import UsQuantPane from '@/components/workspace/UsQuantPane';
import WorkspaceHome from '@/components/workspace/WorkspaceHome';
import AgentRunWorkspace from '@/components/workspace/AgentRunWorkspace';
import DeskModuleSuggest from '@/components/workspace/DeskModuleSuggest';
import MandatePanel from '@/components/workspace/MandatePanel';
import AlwaysOnPanel from '@/components/workspace/AlwaysOnPanel';
import ProofPanel from '@/components/workspace/ProofPanel';
import BuildStrategyPanel from '@/components/workspace/BuildStrategyPanel';
import PredictionsWorkspacePane from '@/components/workspace/PredictionsWorkspacePane';
import MasterAvatar from '@/components/masters/MasterAvatar';
import { isUnlocked, MARKETING_PLAN_IDS, parsePlan, PLANS, type PlanId } from '@/lib/tiers';
import { parseWorkspaceEntry, type WorkspaceEntry } from '@/lib/desk-nav';
import {
  DEMO_TICKER,
  persistDeskSession,
  readDeskSession,
  type DeskSession,
} from '@/lib/demo-session';
import { PRIVATE_COMPANIES } from '@/lib/private-universe';

export type { WorkspaceEntry };

export default function WorkspaceDesk({
  initialPlan = 'analyst',
  initialEmail = '',
  skipPaywall = false,
  trialUsed = false,
}: {
  initialPlan?: PlanId;
  initialEmail?: string;
  skipPaywall?: boolean;
  trialUsed?: boolean;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const fromUrl = params.get('entry');
  const entry = parseWorkspaceEntry(fromUrl);
  const urlPlan = parsePlan(params.get('plan') ?? initialPlan);
  const [session, setSession] = useState<DeskSession | null>(() =>
    initialEmail
      ? { email: initialEmail, plan: urlPlan, ticker: DEMO_TICKER }
      : null
  );

  useEffect(() => {
    const stored = readDeskSession();
    if (stored) {
      setSession(stored);
      return;
    }
    if (initialEmail) {
      const seeded: DeskSession = { email: initialEmail, plan: urlPlan, ticker: DEMO_TICKER };
      persistDeskSession(seeded);
      setSession(seeded);
    }
  }, [initialEmail, urlPlan]);

  const plan: PlanId = params.get('plan') ? urlPlan : session?.plan ?? urlPlan;
  const planMeta = PLANS[plan];
  const unlocked = MASTERS.filter((m) => isUnlocked(plan, m.slug)).length;
  const locked = MASTERS.length - unlocked;

  if (entry === 'home') {
    return (
      <div className="section-container py-8 md:py-12">
        <WorkspaceHome
          plan={plan}
          planName={planMeta.name}
          trialLocked={trialUsed && !skipPaywall}
          skipPaywall={skipPaywall}
          trialUsed={trialUsed}
        />
      </div>
    );
  }

  if (entry === 'run') {
    return (
      <AgentRunWorkspace plan={plan} skipPaywall={skipPaywall} trialUsed={trialUsed} />
    );
  }

  return (
    <div className="section-container py-8 md:py-12">
      <DeskModuleSuggest
        active={null}
        onSelect={(next) => {
          if (next === 'home') {
            router.push('/dashboard');
            return;
          }
          router.push(`/dashboard?task=${next}`);
        }}
      />
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="badge badge-primary mb-2">Your workspace</div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            {entry === 'clerk'
              ? 'Help desk — how to use the tools'
              : entry === 'mandate'
                ? 'Mandate — how you invest'
                : entry === 'always-on'
                  ? 'Always-on — watch and alert'
                  : entry === 'proof'
                    ? 'Proof — show the tape'
                    : entry === 'build'
                      ? 'Build — idea to paper rules'
                      : entry === 'pred-gaps'
                        ? 'Prediction Markets — top gaps'
                        : entry === 'pred-scanner'
                          ? 'Prediction Markets — scanner'
                          : entry === 'pred-watchlist'
                            ? 'Prediction Markets — watchlist'
                            : entry === 'pred-desk'
                              ? 'Prediction Markets — trade desk'
                              : entry === 'us-quant' || entry === 'quant' || entry === 'paper'
                                ? 'Strategies — past score · Follow on $100k paper'
                                : entry === 'crypto'
                                  ? 'Crypto — past score · Follow on paper'
                                  : entry === 'watchlist'
                                    ? 'Watchlist — names you are tracking'
                                    : entry === 'private'
                                      ? 'Pre-IPO names — research only'
                                      : 'Pick a tool on the left'}
          </h1>
        </div>
      </div>

      {entry === 'clerk' && (
        <div className="space-y-6">
          <NewcomerGuide compact />
          <ClerkPane skipPaywall={skipPaywall} trialUsed={trialUsed} />
        </div>
      )}
      {entry === 'mandate' && <MandatePanel />}
      {entry === 'always-on' && <AlwaysOnPanel />}
      {entry === 'proof' && <ProofPanel />}
      {entry === 'build' && <BuildStrategyPanel />}
      {(entry === 'pred-gaps' ||
        entry === 'pred-scanner' ||
        entry === 'pred-watchlist' ||
        entry === 'pred-desk') && <PredictionsWorkspacePane view={entry} />}
      {entry === 'crypto' && (
        <CryptoDeskPane onLineup={() => router.push('/dashboard')} />
      )}
      {entry === 'us-quant' && <UsQuantPane />}
      {entry === 'watchlist' && <WatchlistPanel plan={plan} />}
      {entry === 'quant' && <QuantLabPanel plan={plan} />}
      {entry === 'paper' && <PaperAccountPanel plan={plan} />}
      {entry === 'private' && <PrivateDeskPane onConvene={() => router.push('/dashboard')} />}

      <div className="mt-14 pt-10 border-t border-slate-100">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Seating and price
        </div>
        <h2 className="text-lg font-bold text-slate-900 mb-1">
          {planMeta.name} · {unlocked} lit · {locked} stay empty
        </h2>
        <p className="text-sm text-slate-500 mb-5 max-w-2xl">
          You pay for how many seats run. Locked seats stay dark. Isolated or division-of-labor
          is a method toggle — not extra seats.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 max-w-5xl mb-8">
          {MARKETING_PLAN_IDS.map((id) => (
            <Link
              key={id}
              href="/pricing"
              className={`rounded-xl border px-4 py-3 hover:border-[#0052d9]/30 hover:bg-blue-50/40 transition-colors ${
                id === plan ? 'border-[#0052d9] bg-blue-50/50' : 'border-slate-100'
              }`}
            >
              <div className="text-sm font-bold text-slate-900">{PLANS[id].name}</div>
              <div className="text-xs text-[#0052d9] font-semibold mt-0.5">
                {PLANS[id].seats} seats · {PLANS[id].price}
                {PLANS[id].period}
              </div>
              <p className="text-xs text-slate-500 mt-1.5">{PLANS[id].style}</p>
            </Link>
          ))}
        </div>

        <div className="card p-5">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
            This desk — locked seats stay empty
          </div>
          <div className="space-y-4">
            {GROUP_ORDER.map((groupKey) => {
              const meta = GROUP_META[groupKey];
              const masters = MASTERS.filter((m) => m.group === groupKey);
              return (
                <div key={groupKey}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-1 w-6 rounded-full" style={{ backgroundColor: meta.color }} />
                    <span className="text-xs font-semibold text-slate-600">{meta.label}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {masters.map((m) => {
                      const on = isUnlocked(plan, m.slug);
                      return (
                        <span
                          key={m.slug}
                          title={on ? m.nameEn : `${m.nameEn} · locked`}
                          className={`inline-flex items-center gap-1 pr-2 pl-0.5 py-0.5 rounded-full text-[11px] font-medium border ${
                            on
                              ? 'bg-white text-slate-700 border-slate-200'
                              : 'bg-slate-50 text-slate-400 border-dashed border-slate-200'
                          }`}
                        >
                          {on ? (
                            <MasterAvatar master={m} size="xxs" />
                          ) : (
                            <span className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-slate-100">
                              <Lock className="h-3 w-3" strokeWidth={2} />
                            </span>
                          )}
                          {m.nameEn}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function PrivateDeskPane({ onConvene }: { onConvene: () => void }) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#0052d9]/20 bg-blue-50/40 p-6">
        <div className="text-xs font-bold tracking-widest text-[#0052d9] mb-2">PRE-IPO</div>
        <h2 className="text-xl font-extrabold text-slate-900">Private companies · research only</h2>
        <p className="text-sm text-slate-600 mt-2 max-w-2xl">
          No SEC filings. Masters use cached secondary marks and listed peers. Click a name or research
          from Home — this is not a secondary-market ticket.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={onConvene} className="btn-primary text-sm">
            Research on Home
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </button>
          <Link href="/research/private" className="btn-secondary text-sm">
            Full private board →
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PRIVATE_COMPANIES.slice(0, 4).map((c) => (
          <Link key={c.slug} href={`/private/${c.slug}`} className="private-desk-card">
            <div className="text-sm font-bold text-slate-900">{c.name}</div>
            <div className="text-xs text-slate-500 mt-0.5">{c.lastValuationLabel}</div>
            <p className="text-xs text-slate-600 mt-2 line-clamp-2">{c.tagline}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
