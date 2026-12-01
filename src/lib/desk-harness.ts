/**
 * Unified task execution harness for Agents61.
 * Perceives what problem the user is trying to solve and routes to either:
 *   1. A focused specialist work product (DCF, Comps, Earnings, M&A, Personal Finance)
 *   2. An organic 4–5 master pod picked specifically for the question (with option to run all unlocked seats)
 */

import { AGENT_TASKS, agentTaskById, type AgentTask, type AgentTaskId } from '@/lib/agent-tasks';
import { isNewsChatMessage } from '@/lib/desk-news-chat';
import { extractSubject, type ResearchDomain } from '@/lib/extract-subject';
import { GROUP_ORDER, type Master } from '@/lib/masters';
import { mastersForPlan, type PlanId } from '@/lib/tiers';

export type HarnessRouteKind = 'specialist' | 'news-chat' | 'masters';

export type HarnessPerception = {
  kind: HarnessRouteKind;
  task: AgentTask | null;
  ticker: string | null;
  domain: ResearchDomain | null;
  organicSlugs: string[];
  unlockedCount: number;
  focusLabel: string;
};

export function detectSpecialistTask(
  message: string,
  explicitTask?: AgentTaskId | null
): AgentTask | null {
  if (explicitTask) {
    return agentTaskById(explicitTask);
  }
  const q = message.trim();
  if (!q) return null;

  if (/\b(dcf|discounted cash[- ]?flow|wacc|terminal growth|fcf bridge|intrinsic value model)\b/i.test(q)) {
    return agentTaskById('dcf');
  }
  if (
    /\b(comparable company|trading comps|peer multiples|peer table|comps table|ev\/ebitda|peer valuation)\b/i.test(
      q
    ) ||
    /\bcompare\s+[A-Z]{1,5}\s+(?:vs\.?|versus|and)\s+[A-Z]{1,5}\b/.test(q)
  ) {
    return agentTaskById('comps');
  }
  if (/\b(sell[- ]side|cim\b|teaser outline|m&a process|buyer universe)\b/i.test(q)) {
    return agentTaskById('ma-sellside');
  }
  if (
    /\b(emergency fund|mortgage|401k|roth ira|household budget|personal finance|tax[- ]advantaged account)\b/i.test(
      q
    )
  ) {
    return agentTaskById('personal-finance');
  }
  if (/\bmeta\b/i.test(q) && /\b(earnings|10-q|quarter|print|reality labs)\b/i.test(q)) {
    return agentTaskById('meta-earnings');
  }
  return null;
}

const AFFINITY_PODS: {
  id: string;
  label: string;
  match: (q: string, domain: ResearchDomain | null) => boolean;
  slugs: string[];
  cap: number;
}[] = [
  {
    id: 'invert',
    label: 'Red-team & inversion pod',
    match: (q) => /\b(invert|kill|falsif|short|red[- ]?team|fraud|trap|what breaks|bear case|wrong)\b/i.test(q),
    slugs: [
      'charlie-munger',
      'michael-burry',
      'david-einhorn',
      'seth-klarman',
      'howard-marks',
      'paul-singer',
    ],
    cap: 5,
  },
  {
    id: 'valuation-quality',
    label: 'Valuation & owner-earnings pod',
    match: (q) =>
      /\b(valuat|margin of safety|moat|compounder|10[- ]?year|ten[- ]?year|owner earnings|roic|balance sheet|cheap|intrinsic)\b/i.test(
        q
      ),
    slugs: [
      'warren-buffett',
      'benjamin-graham',
      'charlie-munger',
      'seth-klarman',
      'joel-greenblatt',
      'duan-yongping',
      'terry-smith',
      'chuck-akre',
    ],
    cap: 5,
  },
  {
    id: 'growth-ai',
    label: 'Growth, AI & inflection pod',
    match: (q) =>
      /\b(growth|ten[- ]?bagger|ai\b|capex|gpu|cloud|inflection|disrupt|tam|adoption|nvda|nvidia|openai|anthropic)\b/i.test(
        q
      ),
    slugs: [
      'cathie-wood',
      'philippe-laffont',
      'peter-lynch',
      'stanley-druckenmiller',
      'michael-burry',
      'warren-buffett',
      'chase-coleman',
    ],
    cap: 5,
  },
  {
    id: 'macro-cycle',
    label: 'Macro, rates & cycle pod',
    match: (q, domain) =>
      domain === 'emerging' ||
      /\b(fed|rates|inflation|cycle|recession|macro|tariff|oil|credit|yield|adr|china|emerging)\b/i.test(q),
    slugs: [
      'ray-dalio',
      'howard-marks',
      'john-templeton',
      'stanley-druckenmiller',
      'george-soros',
      'paul-tudor-jones',
      'mark-mobius',
    ],
    cap: 5,
  },
  {
    id: 'crypto',
    label: 'On-chain & settlement pod',
    match: (_q, domain) => domain === 'crypto',
    slugs: [
      'cathie-wood',
      'ray-dalio',
      'ed-thorp',
      'paul-tudor-jones',
      'howard-marks',
      'michael-burry',
    ],
    cap: 4,
  },
  {
    id: 'private',
    label: 'Pre-IPO & secondary stress pod',
    match: (_q, domain) => domain === 'private',
    slugs: [
      'philippe-laffont',
      'cathie-wood',
      'seth-klarman',
      'david-einhorn',
      'bill-ackman',
      'charlie-munger',
    ],
    cap: 5,
  },
  {
    id: 'timing-risk',
    label: 'Timing, momentum & sizing pod',
    match: (q) =>
      /\b(entry|exit|stop[- ]?loss|breakout|momentum|kelly|position size|when to buy|when to sell)\b/i.test(q),
    slugs: [
      'william-oneil',
      'ed-thorp',
      'mark-minervini',
      'stanley-druckenmiller',
      'howard-marks',
      'ed-seykota',
    ],
    cap: 5,
  },
];

