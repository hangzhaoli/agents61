/**
 * Market-level outputs for pipeline steps 1–3.
 * US-first fixtures (research niche). Research simulation, not live data.
 * Refreshed for late-2026 board context.
 */

export const CYCLE_SNAPSHOT = {
  temperature: 58,
  phase: 'Late Expansion → Cool',
  dalio:
    'Short-term debt cycle still warm; policy rates no longer one-way up. Soft-landing odds rose, but long-term debt remains high — not crisis pricing.',
  marks:
    'Pendulum left midpoint toward optimism after the summer rally; AI winners priced as if the cycle never turns.',
  templeton:
    'Pessimism lives in rate-sensitive value and China ADRs — not in the AI complex. That is not maximum pessimism for the whole market.',
  updated: 'Oct 2026 board reading · research sim',
  scenarios: [
    { id: 'boom', label: 'Boom', probability: 14 },
    { id: 'recovery', label: 'Soft landing', probability: 36 },
    { id: 'stagflation', label: 'Stagflation', probability: 22 },
    { id: 'recession', label: 'Recession', probability: 28 },
  ],
};

export const TREND_THEMES = [
  {
    id: 'ai-power',
    title: 'AI is still a power + infra story, not only a chip story',
    sponsor: 'cathie-wood',
    validator: 'philippe-laffont',
    strength: 8,
    industries: ['Semiconductors', 'Power', 'Cloud'],
  },
  {
    id: 'orbit-economy',
    title: 'Listed space / launch (SPCX window) is a new era-trend sleeve',
    sponsor: 'cathie-wood',
    validator: 'ron-baron',
    strength: 7,
    industries: ['Aerospace', 'Satellite', 'Defense'],
  },
  {
    id: 'quality-at-a-price',
    title: 'Quality compounders re-price when growth scarcity fades',
    sponsor: 't-rowe-price',
    validator: 'ken-fisher',
    strength: 7,
    industries: ['Consumer staples', 'Healthcare', 'Software'],
  },
  {
    id: 'fintech-reset',
    title: 'Payments and consumer fintech are still sorting winners from zombies',
    sponsor: 'chase-coleman',
    validator: 'david-tepper',
    strength: 6,
    industries: ['Payments', 'Banks', 'Internet'],
  },
  {
    id: 'em-adr',
    title: 'EM opportunity still routes through US-listed ADRs, not A-share desks',
    sponsor: 'mark-mobius',
    validator: 'li-lu',
    strength: 5,
    industries: ['EM internet', 'Energy', 'China ADR'],
  },
];

export type CandidateTrack = 'value' | 'growth';

export interface Candidate {
  ticker: string;
  name: string;
  track: CandidateTrack;
  sponsor: string;
  reason: string;
}

/** One name per selection master — dual-track pool, US listings. Oct 2026 refresh. */
export const CANDIDATES: Candidate[] = [
  {
    ticker: 'KO',
    name: 'Coca-Cola',
    track: 'value',
    sponsor: 'benjamin-graham',
    reason: 'Cash-flow staple; margin of safety from price, not the brand story.',
  },
  {
    ticker: 'BRK-B',
    name: 'Berkshire Hathaway',
    track: 'value',
    sponsor: 'warren-buffett',
    reason: 'Cash + insurance float + capital allocation — still the quality template.',
  },
  {
    ticker: 'JPM',
    name: 'JPMorgan',
    track: 'value',
    sponsor: 'walter-schloss',
    reason: 'Franchise bank at a book-aware price — balance sheet first, narrative second.',
  },
  {
    ticker: 'XOM',
    name: 'Exxon Mobil',
    track: 'value',
    sponsor: 'john-neff',
    reason: 'Cash return + low relative multiple — energy GARP, not a climate debate.',
  },
  {
    ticker: 'UNH',
    name: 'UnitedHealth',
    track: 'value',
    sponsor: 'seth-klarman',
    reason: 'Policy overhang vs. cash engine — special-situation health, not a tip.',
  },
  {
    ticker: 'COST',
    name: 'Costco',
    track: 'value',
    sponsor: 'chuck-akre',
    reason: 'Membership model + reinvestment + people — three-legged stool sample.',
  },
  {
    ticker: 'MSFT',
    name: 'Microsoft',
    track: 'value',
    sponsor: 'terry-smith',
    reason: 'High return on capital; Azure/AI spend must still earn its keep.',
  },
  {
    ticker: 'T',
    name: 'AT&T',
    track: 'value',
    sponsor: 'hetty-green',
    reason: 'Extreme cheapness — debt and free cash flow must be judged separately.',
  },
  {
    ticker: 'AAPL',
    name: 'Apple',
    track: 'value',
    sponsor: 'duan-yongping',
    reason: 'Services mix + installed base; buy the company, not the weekly chart.',
  },
  {
    ticker: 'PDD',
    name: 'PDD Holdings',
    track: 'value',
    sponsor: 'li-lu',
    reason: 'China consumer ADR inside competence circle — governance and ADR risk stay on the page.',
  },

  {
    ticker: 'SHOP',
    name: 'Shopify',
    track: 'growth',
    sponsor: 'peter-lynch',
    reason: 'Commerce platform you can see in daily life — classify growth first.',
  },
  {
    ticker: 'AVGO',
    name: 'Broadcom',
    track: 'growth',
    sponsor: 'bill-miller',
    reason: 'Custom silicon + networking — competitiveness after the AI narrative curve.',
  },
  {
    ticker: 'NVDA',
    name: 'NVIDIA',
    track: 'growth',
    sponsor: 'julian-robertson',
    reason: 'Still the AI long sample; selection ≠ chase the high.',
  },
  {
    ticker: 'AMZN',
    name: 'Amazon',
    track: 'growth',
    sponsor: 'andreas-halvorsen',
    reason: 'AWS + retail operating leverage — core large-cap growth holding sample.',
  },
  {
    ticker: 'META',
    name: 'Meta',
    track: 'growth',
    sponsor: 'stephen-mandel',
    reason: 'Ads recovery + AI spend — growth and capital intensity on the same name.',
  },
  {
    ticker: 'CRM',
    name: 'Salesforce',
    track: 'growth',
    sponsor: 'lee-ainslie',
    reason: 'Enterprise software with AI attach — fundamentals over the slide deck.',
  },
  {
    ticker: 'UBER',
    name: 'Uber',
    track: 'growth',
    sponsor: 'bill-ackman',
    reason: 'Platform cash flow + still-debatable capital return story.',
  },
  {
    ticker: 'SQ',
    name: 'Block',
    track: 'growth',
    sponsor: 'david-tepper',
    reason: 'Fintech reset candidate — split Cash App from the hardware drag.',
  },
  {
    ticker: 'SPCX',
    name: 'SpaceX (listed window)',
    track: 'growth',
    sponsor: 'mohnish-pabrai',
    reason: 'Listed launch / Starlink sample — high concentration, high complexity; not a tip.',
  },
  {
    ticker: 'MU',
    name: 'Micron',
    track: 'growth',
    sponsor: 'joel-greenblatt',
    reason: 'Memory cycle + AI demand — ROC and special-situation reading.',
  },
];

export const HOW_TO_BUY = {
  headline: 'After you pick a name (timing + exit come later)',
  rules: [
    'This list is a research starting pool — not an order ticket.',
    'A name on the list is not a buy. Timing needs its own trigger.',
    'Paper first (Shares / Contract / $100k Follow). Live size is your decision at your broker.',
  ],
};
