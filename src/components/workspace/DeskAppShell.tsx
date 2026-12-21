'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Bell,
  BellRing,
  Bitcoin,
  ChevronDown,
  CreditCard,
  FlaskConical,
  Hammer,
  Home,
  Landmark,
  LayoutGrid,
  MessageSquare,
  Percent,
  Rocket,
  ScrollText,
  Settings2,
  Wallet,
} from 'lucide-react';
import {
  LOOP_ENTRIES,
  RESEARCH_ENTRIES,
  parseWorkspaceEntry,
  type WorkspaceEntry,
} from '@/lib/desk-nav';
import { flashCheckoutHref } from '@/lib/flash-offer';
import { MASTERS } from '@/lib/masters';
import { isPaidPlan, isUnlocked, PLANS, type PlanId } from '@/lib/tiers';

const LOOP_IDS: ReadonlySet<string> = new Set(LOOP_ENTRIES.map((e) => e.id));
const RESEARCH_IDS: ReadonlySet<string> = new Set(RESEARCH_ENTRIES.map((e) => e.id));

const ACCOUNT = [
  {
    href: '/dashboard?entry=clerk',
    match: 'clerk',
    label: 'Help desk',
    hint: 'Ask how to use the tools',
    icon: MessageSquare,
  },
  {
    href: '/dashboard/kits',
    match: 'kits',
    label: 'Starter kits',
    hint: 'Common jobs, step by step',
    icon: LayoutGrid,
  },
  {
    href: '/dashboard/account?tab=subscription',
    match: 'subscription',
    label: 'Plan & billing',
    hint: 'How many masters you unlock',
    icon: CreditCard,
  },
  {
    href: '/dashboard/account?tab=profile',
    match: 'profile',
    label: 'Settings',
    hint: 'Name and avatar',
    icon: Settings2,
  },
] as const;

const ENTRY_ICONS = {
  mandate: ScrollText,
  'always-on': BellRing,
  proof: BadgeCheck,
  build: Hammer,
  'pred-gaps': Percent,
  'pred-scanner': Percent,
  'pred-watchlist': Percent,
  'pred-desk': Percent,
  crypto: Bitcoin,
  'us-quant': Landmark,
  private: Rocket,
  quant: FlaskConical,
  paper: Wallet,
  watchlist: Bell,
} as const;

function deskHrefFor(id: WorkspaceEntry, onDesk: boolean, params: URLSearchParams) {
  if (id === 'home') return '/dashboard';
  const q = new URLSearchParams();
  if (onDesk) {
    const planQ = params.get('plan');
    if (planQ) q.set('plan', planQ);
  }
  q.set('entry', id);
  return `/dashboard?${q.toString()}`;
}

