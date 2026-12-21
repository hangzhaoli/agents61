/**
 * Narrative case studies — life problem → desk loop → broker outcome.
 * Hypothetical illustrations for education. Not advice; not audited customer P&L.
 */

export type CasePerson = {
  name: string;
  age: number;
  role: string;
  city: string;
  avatarInitials: string;
  tags: string[];
};

export type CaseBeat = {
  day: string;
  title: string;
  body: string;
  artifact?: {
    kind: 'mandate' | 'ask' | 'clerk' | 'paper' | 'broker' | 'outcome';
    label: string;
    content: string;
  };
};

export type CaseOutcomeRow = {
  sleeve: string;
  cost: string;
  end: string;
  pnl: string;
};

export type CaseStory = {
  slug: string;
  path: string;
  title: string;
  description: string;
  keyword: string;
  eyebrow: string;
  h1: string;
  hook: string;
  person: CasePerson;
  stakes: { label: string; value: string }[];
  problem: string;
  impulse: string;
  beats: CaseBeat[];
  allocation: { label: string; amount: string; note: string }[];
  outcomePath: string;
  outcomeRows: CaseOutcomeRow[];
  outcomeTotal: { label: string; value: string; sub: string };
  counterfactual: string;
  takeaways: string[];
  related: { label: string; href: string }[];
};

