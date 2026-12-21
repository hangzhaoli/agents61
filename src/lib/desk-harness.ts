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

const EQUITY_ONLY_TASKS = new Set<AgentTaskId>([
  'comps',
  'dcf',
  'earnings',
  'meta-earnings',
  'ten-year',
  'filing-gap',
  'ma-sellside',
  'buffett-news',
  'buffett-playbook',
  'philosophy',
  'habits',
  'values',
]);

/** A picked skill must not drag an unrelated asset onto that skill's default ticker. */
function explicitTaskFits(taskId: AgentTaskId, message: string): boolean {
  const subject = extractSubject(message);
  if (subject.domain === 'crypto' && EQUITY_ONLY_TASKS.has(taskId)) return false;
  return true;
}

function detectTaskFromWording(message: string): AgentTask | null {
  const q = message.trim();
  if (!q) return null;

  const tagged = q.match(/^\s*task:\s*([a-z0-9-]+)/i);
  if (tagged) {
    const fromTag = agentTaskById(tagged[1]);
    if (fromTag) return fromTag;
  }

  if (/巴菲特.*(去世|逝世)|伯克希尔.*去世|chairman emeritus died|buffett.*died/i.test(q)) {
    return agentTaskById('buffett-playbook');
  }
  if (/巴菲特|伯克希尔|buffett|berkshire/i.test(q) && /新闻|头条|发布|headline|news/i.test(q)) {
    return agentTaskById('buffett-news');
  }
  if (/\b(dcf|wacc|fcf bridge|terminal growth)\b|折现|自由现金流模型|现金流折现/i.test(q)) {
    return agentTaskById('dcf');
  }
  if (
    /\b(comps|comparable company|peer multiples|peer table|ev\/ebitda)\b/i.test(q) ||
    /可比公司|同行比较|对标|同业/.test(q) ||
    /\bcompare\s+[A-Z]{1,5}\s+(?:vs\.?|versus|and)\s+[A-Z]{1,5}\b/.test(q)
  ) {
    return agentTaskById('comps');
  }
  if (/\b(sell[- ]side|cim\b|teaser outline|m&a process|buyer universe)\b|并购|买方|卖给谁/i.test(q)) {
    return agentTaskById('ma-sellside');
  }
  if (
    /\b(emergency fund|mortgage|401k|roth ira|household budget|personal finance)\b|房贷|应急金|家庭现金流|工资结余/i.test(
      q
    )
  ) {
    return agentTaskById('personal-finance');
  }
  if (/仓位|怎么投|多少钱能|万美|万块|这笔钱|position size|how much can/i.test(q)) {
    return agentTaskById('sizing');
  }
  if (/\bmeta\b/i.test(q) && /\b(earnings|10-q|quarter|print|reality labs)\b|财报|业绩/.test(q)) {
    return agentTaskById('meta-earnings');
  }
  if (/\b(earnings|10-q|quarterly print)\b|财报|季报|业绩说明/i.test(q)) {
    return agentTaskById('earnings');
  }
  if (/\b(invert|falsif|red[- ]?team)\b|推翻|证伪|杀死这个|做空逻辑/i.test(q)) {
    return agentTaskById('invert');
  }
  if (/\b(headline|news chat)\b|头条|这条新闻|新闻称/i.test(q)) {
    return agentTaskById('headline');
  }
  if (/\b(10-k|10-q|filing)\b|披露|年报里|文件里没有|还没读/i.test(q)) {
    return agentTaskById('filing-gap');
  }
  if (/\b(ten[- ]year|compounder|moat|owner earnings)\b|十年|护城河|长期持有/i.test(q)) {
    return agentTaskById('ten-year');
  }
  if (/人生哲学|如何生活|philosophy of life/i.test(q)) {
    return agentTaskById('philosophy');
  }
  if (/生活习惯|日常习惯|daily habit/i.test(q)) {
    return agentTaskById('habits');
  }
  if (/价值观|who they became|what they refused/i.test(q)) {
    return agentTaskById('values');
  }
  return null;
}

export function detectSpecialistTask(
  message: string,
  explicitTask?: AgentTaskId | null
): AgentTask | null {
  const fromText = detectTaskFromWording(message);
  if (fromText) return fromText;
  if (!explicitTask || !explicitTaskFits(explicitTask, message)) return null;
  return agentTaskById(explicitTask);
}

/** Read the sentence first. A picked skill applies only when it still fits the sentence. */
export function assignDeskTask(message: string, hinted?: AgentTaskId | null): AgentTask | null {
  return detectSpecialistTask(message, hinted);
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