export default function DeskAppShell({
  plan,
}: {
  email: string;
  plan: PlanId;
}) {
  const pathname = usePathname();
  const params = useSearchParams();
  const [flashActive, setFlashActive] = useState(false);
  const [loopOpen, setLoopOpen] = useState(false);
  const [researchOpen, setResearchOpen] = useState(false);

  useEffect(() => {
    if (isPaidPlan(plan)) {
      setFlashActive(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/billing/flash-offer', { cache: 'no-store' });
        const data = (await res.json()) as { active?: boolean };
        if (!cancelled) setFlashActive(Boolean(data.active));
      } catch {
        if (!cancelled) setFlashActive(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [plan]);

  const tab = params.get('tab');
  const entryParam = params.get('entry');
  const entry = parseWorkspaceEntry(entryParam);
  const onDesk = pathname === '/dashboard';
  const loopActive = onDesk && LOOP_IDS.has(entry);
  const loopExpanded = loopOpen || loopActive;
  const researchActive = onDesk && RESEARCH_IDS.has(entry);
  const researchExpanded = researchOpen || researchActive;
  const unlocked = MASTERS.filter((m) => isUnlocked(plan, m.slug)).length;
  const locked = MASTERS.length - unlocked;

  useEffect(() => {
    if (loopActive) setLoopOpen(true);
  }, [loopActive]);

  useEffect(() => {
    if (researchActive) setResearchOpen(true);
  }, [researchActive]);

  function accountActive(match: string) {
    if (match === 'clerk') return onDesk && entry === 'clerk';
    if (match === 'kits') return pathname.startsWith('/dashboard/kits');
    if (match === 'subscription') return pathname.startsWith('/dashboard/account') && tab !== 'profile';
    if (match === 'profile') return pathname.startsWith('/dashboard/account') && tab === 'profile';
    return false;
  }

  function deskHref(id: WorkspaceEntry) {
    return deskHrefFor(id, onDesk, params);
  }

  const onHome = onDesk && entry === 'home';

  return (
    <aside className="desk-app-rail" aria-label="Workspace">
      <nav className="desk-app-nav" aria-label="Workspace destinations">
        <Link
          href={deskHref('home')}
          className={`desk-app-link ${onHome ? 'desk-app-link-on' : ''}`}
        >
          <Home className="h-4 w-4 shrink-0" strokeWidth={1.85} />
          <span>
            <span className="block text-sm font-bold">Home</span>
            <span className="block text-[11px] opacity-70">Ask · 61 masters</span>
          </span>
        </Link>

        <div className="desk-app-kicker desk-app-kicker-desk">Investing loop</div>
        <button
          type="button"
          className={`desk-app-link desk-app-link-toggle w-full text-left ${loopActive ? 'desk-app-link-on' : ''}`}
          aria-expanded={loopExpanded}
          onClick={() => setLoopOpen((v) => !v)}
        >
          <FlaskConical className="h-4 w-4 shrink-0" strokeWidth={1.85} />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold">Investing loop</span>
            <span className="block text-[11px] opacity-70">Mandate · watch · proof · build</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 transition-transform ${loopExpanded ? 'rotate-180' : ''}`}
            strokeWidth={2}
          />
        </button>
        {loopExpanded
          ? LOOP_ENTRIES.map((item) => {
              const Icon = ENTRY_ICONS[item.id];
              const on = onDesk && entry === item.id;
              return (
                <Link
                  key={item.id}
                  href={deskHref(item.id)}
                  className={`desk-app-link desk-app-link-sub ${on ? 'desk-app-link-on' : ''}`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.85} />
                  <span>
                    <span className="block text-sm font-bold">{item.title}</span>
                    <span className="block text-[11px] opacity-70">{item.subtitle}</span>
                  </span>
                </Link>
              );
            })
          : null}

        <div className="desk-app-kicker desk-app-kicker-desk">Research desks</div>
        <button
          type="button"
          className={`desk-app-link desk-app-link-toggle w-full text-left ${researchActive ? 'desk-app-link-on' : ''}`}
          aria-expanded={researchExpanded}
          onClick={() => setResearchOpen((v) => !v)}
        >
          <Percent className="h-4 w-4 shrink-0" strokeWidth={1.85} />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold">Research desks</span>
            <span className="block text-[11px] opacity-70">Predictions · strategies · paper</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 transition-transform ${researchExpanded ? 'rotate-180' : ''}`}
            strokeWidth={2}
          />
        </button>
        {researchExpanded
          ? RESEARCH_ENTRIES.map((item) => {
              const Icon = ENTRY_ICONS[item.id];
              const on = onDesk && entry === item.id;
              return (
                <Link
                  key={item.id}
                  href={deskHref(item.id)}
                  className={`desk-app-link desk-app-link-sub ${on ? 'desk-app-link-on' : ''}`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.85} />
                  <span>
                    <span className="block text-sm font-bold">{item.title}</span>
                    <span className="block text-[11px] opacity-70">{item.subtitle}</span>
                  </span>
                </Link>
              );
            })
          : null}

        <div className="desk-app-kicker">Account</div>
        {ACCOUNT.map((item) => {
          const Icon = item.icon;
          const on = accountActive(item.match);
          return (
            <Link
              key={item.match}
              href={item.match === 'clerk' ? deskHref('clerk') : item.href}
              className={`desk-app-link ${on ? 'desk-app-link-on' : ''}`}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.85} />
              <span>
                <span className="block text-sm font-bold">{item.label}</span>
                <span className="block text-[11px] opacity-70">{item.hint}</span>
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="desk-app-seating">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Your plan</div>
        <div className="text-sm font-bold text-slate-900 mt-0.5">
          {unlocked} masters on · {locked} locked
        </div>
        <Link
          href={flashActive ? flashCheckoutHref('analyst') : '/pricing'}
          className="mt-1 inline-block text-xs font-semibold text-[#0052d9] hover:underline"
        >
          {flashActive ? 'Flash 15% checkout →' : 'See plans →'}
        </Link>
      </div>
    </aside>
  );
}