export const CASE_STORIES: CaseStory[] = [
  {
    slug: 'priya-kindergarten-ai',
    path: '/cases/priya-kindergarten-ai',
    title: 'Case: Priya keeps the kindergarten deposit — and still compounds AI',
    description:
      'Hypothetical case: a Bay Area eng manager protects a $12k kindergarten deposit, runs Agents61 Mandate + isolated briefs, then sizes AI exposure at her broker. Research simulation — not advice.',
    keyword: 'AI investing case study kindergarten deposit',
    eyebrow: 'Case study · Life constraint → desk → broker',
    h1: 'Priya had $48k in RSUs and a kindergarten deposit she could not lose',
    hook: 'The group chat said all-in NVIDIA. Her daughter’s school needed $12k still sitting there in twelve months. Agents61 did not click buy — it forced a constitution, kill-conditions, and paper before the broker ticket.',
    person: {
      name: 'Priya N.',
      age: 38,
      role: 'Engineering manager',
      city: 'Bay Area, US',
      avatarInitials: 'PN',
      tags: ['Intermediate investor', 'RSU liquidity event', 'Family cash deadline'],
    },
    stakes: [
      { label: 'New cash (after-tax RSUs)', value: '$48,000' },
      { label: 'Existing brokerage', value: '~$160,000' },
      { label: 'Hard floor (kindergarten)', value: '$12,000' },
      { label: 'Horizon to deposit', value: '12 months' },
    ],
    problem:
      'She wanted to participate in the AI equity cycle without turning a school deadline into a margin-of-error trade. The real KPI was not “beat NVDA Twitter” — it was: deposit intact, sleep intact, upside only inside written rules.',
    impulse:
      'A friend thread: park the entire $48k in NVDA tonight or “you’ll regret it.” That impulse is the product’s enemy — fluency without a constitution.',
    beats: [
      {
        day: 'Day 0 · Night',
        title: 'Name the life constraint before the ticker',
        body: 'Priya wrote one sentence on paper: “In twelve months, $12k cash-equivalent for kindergarten must still exist. Everything else may take market risk.” Only then did she open the desk.',
      },
      {
        day: 'Day 0 · Mandate',
        title: 'Constitution, not a vibe',
        body: 'She pasted rules into Mandate so Always-on Scan and Paper Follow had something to breach against. Masters research ideas; Mandate is her life.',
        artifact: {
          kind: 'mandate',
          label: 'Mandate (plain language)',
          content: `Kindergarten cash floor: $12,000 — never touch.
New $48k: single name ≤ 8% of total equity book; AI theme sleeve ≤ 20%; cash floor ≥ 12% of book.
Forbidden: 3x ETFs, naked short options, averaging down after a thesis break.
Kill rule: two consecutive hyperscaler AI-capex guide cuts, OR NVDA −35% from my cost without a written re-underwrite → cut the name in half. No “buy the dip” override.`,
        },
      },
      {
        day: 'Day 0 · Ask',
        title: 'Ask for falsifiers, not a buy button',
        body: 'Isolated seats wrote alone. The clerk stacked splits. Priya ignored eloquence and kept only what could kill the plan inside ninety days.',
        artifact: {
          kind: 'ask',
          label: 'Desk prompt',
          content: `I have $48k new cash and a hard $12k kindergarten deposit in 12 months.
Help me research AI equity exposure (NVDA / platforms / SMH) under that constraint.
Isolated briefs. Force 90-day falsifiers: capex pauses, ASIC share shift, financing/guarantee stress, margin compression.
Do not tell me to buy. End in kill-conditions and sizing questions for my Mandate.`,
        },
      },
      {
        day: 'Day 0 · Clerk',
        title: 'Read the split, not the average',
        body: 'Growth language still liked pricing power. Cycle and red-team seats refused to let “AI forever” erase buyer ROIC risk. That disagreement is what she paid for.',
        artifact: {
          kind: 'clerk',
          label: 'Clerk stack (compressed)',
          content: `Growth seats: stack demand intact — but all-in single-name size is a life risk, not an industry risk.
Macro / cycle seats: monetization may lag depreciation; multiple compression can hit before earnings break.
Red team: simultaneous cloud capex cuts + unexplained gross-margin pressure = exit trigger under her Mandate.
Clerk: agreements on “AI infrastructure matters”; split on whether $48k concentration survives a school deadline.`,
        },
      },
      {
        day: 'Day 0 · Paper',
        title: 'Rehearse the drawdown she claims she can stomach',
        body: 'On the virtual $100k book she stress-tested “NVDA −35% with deposit cash ring-fenced.” Only after the tape looked survivable did she open the broker.',
        artifact: {
          kind: 'paper',
          label: 'Paper check',
          content: `Ring-fence $12k outside risk book.
Risk book $36k split across NVDA / one platform name / SMH.
Simulate NVDA −35%: deposit still funded; Mandate breach alerts fire on Always-on Scan (manual) — no auto-orders.`,
        },
      },
      {
        day: 'Day 1 · Broker',
        title: 'Execute outside Agents61',
        body: 'Tickets at her custodian. Agents61 never routed the order. She sized to rules, not to the group chat.',
        artifact: {
          kind: 'broker',
          label: 'Broker tickets (her decision)',
          content: `$12,000 → short-duration cash / T-bill sleeve (deposit vault)
$12,000 → NVDA
$12,000 → large-cap AI platform (e.g. MSFT — her pick after filings)
$12,000 → SMH (basket sleeve)
Always-on: weekly manual Scan for Mandate breaches only.`,
        },
      },
      {
        day: 'Month 12',
        title: 'Settle the life KPI and the P&L',
        body: 'On a mild bull path for AI sleeves, the risk book compounded while the deposit vault stayed boring — and funded. That boring line is the point of the case.',
        artifact: {
          kind: 'outcome',
          label: 'Hypothetical path A (illustration)',
          content: `Deposit vault ~ +4%.
NVDA sleeve ~ +45%.
Platform sleeve ~ +22%.
SMH sleeve ~ +28%.
Total new-cash book ~ $59.9k vs $48k start → about +$11.9k.
Kindergarten $12k still present. Sleep mostly intact.`,
        },
      },
    ],
    allocation: [
      { label: 'Deposit vault', amount: '$12,000', note: 'Cash / T-bills — untouchable' },
      { label: 'NVDA', amount: '$12,000', note: 'Single-name AI infra — Mandated size' },
      { label: 'Platform name', amount: '$12,000', note: 'Hyperscaler / AI attach story' },
      { label: 'SMH', amount: '$12,000', note: 'Basket — not one narrative' },
    ],
    outcomePath: 'Hypothetical mild-bull path (for storytelling). Markets can do the opposite.',
    outcomeRows: [
      { sleeve: 'Deposit vault', cost: '$12,000', end: '~$12,480', pnl: '+$480' },
      { sleeve: 'NVDA', cost: '$12,000', end: '~$17,400', pnl: '+$5,400' },
      { sleeve: 'Platform', cost: '$12,000', end: '~$14,640', pnl: '+$2,640' },
      { sleeve: 'SMH', cost: '$12,000', end: '~$15,360', pnl: '+$3,360' },
    ],
    outcomeTotal: {
      label: 'New-cash book',
      value: '~$59,880',
      sub: 'About +$11,880 vs $48,000 start — deposit intact',
    },
    counterfactual:
      'All-in $48k NVDA: a −40% air-pocket before any rebound can erase ~$19k on paper and psychologically raid the kindergarten line — even if the stock later recovers. Priya’s path trades some upside for a funded school deadline. That trade is the product of Mandate, not of a tip.',
    takeaways: [
      'Life cash floors beat ticker fluency.',
      'Ask for falsifiers; never for a buy button.',
      'Paper the drawdown you claim you can survive.',
      'Execute at the broker; Agents61 stays research + rehearsal.',
      '“Real money” here means deposit kept + rule-bound compounding — not a guaranteed return.',
    ],
    related: [
      { label: 'How to invest in AI stocks', href: '/how-to-invest-in-ai-stocks' },
      { label: 'Mandate', href: '/ai-mandate-investing' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: 'Paper $100k', href: '/paper-trading-account' },
      { label: 'Red-team a thesis', href: '/use-cases/red-team-a-thesis' },
      { label: 'Using AI to trade stocks', href: '/using-ai-to-trade-stocks' },
    ],
  },
];

export function getCaseStory(slug: string) {
  return CASE_STORIES.find((c) => c.slug === slug);
}