export function selectOrganicMasters(
  message: string,
  planId: PlanId,
  opts?: { cap?: number; newsChat?: boolean }
): { masters: Master[]; focusLabel: string } {
  const unlocked = mastersForPlan(planId);
  if (unlocked.length === 0) {
    return { masters: [], focusLabel: 'No unlocked seats' };
  }

  const extracted = extractSubject(message);
  const newsChat = Boolean(opts?.newsChat) || isNewsChatMessage(message);
  if (newsChat) {
    const cap = opts?.cap ?? 3;
    const preferred = ['howard-marks', 'peter-lynch', 'charlie-munger', 'ray-dalio', 'cathie-wood', 'warren-buffett'];
    return {
      masters: pickFromPreferred(unlocked, preferred, cap),
      focusLabel: 'Headline fast take · 3 seats',
    };
  }

  const matched = AFFINITY_PODS.find((pod) => pod.match(message, extracted.domain));
  const targetCap = opts?.cap ?? (matched ? matched.cap : 5);

  if (unlocked.length <= targetCap) {
    return {
      masters: unlocked,
      focusLabel: matched?.label ?? 'Focused problem-solving pod',
    };
  }

  if (matched) {
    return {
      masters: pickFromPreferred(unlocked, matched.slugs, targetCap),
      focusLabel: matched.label,
    };
  }

  const defaultPreferred = [
    'warren-buffett',
    'peter-lynch',
    'howard-marks',
    'charlie-munger',
    'ed-thorp',
    'cathie-wood',
    'michael-burry',
  ];
  return {
    masters: pickFromPreferred(unlocked, defaultPreferred, targetCap),
    focusLabel: extracted.ticker
      ? `${extracted.ticker} · focused 5-seat pod`
      : 'Focused 5-seat pod',
  };
}

function pickFromPreferred(unlocked: Master[], preferredSlugs: string[], cap: number): Master[] {
  const bySlug = new Map(unlocked.map((m) => [m.slug, m]));
  const picked: Master[] = [];
  const seen = new Set<string>();

  for (const slug of preferredSlugs) {
    if (picked.length >= cap) break;
    const m = bySlug.get(slug);
    if (m && !seen.has(m.slug)) {
      picked.push(m);
      seen.add(m.slug);
    }
  }

  const usedGroups = new Set(picked.map((m) => m.group));
  for (const group of GROUP_ORDER) {
    if (picked.length >= cap) break;
    if (usedGroups.has(group)) continue;
    const candidate = unlocked.find((m) => m.group === group && !seen.has(m.slug));
    if (candidate) {
      picked.push(candidate);
      seen.add(candidate.slug);
      usedGroups.add(group);
    }
  }

  for (const m of unlocked) {
    if (picked.length >= cap) break;
    if (!seen.has(m.slug)) {
      picked.push(m);
      seen.add(m.slug);
    }
  }

  return picked;
}

export function perceiveHarness(
  message: string,
  planId: PlanId,
  explicitTask?: AgentTaskId | null
): HarnessPerception {
  const unlocked = mastersForPlan(planId);
  const extracted = extractSubject(message);
  const task = detectSpecialistTask(message, explicitTask);

  if (task) {
    return {
      kind: 'specialist',
      task,
      ticker: extracted.ticker ?? task.defaultTicker ?? null,
      domain: extracted.domain,
      organicSlugs: [],
      unlockedCount: unlocked.length,
      focusLabel: `Specialist · ${task.label}`,
    };
  }

  const newsChat = isNewsChatMessage(message);
  const { masters, focusLabel } = selectOrganicMasters(message, planId, { newsChat });

  return {
    kind: newsChat ? 'news-chat' : 'masters',
    task: null,
    ticker: extracted.ticker,
    domain: extracted.domain,
    organicSlugs: masters.map((m) => m.slug),
    unlockedCount: unlocked.length,
    focusLabel,
  };
}

export { AGENT_TASKS };
