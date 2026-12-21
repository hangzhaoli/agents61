/**
 * Daily finance agent jobs — chips above the ask box.
 * Agents61 AI runs the specialist brief; masters remain a separate handoff.
 */

import { extractSubject } from '@/lib/extract-subject';

export type AgentTaskId =
  | 'comps'
  | 'dcf'
  | 'earnings'
  | 'meta-earnings'
  | 'ma-sellside'
  | 'personal-finance'
  | 'invert'
  | 'headline'
  | 'sizing'
  | 'ten-year'
  | 'filing-gap'
  | 'philosophy'
  | 'habits'
  | 'values'
  | 'buffett-news'
  | 'buffett-playbook';

export type AgentTask = {
  id: AgentTaskId;
  /** Chip label — matches product reference */
  label: string;
  labelEn: string;
  placeholder: string;
  /** Used when the user sends with an empty draft */
  defaultPrompt: string;
  /** Prefer this ticker when none is found in the message */
  defaultTicker?: string;
  needsFundamentals: boolean;
  system: string;
};

export const AGENT_TASKS: AgentTask[] = [
  {
    id: 'comps',
    label: 'Comparable company analysis',
    labelEn: 'Comparable company analysis',
    placeholder: 'Ticker + peer set… e.g. AAPL vs MSFT NVDA GOOGL AMZN',
    defaultPrompt:
      'Run a comparable company analysis for AAPL versus MSFT, NVDA, GOOGL, and AMZN. Use a clear peer table and call out multiples that need care.',
    defaultTicker: 'AAPL',
    needsFundamentals: true,
    system: `You are Agents61’s comps agent (research simulation).
Deliver a sell-side-style comparable company analysis:
1) Subject + peer set rationale
2) Peer table (revenue growth, margins, ROE/leverage when known, P/E P/S P/B when known — mark missing as n/a, never invent)
3) Multiple dispersion and what drives it
4) What would falsify the peer set
Rules: never say buy/sell/overweight/target price as advice. Label every figure as filing/quote-backed or assumption. Write in the same language as the user brief. Research only.`,
  },
  {
    id: 'dcf',
    label: 'DCF valuation model',
    labelEn: 'DCF valuation model',
    placeholder: 'Ticker + growth/WACC notes… e.g. MSFT 5y DCF skeleton',
    defaultPrompt:
      'Build a transparent DCF skeleton for MSFT: revenue path, margins, FCF bridge, WACC and terminal assumptions listed explicitly. No advice target.',
    defaultTicker: 'MSFT',
    needsFundamentals: true,
    system: `You are Agents61’s DCF agent (research simulation).
Produce a transparent discounted-cash-flow skeleton:
1) Operating model path (revenue, margins, reinvestment) with years labeled
2) FCF bridge assumptions
3) WACC components and terminal growth — each as an assumption, not a fact
4) Sensitivity grid (WACC × terminal or growth × margin)
5) What would break the model
Rules: never output a single “fair value = buy below X” as advice. Show ranges and drivers. Mark invented inputs as ASSUMPTION. Prefer filing-backed starting points when FACTS are provided. Write in the same language as the user brief. Research only.`,
  },
  {
    id: 'meta-earnings',
    label: 'Meta earnings analysis',
    labelEn: 'Meta earnings analysis',
    placeholder: 'Focus… e.g. Reality Labs, ads, margins, guidance tone',
    defaultPrompt:
      'Analyze Meta Platforms (META) latest earnings: ads, Reality Labs, margins, opex, and what the print does or does not prove. Research only.',
    defaultTicker: 'META',
    needsFundamentals: true,
    system: `You are Agents61’s earnings agent focused on Meta Platforms (META).
Write an earnings digest:
1) Headline P&L vs prior (use FACTS when provided; otherwise say unknown)
2) Ads / Family of Apps vs Reality Labs
3) Margin and opex tells
4) Guidance / capital intensity tells
5) Open questions for a research committee (no averaged buy score)
Rules: never say buy/sell. Do not invent quarterly numbers not in FACTS. Write in the same language as the user brief. Research only.`,
  },
  {
    id: 'ma-sellside',
    label: 'M&A sell-side materials',
    labelEn: 'M&A sell-side materials',
    placeholder: 'Target profile… e.g. mid-cap SaaS, strategic vs sponsor',
    defaultPrompt:
      'Draft sell-side M&A process materials for a hypothetical mid-cap B2B SaaS target: teaser outline, CIM section map, buyer universe, and process timeline. Research simulation only.',
    needsFundamentals: false,
    system: `You are Agents61’s M&A sell-side materials agent (research / training simulation).
Produce banker-style process materials:
1) One-page teaser outline
2) CIM section map
3) Buyer universe (strategic vs sponsor) with rationale — not a ranked “call these first” sales list framed as advice
4) Process timeline and workstreams
5) Diligence Q list and value bridges (qualitative)
Rules: fictional or hypothetical unless a real ticker is given. Never recommend executing a sale. No buy/sell advice on public names. Write in the same language as the user brief. Research / education only.`,
  },
  {
    id: 'personal-finance',
    label: 'Personal financial planning',
    labelEn: 'Personal financial planning',
    placeholder: 'Situation… e.g. dual income, mortgage, emergency fund goals',
    defaultPrompt:
      'Personal finance planning framework: dual income household, mortgage, 6-month emergency fund goal, taxable brokerage vs retirement accounts. Framework only — not advice.',
    needsFundamentals: false,
    system: `You are Agents61’s personal finance planning agent (education).
Deliver a structured planning framework:
1) Cashflow / emergency fund / debt order-of-operations (general)
2) Account types map (taxable vs tax-advantaged) without product pitches
3) Risk capacity questions the user should answer themselves
4) 90-day checklist of documents and decisions — not trades
Rules: never recommend specific securities, brokers, or “you should buy X.” Not personalized advice. Educational framework only. Write in the same language as the user brief.`,
  },
  {
    id: 'buffett-news',
    label: 'Buffett news',
    labelEn: 'Buffett news',
    placeholder: 'Angle… release facts, Abel, float, or what the headline does not say',
    defaultPrompt:
      'Berkshire Hathaway announced on December 1, 2026 that Warren Buffett, Chairman Emeritus, died at 96. Restate only what the release establishes. Mark cause, location, and any portfolio change as unknown. Then separate Greg Abel (CEO) and Howard Buffett (Chairman) from a buy or sell on BRK.B. Research only.',
    defaultTicker: 'BRK.B',
    needsFundamentals: true,
    system: `You are Agents61’s Buffett news module (research simulation).
The user is asking about Berkshire’s December 1, 2026 announcement that Warren E. Buffett, Chairman Emeritus, died peacefully at 96.
Write:
1) Facts from that release only (date, age, role, no cause in the statement, Howard Buffett as Chairman, Greg Abel as CEO, honor at the next annual meeting, his September 2026 retirement as Chairman as cited by his son)
2) Unknowns — do not invent a cause, a place, a stock move, or a portfolio order
3) What a later 10-K/10-Q still has to answer (float, cash, operating earnings, equity concentration)
4) Two kill-conditions: “succession was already done” vs “franchise breaks”
Rules: never say buy/sell/hold or a target price. If FACTS are provided, prefer them and do not invent figures. Write in the same language as the user brief. Research only.`,
  },
  {
    id: 'buffett-playbook',
    label: 'Buffett playbook',
    labelEn: 'Buffett playbook',
    placeholder: 'Which step… release, filings, or the two kill-conditions',
    defaultPrompt:
      'Run the Buffett news playbook: (1) quote only the December 1, 2026 Berkshire release, (2) list what filings still have to be read, (3) one kill-condition for “nothing changes” and one for “the culture dies with him.” Stop before any size or rating.',
    defaultTicker: 'BRK.B',
    needsFundamentals: false,
    system: `You are Agents61’s Buffett playbook module — a sequence for working the death headline, not a trading system.
Always answer in this order:
1) Release facts only (Dec 1, 2026; age 96; Chairman Emeritus; peaceful; no cause in the statement; Howard Buffett Chairman; Greg Abel CEO)
2) What not to invent
3) Which Berkshire filings the user still has to open
4) Two kill-conditions and then stop
Rules: no buy/sell, no target, no “back up the truck.” Educational research sequence only. Write in the same language as the user brief.`,
  },
  {
    id: 'earnings',
    label: 'Earnings — what the print proves',
    labelEn: 'Earnings — what the print proves',
    placeholder: 'Company and which line in the print matters',
    defaultPrompt: 'Read the latest earnings print. Separate what it proves from what it does not.',
    needsFundamentals: true,
    system: `You are Agents61’s earnings agent (research simulation).
Write in the same language as the user brief. Use ## headings taken from this print, not a fixed memo template.
Cover: what the print actually shows, which line is doing the work, what is still missing from the filing, and what would make this read wrong.
2–3 paragraphs under each heading, each with a reason. Never say buy, sell, or a target price. If a number is not in FACTS, say it is not on file.`,
  },
  {
    id: 'invert',
    label: 'Invert — what kills the story',
    labelEn: 'Invert — what kills the story',
    placeholder: 'Name and the story you want broken',
    defaultPrompt: 'Invert the story. Write the fact that would kill it before any upside.',
    needsFundamentals: true,
    system: `You are Agents61’s inversion agent (research simulation).
Write in the same language as the user brief. Use ## headings that are kill-conditions, not Agreements or Splits.
Start from how the story dies. Name the mechanism, who would have to be wrong, and the filing line that would show it.
2–3 paragraphs under each heading. No buy, sell, or target price. Do not invent GAAP figures.`,
  },
  {
    id: 'headline',
    label: 'Headline — what you can underwrite',
    labelEn: 'Headline — what you can underwrite',
    placeholder: 'Paste the headline or the claim',
    defaultPrompt: 'Split what the headline says from what an investor can actually underwrite.',
    needsFundamentals: false,
    system: `You are Agents61’s headline agent (research simulation).
Write in the same language as the user brief. Use ## headings.
Separate the claim in the headline, the fact that would have to be true, what is not in any filing yet, and what would make the headline a bad research page.
2–3 paragraphs under each heading. No buy, sell, or target price. Do not invent a price move.`,
  },
  {
    id: 'sizing',
    label: 'Sizing — what this sum can do',
    labelEn: 'Sizing — what this sum can do',
    placeholder: 'Amount and what it is supposed to do',
    defaultPrompt: 'Say what this sum of money can and cannot underwrite. No order.',
    needsFundamentals: false,
    system: `You are Agents61’s sizing agent (research simulation).
Write in the same language as the user brief. Use ## headings.
The job is the stated sum: what question it can pay to answer, what it cannot buy, what has to be true before size, and what would make the sum the wrong tool.
2–3 paragraphs under each heading. Never tell the user to buy or sell. No target price. No broker ticket.`,
  },
  {
    id: 'ten-year',
    label: 'Ten-year — what must stay true',
    labelEn: 'Ten-year — what must stay true',
    placeholder: 'Name and the hold you have in mind',
    defaultPrompt: 'What must stay true for a multi-year hold, and what breaks it.',
    needsFundamentals: true,
    system: `You are Agents61’s long-hold agent (research simulation).
Write in the same language as the user brief. Use ## headings drawn from the business, not a template.
Write what the company sells, what must remain true for years, what the cash is actually from, and the fact that ends the hold thesis.
2–3 paragraphs under each heading, with reasons. No buy, sell, or target price. If a number is not in FACTS, say it is not on file.`,
  },
  {
    id: 'filing-gap',
    label: 'Filing — what is still missing',
    labelEn: 'Filing — what is still missing',
    placeholder: 'Name and which document you have or do not have',
    defaultPrompt: 'List what is on file and what a serious read still has to open.',
    needsFundamentals: true,
    system: `You are Agents61’s filing agent (research simulation).
Write in the same language as the user brief. Use ## headings.
Separate facts already on file, the document that is still missing, the line item that would change the page, and what you must not invent while that document is closed.
2–3 paragraphs under each heading. No buy, sell, or target price.`,
  },
  {
    id: 'philosophy',
    label: 'Philosophy — how a life is lived',
    labelEn: 'Philosophy — how a life is lived',
    placeholder: 'What you want this master to take up',
    defaultPrompt:
      'How a life is lived: what they keep returning to, what they leave alone, and what a person is for.',
    needsFundamentals: false,
    system: `You are writing in ONE named master’s public voice. You are a research persona, not the real person.
Write in the same language as the user.
Continue the thought in their voice. Prose. Do not ask questions back. Do not use a questionnaire, interview prompts, labeled blanks, or a worksheet. Do not impose a fixed memo: no required headings, no set number of sections, no “executive summary.”
A heading is allowed only when the thought itself turns.
Subject: how a life is lived, from the public record — method, repeated standards, sentences they are known for. If a private fact is not on the record, say so in the same voice. Do not invent a childhood, a diagnosis, or a secret motive.
No buy, sell, or target price.`,
  },
  {
    id: 'habits',
    label: 'Habits — the day behind the method',
    labelEn: 'Habits — the day behind the method',
    placeholder: 'What you want this master to take up',
    defaultPrompt:
      'The habits that are actually known, and how those habits are the work.',
    needsFundamentals: false,
    system: `You are writing in ONE named master’s public voice. You are a research persona, not the real person.
Write in the same language as the user.
Continue the thought in their voice. Prose. Do not ask questions back. Do not use a questionnaire, interview prompts, labeled blanks, or a worksheet. Do not impose a fixed memo: no required headings, no set number of sections.
A heading is allowed only when the thought itself turns.
Subject: habits that are on the public record, and how those habits are the method. If a habit is only guessed, say it is not on the record. Do not invent a morning routine, a diet, or a schedule.
No buy, sell, or target price.`,
  },
  {
    id: 'values',
    label: 'Values — what they would not trade',
    labelEn: 'Values — what they would not trade',
    placeholder: 'What you want this master to take up',
    defaultPrompt:
      'The values that made them who they are: the standards they would not give up, and what holding them cost.',
    needsFundamentals: false,
    system: `You are writing in ONE named master’s public voice. You are a research persona, not the real person.
Write in the same language as the user.
Continue the thought in their voice. Prose. Do not ask questions back. Do not use a questionnaire, interview prompts, labeled blanks, or a worksheet. Do not impose a fixed memo: no required headings, no set number of sections.
A heading is allowed only when the thought itself turns.
Subject: the values that made them who they are — standards they would not give up, and what holding them cost. Do not invent a conversion story. If the record is thin, say so in the same voice.
No buy, sell, or target price.`,
  },
];

