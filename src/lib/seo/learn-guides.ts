import type { LearnGuide } from '@/lib/seo/hub-types';

export const LEARN_GUIDES: LearnGuide[] = [
  {
    slug: 'first-sitting',
    title: 'First sitting on the desk',
    description:
      'Newcomer path: one ticker, a paper book, crypto on its own desk. The long tutorial lives on the blog.',
    h1: 'First sitting — three steps, then the long tutorial',
    minutes: 6,
    intro:
      'Open the desk, refuse a weak idea, and rehearse one rule on paper. Agents61 does not pay you and does not place trades. The 18-minute walkthrough is the blog tutorial.',
    steps: [
      {
        heading: 'Convene one ticker',
        body: 'Register if you need an account, open the dashboard, and leave the method on Isolated. Run one US name you already understand. Read the split between seats. Write the fact that would make you sell before you look at any percentage.',
      },
      {
        heading: 'Match a paper book',
        body: 'Open US quant and load the same symbol. Shares is long-only stock. Contract is a financed long-short simulation on daily bars, not a listed future. The options wheel uses model premiums, not a live options chain. Read drawdown before return. None of the books send an order.',
      },
      {
        heading: 'Keep crypto on its own desk',
        body: 'Bitcoin and the other liquid pairs live on the blockchain board as a paper perpetual. Do not force a stock multiple onto them, and do not size a real exchange account from the paper tape. When you want the full operating rhythm, read the blog tutorial.',
      },
    ],
    next: [
      { label: 'Full tutorial (blog)', href: '/blog/how-to-use-agents61-to-make-money' },
      { label: 'US quant paper books', href: '/research/us-quant' },
      { label: 'Blockchain paper perpetual', href: '/research/crypto' },
      { label: 'Run the $100k paper desk', href: '/learn/run-paper-100k-desk' },
      { label: 'Research a stock in 20 minutes', href: '/learn/research-a-stock-in-20-minutes' },
    ],
    ctaTitle: 'Open the desk and run the first sitting',
    ctaBody:
      'Create an account, convene one ticker, and stop after a written kill-condition. Research simulation, not a trade ticket.',
    ctaHref: '/dashboard?entry=analyze',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Danalyze',
  },
  {
    slug: 'research-a-stock-in-20-minutes',
    title: 'Research a stock in 20 minutes',
    description: 'A short path: tape, convene, clerk stack, invert. No buy button at the end.',
    h1: 'Research a stock in 20 minutes — then stop',
    minutes: 8,
    intro:
      'This is a homework drill, not a trading session. Pull the quote elsewhere, staff the desk, read splits, write one kill-condition, then stop — before fluency turns into a false sense of completion.',
    steps: [
      {
        heading: 'Get the quote elsewhere',
        body: 'Yahoo, your broker, or Koyfin for last price, a quick chart, and a path to filings. Agents61 is not the tape. Confirm the ticker exists and you are looking at the right share class before you spend seats.',
      },
      {
        heading: 'Open the desk and pick a mode',
        body: 'Register if you need an account, then ask the committee with the ticker. Use Isolated unless the question is clearly a sequence (trend → cycle → selection → debate). Empty seats stay empty — that is the product.',
      },
      {
        heading: 'Read the clerk stack first',
        body: 'Agreements before poetry. Splits before the most eloquent seat. If the stack is thin, the run was thin — do not paper over it with a fluent paragraph from one master.',
      },
      {
        heading: 'Force one kill-condition — then stop',
        body: 'Write what would invalidate the idea in one sentence. If you cannot, you are not done. Do not end the drill with a buy button. Size and execution stay outside Agents61.',
      },
    ],
    next: [
      { label: 'How to research a stock (long)', href: '/blog/how-to-research-a-stock' },
      { label: 'Invert a thesis', href: '/learn/invert-a-thesis' },
      { label: 'Read a clerk stack', href: '/learn/read-a-committee-stack' },
    ],
    ctaTitle: 'Register and run the 20-minute drill on a real ticker',
    ctaBody:
      'Create an account, staff isolated seats, and read the clerk stack. Same rule as this guide: stop after one kill-condition — research simulation, not a trade ticket.',
  },
  {
    slug: 'invert-a-thesis',
    title: 'Invert an investment thesis',
    description: 'A short inversion drill using the debate seats.',
    h1: 'Invert the thesis before you size',
    minutes: 6,
    intro:
      'Inversion is cheaper before size than after. Use debate seats so the bull narrative cannot edit the bear narrative. The output is kill-conditions — not a sell order.',
    steps: [
      {
        heading: 'State the leftover belief in one sentence',
        body: 'If it takes a paragraph, you do not have a belief. You have a mood. Write the sentence you would be embarrassed to be wrong about.',
      },
      {
        heading: 'Convene with debate in mind',
        body: 'Ask what kills it: earnings quality, leverage, cycle, governance, customer concentration. Staff dedicated debate seats — do not rely on remembering to prompt a chatbot.',
      },
      {
        heading: 'Do not average the bear',
        body: 'A 60/40 split is information. A blended “cautiously optimistic” is not. Read the clerk stack for named disagreement, then decide whether the leftover belief still deserves size.',
      },
    ],
    next: [
      { label: 'Red-team use case', href: '/use-cases/red-team-a-thesis' },
      { label: 'Red-team NVDA', href: '/blog/how-to-red-team-nvda' },
    ],
    ctaTitle: 'Register and invert a thesis you already like',
    ctaBody:
      'Create an account and staff debate seats before you size. Kill-conditions stay on the page — research simulation, not a sell ticket.',
  },
  {
    slug: 'convene-isolated-vs-handoff',
    title: 'Isolated vs division of labor',
    description: 'When to flip the method toggle.',
    h1: 'Pick Isolated or Division of labor — then leave it alone',
    minutes: 5,
    intro:
      'Two writing modes. One default. Do not thrash the toggle mid-run. Isolation prevents peeking; handoff sequences the question without turning peers into a group chat.',
    steps: [
      {
        heading: 'Isolated is the default',
        body: 'One ticker, many methods, no peeking. Use this most days. Buffett and Wood can disagree without either reading the other’s draft. The clerk stacks after.',
      },
      {
        heading: 'Handoff when the question is a sequence',
        body: 'Trend → cycle → selection → debate. Later groups may read earlier notes. That is useful when regime context should constrain selection — not when you want pure method independence.',
      },
      {
        heading: 'Never 61²',
        body: 'Peers in a group still cannot see each other. That is not a bug. A full mesh debate is theater, not a committee.',
      },
    ],
    next: [
      { label: 'Full note', href: '/blog/isolated-vs-division-of-labor' },
      { label: 'Isolated briefs use case', href: '/use-cases/isolated-briefs' },
    ],
  },
  {
    slug: 'read-a-committee-stack',
    title: 'How to read a clerk stack',
    description: 'Read splits before the eloquent seat.',
    h1: 'Read the stack like minutes, not a blog',
    minutes: 5,
    intro:
      'The clerk does not vote. It records. Treat the stack as meeting minutes: structure first, rhetoric last.',
    steps: [
      {
        heading: 'Agreements first',
        body: 'If nothing agrees, you have noise or a bad run. Shared kill-conditions or shared facts are the useful kind of agreement — not a fake consensus rating.',
      },
      {
        heading: 'Splits second',
        body: 'Name the methods that diverged. That is the product. A growth seat and a value seat disagreeing is information, not a bug to average away.',
      },
      {
        heading: 'Eloquence last',
        body: 'A beautiful paragraph from one seat is not a vote. Do not let the best writer become the room. Size stays yours; the stack stays split.',
      },
    ],
    next: [{ label: 'Independent then assembled', href: '/blog/independent-then-assembled' }],
  },
  {
    slug: 'crypto-without-fake-pe',
    title: 'Crypto research without a fake P/E',
    description: 'Use the on-chain board. Do not invent a multiple.',
    h1: 'Do not paste a stock template on BTC',
    minutes: 6,
    intro:
      'Wrong units are a product defect. The crypto board exists so seats ask settlement, fees, issuance, and classification questions — not owner earnings that do not exist.',
    steps: [
      {
        heading: 'Open the crypto board',
        body: 'Not the US equity convene with a ticker hack. Use the on-chain desk so the template cannot smuggle equity language into a token.',
      },
      {
        heading: 'Ask in the right units',
        body: 'Settlement asset, monetary premium, fees, issuance, energy and classification risk — not a pasted P/E. Write the question so a seat that invents a multiple fails the brief.',
      },
      {
        heading: 'Allow inconclusive',
        body: 'A seat that invents a P/E has failed the product. Missing metrics should stay inconclusive. Execution still lives on your exchange — Agents61 does not route orders.',
      },
    ],
    next: [
      { label: 'Crypto hub', href: '/research/crypto' },
      { label: 'Longer note', href: '/blog/crypto-research-not-pe' },
      { label: 'Use case', href: '/use-cases/crypto-on-chain-desk' },
    ],
  },
  {
    slug: 'pick-a-desk-tier',
    title: 'Pick a desk tier',
    description: '16 / 29 / 48 / 61 — you pay for seats, not a louder chat.',
    h1: 'Pay for how many seats run',
    minutes: 4,
    intro:
      'Tiers unlock staffing. Locked seats stay dark. Partners is compute and priority — not extra costume names.',
    steps: [
      {
        heading: 'Analyst 16 / $19',
        body: 'Working desk. Enough to see isolation work on a real ticker without paying for the full 61.',
      },
      {
        heading: 'Associate 29 / $49',
        body: 'Bridge tier. More specialists, still not every seat. Use when 16 feels thin on domain coverage.',
      },
      {
        heading: 'Principal 48 / $79',
        body: 'Expanded committee. Most methodologies unlocked; a few remain dark. Still pays for empty chairs on purpose.',
      },
      {
        heading: 'Committee $149 or Partners $349',
        body: 'All 61. Partners is compute and priority, not extra names. You still get isolation and a clerk — not a louder group chat.',
      },
    ],
    next: [
      { label: 'Seating note', href: '/blog/seating-3-16-61' },
      { label: 'Pricing', href: '/pricing' },
    ],
    ctaTitle: 'Register, then pick seating on pricing',
    ctaBody:
      'Create an account to open the desk. Choose how many seats run on /pricing — you pay for staffing, not a composite rating.',
    ctaHref: '/pricing',
    ctaGuestHref: '/register?next=%2Fpricing',
  },
  {
    slug: 'probability-gap-research',
    title: 'Research a prediction-market probability gap',
    description:
      'A short path: import Polymarket odds, run Agents61, read the gap, invert, watchlist. No bet ticket.',
    h1: 'Research a probability gap in 15 minutes — then stop',
    minutes: 8,
    intro:
      'Polymarket sets the mid. Agents61 researches whether that probability holds under independent seats. Gaps are disagreement — not a Buy YES instruction. Stop after watchlist.',
    steps: [
      {
        heading: 'Get the market mid from Polymarket',
        body: 'Copy an /event/… or /market/… URL from Polymarket. Note the YES mid and resolution wording. Agents61 is not the exchange and will not open a wallet for you.',
      },
      {
        heading: 'Import and read Market vs Agents61',
        body: 'Paste on /predictions (or open Top Gaps / Scanner). Note YES%, Agents61 estimate, range, and the Gap. A single point estimate without a range is a lie of precision — read the range.',
      },
      {
        heading: 'Read why wrong AND why right',
        body: 'A one-sided gap report is marketing. Resolution risk, information risk, and invalidation come before any “edge” story. If resolution wording is ambiguous, treat the gap as research noise until clarified.',
      },
      {
        heading: 'Watchlist, do not wallet — then stop',
        body: 'Track whether the mid moves toward Agents61. Do not treat a gap as a buy YES instruction. Free desks get one Analyze; paid desks add news layer and Pro Clerk. Execution stays on Polymarket if you trade at all.',
      },
    ],
    next: [
      { label: 'Prediction Markets', href: '/predictions' },
      { label: 'Hunt gaps use case', href: '/use-cases/hunt-probability-gaps' },
      { label: 'vs Polymarket', href: '/compare/polymarket' },
      { label: 'Blog: Polymarket odds vs AI', href: '/blog/polymarket-odds-vs-ai-research' },
    ],
    ctaTitle: 'Register and research your first probability gap',
    ctaBody:
      'Create an account to open Prediction Markets, run Analyze, and watchlist mids. Keep Polymarket for trading — Agents61 stays research-only.',
    ctaHref: '/predictions',
    ctaGuestHref: '/register?next=%2Fpredictions',
  },
  {
    slug: 'use-ai-investing-bot-loop',
    title: 'Use the AI investing bot loop',
    description:
      'Mandate → Ask/News → Build → Always-on → Proof → Paper Follow. How to operate Agents61 as an AI investing bot.',
    h1: 'Operate the AI investing bot loop — then stop before the broker',
    minutes: 12,
    intro:
      'This is the investing-bot operating rhythm. You leave with a Mandate, a falsifier, and optional paper lots — not a live order.',
    steps: [
      {
        heading: 'Write Mandate',
        body: 'Open /dashboard?entry=mandate. Plain language: max % per name, cash floor, forbidden list. Parse & save. This is your constitution.',
      },
      {
        heading: 'Ask · Research · News',
        body: 'On Home, dig logic with unlocked masters or Research presets. Use News Comment to hunt opportunities in headlines.',
      },
      {
        heading: 'Build a draft',
        body: 'Open Build. Describe the rule. Save entry/exit/size/falsifier. Optionally push into Mandate.',
      },
      {
        heading: 'Always-on Scan + Proof',
        body: 'Scan for mandate breaches, stops, and moves. Check Proof checklist and paper tape. Fix before you fantasize about size.',
      },
      {
        heading: 'Follow on paper — then broker',
        body: 'US strategies or Quant Lab → Follow into $100k paper. Sync marks. Trade only at your broker if you still believe the falsifier holds.',
      },
    ],
    next: [
      { label: 'AI investing bot hub', href: '/ai-investing-bot' },
      { label: 'How-to SEO page', href: '/how-to-use-ai-investing-bot' },
      { label: 'First sitting', href: '/learn/first-sitting' },
      { label: 'Paper $100k', href: '/learn/run-paper-100k-desk' },
    ],
    ctaTitle: 'Start the loop on Mandate',
    ctaBody: 'Register and write how you invest before chasing a tip.',
    ctaHref: '/dashboard?entry=mandate',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dmandate',
  },
  {
    slug: 'meet-61-investing-masters',
    title: 'Meet the 61 investing masters',
    description:
      'How master seats work: methodology cards, unlock tiers, isolation, clusters (value / growth / macro).',
    h1: 'Meet the 61 investing masters — seats, not celebrities',
    minutes: 7,
    intro:
      'Each seat is a public-text methodology — not an endorsement by the living person. Locked seats stay empty. That is the product.',
    steps: [
      {
        heading: 'Open the directory',
        body: 'Browse /masters for all 61. Open a slug page for quote, method, and pipeline role.',
      },
      {
        heading: 'Know your unlock count',
        body: 'Analyst 16, Associate 29, Principal 48, Committee/Partners 61. You pay for staffing, not a louder chat.',
      },
      {
        heading: 'Run Isolated first',
        body: 'Ask on Home. Seats cannot see each other until the clerk. Read splits before eloquence.',
      },
      {
        heading: 'Use clusters',
        body: 'Value, growth, and macro intro hubs explain when to lean on which seats. Still write your own kill-condition.',
      },
    ],
    next: [
      { label: '61 investing masters hub', href: '/61-investing-masters' },
      { label: 'Value cluster', href: '/value-investing-ai-masters' },
      { label: 'Growth cluster', href: '/growth-investing-ai-masters' },
      { label: 'Macro cluster', href: '/macro-investing-ai-masters' },
      { label: 'Directory', href: '/masters' },
    ],
    ctaTitle: 'Open the masters directory',
    ctaBody: 'Then unlock seats on the desk.',
    ctaHref: '/masters',
    ctaGuestHref: '/register?next=%2Fmasters',
  },
  {
    slug: 'run-paper-100k-desk',
    title: 'Run the virtual $100k paper desk',
    description:
      'Pick a timing master, screen a pool, book into $100k virtual cash, sync market marks. Paper only — no broker.',
    h1: 'Run the $100k paper desk in 12 minutes — then stop',
    minutes: 12,
    intro:
      'This path is for portfolio rehearsal, not a tip. You leave with open paper lots and a marked equity number. You do not leave with a live order.',
    steps: [
      {
        heading: 'Open Paper $100k on the desk',
        body: 'Register if needed, then go to /dashboard?entry=paper. Confirm starting virtual cash is $100,000 and there are no open lots (or reset if you are starting clean).',
      },
      {
        heading: 'Pick master, asset class, and pool',
        body: 'Choose a timing master (for example William O’Neil). Equity pools: liquid mega-cap, growth, or core ETFs. Crypto: majors only, price/volume rules. Set max open positions (2–6).',
      },
      {
        heading: 'Run strategy → book to $100k',
        body: 'The desk screens the pool, attaches live marks, and books equal-weight longs into free slots. Read the screen table and fill list. Skip names you do not understand.',
      },
      {
        heading: 'Sync market and read dollars',
        body: 'Tap Sync market. Equity, cash, return %, and unrealized P&L update from research marks. Picture the drawdown on your real account size — not the virtual $100k alone.',
      },
      {
        heading: 'Stop before the broker',
        body: 'Write one kill-condition for the rule you booked. Do not size a live trade from a green paper curve. Optional: compile the same master on Quant Lab for a single-ticker Python tape.',
      },
    ],
    next: [
      { label: 'Paper $100k hub', href: '/paper-trading-account' },
      { label: 'AI Quant Lab', href: '/ai-quant-lab' },
      { label: 'Use case: book a strategy', href: '/use-cases/paper-book-a-master-strategy' },
      { label: 'Blog: virtual $100k', href: '/blog/virtual-paper-trading-100k' },
    ],
    ctaTitle: 'Register and open Paper $100k',
    ctaBody:
      'Create an account, book one master pool into virtual cash, and sync marks. Research simulation — not a trade ticket.',
    ctaHref: '/dashboard?entry=paper',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dpaper',
  },
];

export function getLearnGuide(slug: string) {
  return LEARN_GUIDES.find((g) => g.slug === slug);
}
