/**
 * First-run desk onboarding — welcome letter, then source + intent.
 * Stored per login email so a new account still sees it on a browser that already skipped.
 */

import { normalizeEmail } from '@/lib/demo-session';

export const ONBOARDING_KEY = 'agents61_onboarding_v1';
export const ONBOARDING_EVENT = 'agents61-onboarding';

function storageKey(email: string): string {
  const who = normalizeEmail(email);
  return who ? `${ONBOARDING_KEY}:${who}` : ONBOARDING_KEY;
}

export type OnboardingSource =
  | 'google'
  | 'friend'
  | 'twitter'
  | 'newsletter'
  | 'chatgpt'
  | 'other';

export type OnboardingIntent =
  | 'stock-report'
  | 'financial-analysis'
  | 'price-estimate'
  | 'news-opportunity'
  | 'mandate-rules'
  | 'paper-rehearse'
  | 'explore';

export type DeskOnboardingState = {
  letterSeen: boolean;
  source: OnboardingSource | null;
  intent: OnboardingIntent | null;
  completedAt: string | null;
};

export const SOURCE_OPTIONS: { id: OnboardingSource; label: string }[] = [
  { id: 'google', label: 'Google / Search' },
  { id: 'friend', label: 'Friend or colleague' },
  { id: 'twitter', label: 'X / Twitter / social' },
  { id: 'newsletter', label: 'Newsletter or blog' },
  { id: 'chatgpt', label: 'ChatGPT / another AI' },
  { id: 'other', label: 'Other' },
];

export const INTENT_OPTIONS: {
  id: OnboardingIntent;
  label: string;
  blurb: string;
  href: string;
  seedAsk?: string;
}[] = [
  {
    id: 'stock-report',
    label: 'A stock research report',
    blurb: 'Matched master pod on one ticker — notes stacked + kill-conditions.',
    href: '/dashboard?ask=Research%20AAPL%20%E2%80%94%20what%20would%20falsify%20it%20in%2090%20days%3F',
    seedAsk: 'Research AAPL — what would falsify it in 90 days?',
  },
  {
    id: 'financial-analysis',
    label: 'Financial analysis',
    blurb: 'Comparable multiples, margins, and peer dispersion — not a buy rating.',
    href: '/dashboard?task=comps',
  },
  {
    id: 'price-estimate',
    label: 'Valuation / price framing',
    blurb: 'DCF skeleton, WACC sensitivity, and kill-conditions — never a target tip.',
    href: '/dashboard?task=dcf',
  },
  {
    id: 'news-opportunity',
    label: 'Hunt news opportunities',
    blurb: 'Tap a headline → 3 masters answer in plain language.',
    href: '/dashboard?tab=news',
  },
  {
    id: 'mandate-rules',
    label: 'Write how I invest',
    blurb: 'Mandate constitution before size — max %, cash floor, forbidden list.',
    href: '/dashboard?entry=mandate',
  },
  {
    id: 'paper-rehearse',
    label: 'Paper $100k rehearsal',
    blurb: 'Rehearse rules on a virtual book before capital is at risk.',
    href: '/dashboard?entry=paper',
  },
  {
    id: 'explore',
    label: 'Just explore the home hub',
    blurb: 'Start on Home — preview modules and ask any question.',
    href: '/dashboard',
  },
];

export function emptyOnboarding(): DeskOnboardingState {
  return { letterSeen: false, source: null, intent: null, completedAt: null };
}

export function readOnboarding(email = ''): DeskOnboardingState {
  if (typeof window === 'undefined') return emptyOnboarding();
  try {
    const raw = localStorage.getItem(storageKey(email));
    if (!raw) return emptyOnboarding();
    const parsed = JSON.parse(raw) as Partial<DeskOnboardingState>;
    return {
      letterSeen: Boolean(parsed.letterSeen),
      source: (parsed.source as OnboardingSource) || null,
      intent: (parsed.intent as OnboardingIntent) || null,
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : null,
    };
  } catch {
    return emptyOnboarding();
  }
}

export function writeOnboarding(next: DeskOnboardingState, email = ''): void {
  try {
    localStorage.setItem(storageKey(email), JSON.stringify(next));
  } catch {
    /* private mode */
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(ONBOARDING_EVENT));
  }
}

export function needsOnboarding(email = ''): boolean {
  if (!normalizeEmail(email).includes('@')) return false;
  return !readOnboarding(email).completedAt;
}