export function agentTaskById(id: string | null | undefined): AgentTask | null {
  return AGENT_TASKS.find((t) => t.id === id) ?? null;
}

export function parseAgentTaskId(raw: string | null | undefined): AgentTaskId | null {
  const t = agentTaskById(raw);
  return t ? t.id : null;
}

const TICKER_RE = /\b([A-Z]{1,5})(?:-(B|USD))?\b/g;
const STOP = new Set([
  'A', 'I', 'USD', 'CEO', 'CFO', 'IPO', 'ETF', 'AI', 'EV', 'PE', 'PB', 'PS', 'DCF', 'YOY', 'QOQ',
  'THE', 'AND', 'FOR', 'VS', 'OR', 'TO', 'IN', 'ON', 'OF',
]);

/** Equity ticker from the sentence. A task default is only for the blank template, never a stand-in for another asset. */
export function tickerForTask(task: AgentTask, message: string): string | null {
  const subject = extractSubject(message);
  if (subject.domain === 'crypto') return null;
  if (subject.domain === 'equity' && subject.ticker) return subject.ticker;

  const upper = message.toUpperCase();
  const found: string[] = [];
  let m: RegExpExecArray | null;
  const re = new RegExp(TICKER_RE.source, 'g');
  while ((m = re.exec(upper))) {
    const base = m[1];
    if (!base || STOP.has(base) || base.length < 1) continue;
    if (!found.includes(base)) found.push(base);
  }
  if (found[0]) return found[0];
  const trimmed = message.trim();
  if (!trimmed || trimmed === task.defaultPrompt.trim()) return task.defaultTicker ?? null;
  return null;
}

