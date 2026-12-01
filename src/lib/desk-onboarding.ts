/**
 * First-run desk onboarding — source + intent → route. Local until cloud profile sync.
 */

export const ONBOARDING_KEY = 'agents61_onboarding_v1';
export const ONBOARDING_EVENT = 'agents61-onboarding';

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
    href: '/dashboard?entry=analyze&q=Research%20AAPL%20%E2%80%94%20what%20would%20falsify%20it%20in%2090%20days%3F',
    seedAsk: 'Research AAPL — what would falsify it in 90 days?',
  },
  {
    id: 'financial-analysis',
    label: 'Financial analysis',
    blurb: 'Comparable multiples, margins, and peer dispersion — not a buy rating.',
    href: '/dashboard?entry=analyze&task=comps',
  },
  {
    id: 'price-estimate',
    label: 'Valuation / price framing',
    blurb: 'DCF skeleton, WACC sensitivity, and kill-conditions — never a target tip.',
    href: '/dashboard?entry=analyze&task=dcf',
  },
  {
    id: 'news-opportunity',
    label: 'Hunt news opportunities',
    blurb: 'Open the opportunity board — trend · cycle · dual track.',
    href: '/dashboard?entry=discover',
  },
  {
    id: 'mandate-rules',
    label: 'Write how I invest',
    blurb: 'Start with Clerk to coordinate seats and stack a filing brief.',
    href: '/dashboard?entry=clerk',
  },
  {
    id: 'paper-rehearse',
    label: 'Paper $100k rehearsal',
    blurb: 'Rehearse rules on a virtual book before capital is at risk.',
    href: '/dashboard?entry=paper',
  },
  {
    id: 'explore',
    label: 'Ask the committee',
    blurb: 'Open the agent desk — question → organic master pod.',
    href: '/dashboard?entry=analyze',
  },
];

export function emptyOnboarding(): DeskOnboardingState {
  return { letterSeen: false, source: null, intent: null, completedAt: null };
}

export function readOnboarding(): DeskOnboardingState {
  if (typeof window === 'undefined') return emptyOnboarding();
  try {
    const raw = localStorage.getItem(ONBOARDING_KEY);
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

export function writeOnboarding(next: DeskOnboardingState): void {
  try {
    localStorage.setItem(ONBOARDING_KEY, JSON.stringify(next));
  } catch {
    /* private mode */
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(ONBOARDING_EVENT));
  }
}

export function needsOnboarding(): boolean {
  const s = readOnboarding();
  return !s.completedAt;
}