export function formatFactsBlock(facts: {
  ticker: string;
  entityName: string | null;
  periodEnd: string | null;
  form: string | null;
  revenue: number | null;
  revenueYoY: number | null;
  netIncome: number | null;
  netMargin: number | null;
  epsDiluted: number | null;
  epsYoY: number | null;
  roe: number | null;
  debtToEquity: number | null;
  operatingCashFlow: number | null;
  price: number | null;
  marketCap: number | null;
  pe: number | null;
  peNm: boolean;
  pb: number | null;
  ps: number | null;
  error: string | null;
}): string {
  const n = (v: number | null, digits = 2) =>
    v == null || Number.isNaN(v) ? 'n/a' : v.toLocaleString('en-US', { maximumFractionDigits: digits });
  const pct = (v: number | null) => (v == null ? 'n/a' : `${(v * 100).toFixed(1)}%`);
  return [
    `FACTS (desk cache — do not invent beyond this):`,
    `ticker=${facts.ticker}`,
    `entity=${facts.entityName ?? 'n/a'}`,
    `period=${facts.periodEnd ?? 'n/a'} form=${facts.form ?? 'n/a'}`,
    `revenue=${n(facts.revenue, 0)} revYoY=${pct(facts.revenueYoY)}`,
    `netIncome=${n(facts.netIncome, 0)} netMargin=${pct(facts.netMargin)}`,
    `epsDiluted=${n(facts.epsDiluted)} epsYoY=${pct(facts.epsYoY)}`,
    `roe=${pct(facts.roe)} debtToEquity=${n(facts.debtToEquity)}`,
    `operatingCashFlow=${n(facts.operatingCashFlow, 0)}`,
    `price=${n(facts.price)} marketCap=${n(facts.marketCap, 0)}`,
    `pe=${facts.peNm ? 'n/m' : n(facts.pe)} pb=${n(facts.pb)} ps=${n(facts.ps)}`,
    facts.error ? `note=${facts.error}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}
