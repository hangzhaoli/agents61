import type { SeoHub } from '@/lib/seo/hub-types';

/**
 * Satellite SEO hubs — feed /ai-investing-bot + prediction + masters clusters.
 * Each needs a matching `src/app/<slug>/page.tsx` FeatureRoute.
 */
export const SATELLITE_HUBS: SeoHub[] = [
  // —— AI investing bot satellites ——
  {
    slug: 'best-ai-investing-bot',
    path: '/best-ai-investing-bot',
    keyword: 'best AI investing bot',
    title: 'Best AI Investing Bot for Research — 61 Masters | Agents61',
    description:
      'Looking for the best AI investing bot? Agents61 staffs 61 investing masters, Mandate rules, Always-on scans, Build → paper proof. Research that helps you make more money — not a buy button.',
    h1: 'Best AI investing bot for research — not the loudest buy button',
    eyebrow: 'Guide · Best AI investing bot',
    intro:
      '“Best” depends on the job. If you want broker auto-execution, use an agentic brokerage. If you want named methods, a written Mandate, and paper proof before capital is at risk, Agents61 is built for that AI investing bot job.',
    bullets: [
      'Job fit: research + discipline > one-click tips.',
      '61 investing masters write in isolation — not one model wearing many hats.',
      'Mandate · Always-on · Build · Proof on a $100k paper book.',
      'Money, if made, is at your broker after sharper homework.',
    ],
    sections: [
      {
        heading: 'How we score “best”',
        body: 'Named methods you can audit. A constitution (Mandate). A watch layer. A tape you can show (Proof). Clear non-goals: no equity order routing from Agents61, no guaranteed returns.',
      },
      {
        heading: 'When another bot wins',
        body: 'If you need 24/7 order placement inside Robinhood or Public, use those agents for execution. Keep Agents61 for dig-logic homework and kill-conditions.',
      },
      {
        heading: 'Start here',
        body: 'Open /ai-investing-bot for the product hub, then Register → Mandate → Ask masters → Build → Paper Proof.',
      },
    ],
    faqs: [
      {
        question: 'What is the best AI investing bot in 2026?',
        answer:
          'For research with named master seats and paper rehearsal: Agents61. For in-broker automation: Public Agents, Robinhood Agents, or similar. Many users use both.',
      },
      {
        question: 'Does the best AI investing bot place trades?',
        answer:
          'Some do. Agents61 deliberately does not route equity orders — it researches and rehearses so you decide at your broker.',
      },
    ],
    related: [
      { label: 'AI investing bot hub', href: '/ai-investing-bot' },
      { label: 'How to use it', href: '/how-to-use-ai-investing-bot' },
      { label: 'vs Public Agents', href: '/agents61-vs-public-agents' },
      { label: 'Mandate', href: '/ai-mandate-investing' },
      { label: 'vs trading bot', href: '/ai-investing-bot-vs-trading-bot' },
      { label: 'Pricing', href: '/pricing' },
    ],
    ctaTitle: 'Try the research AI investing bot',
    ctaBody: 'Register, unlock seats, write a Mandate, prove rules on paper.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'ai-investing-bot-for-us-stocks',
    path: '/ai-investing-bot-for-us-stocks',
    keyword: 'AI investing bot for US stocks',
    title: 'AI Investing Bot for US Stocks — Tickers, Strategies, Paper',
    description:
      'AI investing bot for US stocks: convene masters on tickers, dig logic, hunt news, Follow US strategies on a $100k paper book. Agents61 — research simulation, not a buy button.',
    h1: 'AI investing bot built for US stocks first',
    eyebrow: 'Guide · US stocks',
    intro:
      'Agents61 markets US listed equities and ETFs first. Bring a ticker, staff unlocked masters, read splits, write a kill-condition, then rehearse on paper. Crypto and prediction markets sit on adjacent boards.',
    bullets: [
      'Ask Home on AAPL, NVDA, BRK-B, QQQ — Isolated by default.',
      'US strategies show past paper scores, then Follow on $100k.',
      'Filings-aware seats stay inconclusive when numbers are missing.',
      'Keep quotes on Yahoo / broker — Agents61 writes.',
    ],
    sections: [
      {
        heading: 'Ticker → committee → kill-condition',
        body: 'Type a US symbol on the desk. Unlocked seats write alone. Clerk stacks agreements and splits. Stop after one falsifier — that is the money-saving half of “make more money.”',
      },
      {
        heading: 'US strategies on paper',
        body: 'Timing masters (O’Neil, Livermore, Seykota…) publish paper scores. Follow books into virtual cash. Sync marks. Still no live equity order.',
      },
    ],
    faqs: [
      {
        question: 'Does this AI investing bot cover A-shares?',
        answer: 'US first. A-shares later. EM via US-listed ADRs on the emerging board.',
      },
      {
        question: 'Can it replace Yahoo Finance?',
        answer: 'No. Tape first, committee second. See /compare/yahoo-finance.',
      },
    ],
    related: [
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: 'AI stock research', href: '/ai-stock-research' },
      { label: 'US quant', href: '/research/us-quant' },
      { label: 'Markets', href: '/markets' },
    ],
    ctaTitle: 'Research a US ticker on the desk',
    ctaBody: 'Register and ask the masters on a name you already know.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'how-to-use-ai-investing-bot',
    path: '/how-to-use-ai-investing-bot',
    keyword: 'how to use an AI investing bot',
    title: 'How to Use an AI Investing Bot — Mandate → Paper Proof',
    description:
      'How to use an AI investing bot on Agents61: write a Mandate, dig logic, hunt news, Build rules, Always-on Scan, Proof on $100k paper. Step path — not a buy button.',
    h1: 'How to use an AI investing bot in five steps',
    eyebrow: 'Guide · How to use',
    intro:
      'Most people open an AI investing bot and ask “what should I buy?” Wrong first question. Start with how you invest, then dig logic, then prove the rule on paper.',
    bullets: [
      '1 Mandate — max %, cash floor, forbidden list.',
      '2 Ask masters / Research / News.',
      '3 Build strategy draft.',
      '4 Always-on Scan + Proof checklist.',
      '5 Follow paper — then trade only at your broker.',
    ],
    sections: [
      {
        heading: 'Step 1–2: Constitution and homework',
        body: 'Open Mandate. Write plain English. Parse & save. Then Ask unlocked seats or use Research presets and News Comment. Agents61 AI runs the briefs.',
      },
      {
        heading: 'Step 3–5: Rules, watch, proof',
        body: 'Build turns an idea into entry/exit/size/falsifier. Always-on Scan checks breaches. Proof shows paper tape and checklist. Follow US strategies or Quant into $100k paper. Stop before the live ticket.',
      },
    ],
    faqs: [
      {
        question: 'How long until I see value?',
        answer:
          'First sitting: one Mandate + one ticker + one kill-condition in under 20 minutes. Paper Follow adds another 10–15.',
      },
      {
        question: 'Do I need to code?',
        answer: 'No. Plain language Mandate and Build. Quant Lab is optional for deeper templates.',
      },
    ],
    related: [
      { label: 'AI investing bot hub', href: '/ai-investing-bot' },
      { label: 'Mandate', href: '/ai-mandate-investing' },
      { label: 'Always-on', href: '/ai-always-on-investing' },
      { label: 'Build strategy', href: '/ai-build-strategy' },
      { label: 'Proof', href: '/ai-investing-proof' },
      { label: 'Learn: first sitting', href: '/learn/first-sitting' },
    ],
    ctaTitle: 'Start with Mandate on the desk',
    ctaBody: 'Register and write how you invest before you chase a tip.',
    ctaHref: '/dashboard?entry=mandate',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dmandate',
  },
  {
    slug: 'ai-investing-bot-vs-trading-bot',
    path: '/ai-investing-bot-vs-trading-bot',
    keyword: 'AI investing bot vs trading bot',
    title: 'AI Investing Bot vs Trading Bot — Research vs Execution',
    description:
      'AI investing bot vs trading bot: portfolio research and Mandate vs rule execution and order routing. Agents61 is the research bot — paper first, broker second.',
    h1: 'AI investing bot vs trading bot — different jobs',
    eyebrow: 'Compare · Investing vs trading bots',
    intro:
      'An AI trading bot usually fires orders on rules or signals. An AI investing bot should improve how you allocate and refuse weak ideas. Agents61 is the second job — with paper rehearsal so you do not confuse fluency with an edge.',
    bullets: [
      'Investing bot: Mandate, thesis, falsifiers, portfolio discipline.',
      'Trading bot: entries, exits, broker APIs, latency.',
      'Agents61: 61 masters + paper — no equity order routing.',
      'Use both: research here, execute elsewhere.',
    ],
    sections: [
      {
        heading: 'Where people get hurt',
        body: 'Buying a “trading bot” when they needed a research constitution — or buying a research chat and treating eloquent paragraphs as fills.',
      },
      {
        heading: 'Agents61 stance',
        body: 'We own the investing-bot research lane. Prediction Markets can paper mid fills; equity live orders stay at your broker by design.',
      },
    ],
    faqs: [
      {
        question: 'Is Agents61 a trading bot?',
        answer: 'No. Research simulation and paper rehearsal. Optional Polymarket desk is separate and still research-first.',
      },
      {
        question: 'Can I connect a broker later?',
        answer:
          'Product roadmap may add approval-first connections. Today: research + paper. See /ai-investing-bot.',
      },
    ],
    related: [
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: 'vs Public Agents', href: '/agents61-vs-public-agents' },
      { label: 'vs Robinhood Agents', href: '/agents61-vs-robinhood-agents' },
      { label: 'vs ChatGPT', href: '/compare/chatgpt' },
      { label: 'Best AI investing bot', href: '/best-ai-investing-bot' },
    ],
    ctaTitle: 'Open the research investing bot',
    ctaBody: 'Mandate first. Tips never.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },

  // —— Prediction market intros ——
  {
    slug: 'what-is-a-probability-gap',
    path: '/what-is-a-probability-gap',
    keyword: 'probability gap prediction market',
    title: 'What Is a Probability Gap? Polymarket vs Agents61',
    description:
      'Probability Gap = Agents61 estimate − market YES%. How prediction market research uses disagreement — not a Buy YES ticket. Agents61 Prediction Markets.',
    h1: 'What is a Probability Gap?',
    eyebrow: 'Learn · Prediction Markets',
    intro:
      'A Probability Gap is Agents61’s estimated chance of YES minus the crowd mid (e.g. Polymarket YES%). Positive means we are more bullish than the mid; negative means less. It is disagreement under uncertainty — not a guaranteed trade.',
    bullets: [
      'Gap flags research attention, not a bet size.',
      'Always read range, confidence, and resolution wording.',
      'Desk modules: Top gaps, Scanner, Watchlist, Trade desk (paper).',
      'No wallet required to research.',
    ],
    sections: [
      {
        heading: 'Why gaps exist',
        body: 'Crowds misprice resolution risk, stale news, or base rates. Independent seats (domain, market structure, Bayesian, red team…) can disagree with the mid without sharing one draft.',
      },
      {
        heading: 'How to use it on Agents61',
        body: 'Open /predictions or desk Top gaps. Import a URL. Run Analyze. Watchlist the mid. Trade only on Polymarket if you choose — Agents61 stays research.',
      },
    ],
    faqs: [
      {
        question: 'Is a large gap a buy signal?',
        answer: 'No. It is a prompt to dig resolution risk and information risk. See /learn/probability-gap-research.',
      },
      {
        question: 'Where do I start?',
        answer: 'Public overview /predictions or logged-in desk entry pred-gaps.',
      },
    ],
    related: [
      { label: 'Prediction market research', href: '/prediction-market-research' },
      { label: '15-minute gap drill', href: '/learn/probability-gap-research' },
      { label: 'vs Polymarket', href: '/compare/polymarket' },
      { label: 'Open /predictions', href: '/predictions' },
    ],
    ctaTitle: 'Research your first gap',
    ctaBody: 'Register and open Prediction Markets — no wallet.',
    ctaHref: '/predictions',
    ctaGuestHref: '/register?next=%2Fpredictions',
  },
  {
    slug: 'polymarket-odds-research',
    path: '/polymarket-odds-research',
    keyword: 'Polymarket odds research',
    title: 'Polymarket Odds Research — Agents61 Probability Desk',
    description:
      'Polymarket odds research without a betting slip: import event URLs, compare YES% to Agents61 multi-agent probability, hunt gaps, paper desk. Research simulation.',
    h1: 'Polymarket odds research — after you have a mid',
    eyebrow: 'Product · Polymarket research',
    intro:
      'Polymarket prices the crowd. Agents61 researches whether that probability holds. Paste an event URL, read Market vs Agents61, invert the story, watchlist — never Buy YES from our UI.',
    bullets: [
      'Live Gamma feed + Top Gaps + Scanner.',
      'Strategy Reports with range and confidence.',
      'Paper trade desk for mid-fill rehearsal.',
      'Free analyze trial; paid desk unlocks depth.',
    ],
    sections: [
      {
        heading: 'Intelligence layer, not exchange',
        body: 'We will not ship a wallet or Buy YES button. Keep Polymarket for execution. Use Agents61 when the key risk in a stock thesis is an event already priced somewhere.',
      },
      {
        heading: 'Desk vs public pages',
        body: 'Logged-in Research desks embed Top gaps / Scanner / Watchlist / Pred trade desk. Public /predictions stays the marketing + SEO surface.',
      },
    ],
    faqs: [
      {
        question: 'Is this a Polymarket trading bot?',
        answer: 'No. Odds research and optional paper fills.',
      },
      {
        question: 'Kalshi?',
        answer: 'Architecture is multi-venue. Polymarket is live first.',
      },
    ],
    related: [
      { label: 'Prediction Markets', href: '/predictions' },
      { label: 'Probability Gap explained', href: '/what-is-a-probability-gap' },
      { label: 'Paper pred desk', href: '/prediction-market-paper-trading' },
      { label: 'vs Polymarket', href: '/compare/polymarket' },
    ],
    ctaTitle: 'Open Polymarket research',
    ctaBody: 'Import a URL and read the gap.',
    ctaHref: '/dashboard?entry=pred-gaps',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dpred-gaps',
  },
  {
    slug: 'prediction-market-paper-trading',
    path: '/prediction-market-paper-trading',
    keyword: 'prediction market paper trading',
    title: 'Prediction Market Paper Trading — Mid Fills & Rules',
    description:
      'Prediction market paper trading on Agents61: gap suggestions, batch rules, mid fills on a research desk. Rehearse disagreement — not a bankroll product.',
    h1: 'Prediction market paper trading without pretending it is income',
    eyebrow: 'Product · Pred trade desk',
    intro:
      'The Pred trade desk lets you rehearse mid fills and rule batches on gap candidates. Green paper P&L is not income. Live CLOB is optional wallet territory — Agents61 does not custody funds.',
    bullets: [
      'Paper mid fills from gap rows.',
      'Batch rules with horizon focus (e.g. 1–3 days).',
      'Separate from equity $100k paper book.',
      'Research simulation — know the resolution risk.',
    ],
    sections: [
      {
        heading: 'Why paper here',
        body: 'Event contracts feel “binary easy.” Paper teaches spread, timing, and how often the gap was noise. Refuse sizing rent money from a research screen.',
      },
      {
        heading: 'Where to click',
        body: 'Dashboard → Research desks → Pred trade desk, or /predictions/desk on the public shell.',
      },
    ],
    faqs: [
      {
        question: 'Is paper P&L real money?',
        answer: 'No. Virtual rehearsal only.',
      },
      {
        question: 'Live Polymarket orders?',
        answer: 'Optional advanced path with your wallet. Default is paper. Not custody.',
      },
    ],
    related: [
      { label: 'Pred desk (logged in)', href: '/dashboard?entry=pred-desk' },
      { label: 'Public trade desk', href: '/predictions/desk' },
      { label: 'Probability Gap', href: '/what-is-a-probability-gap' },
      { label: 'Equity paper $100k', href: '/paper-trading-account' },
    ],
    ctaTitle: 'Open Pred trade desk',
    ctaBody: 'Paper first. Always.',
    ctaHref: '/dashboard?entry=pred-desk',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dpred-desk',
  },

  // —— Investor / masters intros ——
  {
    slug: '61-investing-masters',
    path: '/61-investing-masters',
    keyword: '61 investing masters',
    title: '61 Investing Masters — AI Agent Seats | Agents61',
    description:
      '61 investing masters as isolated AI agent seats: Buffett, Lynch, Wood, Dalio, Burry, and more. Unlock 16–61. Research committee — not celebrity endorsement.',
    h1: '61 investing masters — the brand behind the AI investing bot',
    eyebrow: 'Product · Masters',
    intro:
      'Each master is a methodology card from public books, letters, and talks — not a claim that the living person endorses Agents61. Unlocked seats write. Locked seats stay empty. That staffing model is the product.',
    bullets: [
      'Analyst 16 · Associate 29 · Principal 48 · Committee/Partners 61.',
      'Isolated briefs or pipeline handoff — never 61-way group chat.',
      'Directory: /masters with every seat.',
      'Not affiliated with the named individuals.',
    ],
    sections: [
      {
        heading: 'How to meet them',
        body: 'Browse /masters for faces and one-line methods. Open a single master page for depth. On the desk, unlocked seats appear when you Ask.',
      },
      {
        heading: 'Clusters',
        body: 'Value, growth, macro, quant/timing, activist, crypto-adjacent — see related hubs for themed intros.',
      },
    ],
    faqs: [
      {
        question: 'Are these real people on the payroll?',
        answer: 'No. Simulated methodologies from public sources. See /ai-disclosure.',
      },
      {
        question: 'Can I pick only Buffett?',
        answer: 'You unlock a seat count; which masters light depends on plan lineup. Locked stay dark.',
      },
    ],
    related: [
      { label: 'Full directory', href: '/masters' },
      { label: 'Value masters', href: '/value-investing-ai-masters' },
      { label: 'Growth masters', href: '/growth-investing-ai-masters' },
      { label: 'Macro masters', href: '/macro-investing-ai-masters' },
      { label: 'Warren Buffett seat', href: '/warren-buffett-ai-agent' },
    ],
    ctaTitle: 'Meet the 61 on the desk',
    ctaBody: 'Register and see which seats unlock on your plan.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'warren-buffett-ai-agent',
    path: '/warren-buffett-ai-agent',
    keyword: 'Warren Buffett AI agent',
    title: 'Warren Buffett AI Agent — Methodology Seat | Agents61',
    description:
      'Warren Buffett AI agent seat on Agents61: owner earnings, moat, margin of safety language from public letters — isolated brief, not endorsement, not a buy tip.',
    h1: 'Warren Buffett AI agent — method seat, not a celebrity bot',
    eyebrow: 'Master · Value',
    intro:
      'The Buffett seat writes from public shareholder-letter themes: business quality, owner earnings, circle of competence, and what would change its mind. It cannot see other seats until the clerk pass. Not affiliated with Berkshire or Warren Buffett.',
    bullets: [
      'Isolated brief on US names you bring.',
      'Falsifiers over eloquence.',
      'Pairs with Klarman, Graham, Fisher seats when unlocked.',
      'Full profile: /masters/warren-buffett',
    ],
    sections: [
      {
        heading: 'What it will not do',
        body: 'Will not emit “buy BRK.” Will not pretend to have non-public information. Will stay inconclusive when filings are missing.',
      },
      {
        heading: 'How to run it',
        body: 'Unlock a plan that includes the seat, Ask on Home with a ticker, read the clerk stack, write your own kill-condition.',
      },
    ],
    faqs: [
      {
        question: 'Is this endorsed by Warren Buffett?',
        answer: 'No. Educational simulation from public text only.',
      },
      {
        question: 'Where is the master page?',
        answer: '/masters/warren-buffett',
      },
    ],
    related: [
      { label: 'Buffett master page', href: '/masters/warren-buffett' },
      { label: 'Investment AI agent', href: '/investment-ai-agent' },
      { label: 'Finance AI agent', href: '/finance-ai-agent' },
      { label: '61 investing masters', href: '/61-investing-masters' },
      { label: 'Value cluster', href: '/value-investing-ai-masters' },
    ],
    ctaTitle: 'Run a Buffett-seat brief',
    ctaBody: 'Register and Ask on a business you already understand.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'value-investing-ai-masters',
    path: '/value-investing-ai-masters',
    keyword: 'value investing AI masters',
    title: 'Value Investing AI Masters — Graham, Buffett, Klarman…',
    description:
      'Value investing AI masters on Agents61: Graham, Buffett, Klarman, and related seats write isolated briefs. Margin of safety language — research simulation.',
    h1: 'Value investing AI masters on one desk',
    eyebrow: 'Cluster · Value',
    intro:
      'Value seats stress price vs value, balance-sheet strength, and what would break the thesis. They disagree with growth seats on purpose — that split is the product.',
    bullets: [
      'Core names: Graham, Buffett, Klarman, and peers in the directory.',
      'Use Isolated mode so value cannot silently edit growth.',
      'Pair with Mandate cash floors and max position %.',
      'Browse /masters and filter by methodology.',
    ],
    sections: [
      {
        heading: 'When to staff value seats',
        body: 'When the question is “is this cheap for the business?” not “will it trend next week?” Timing seats live elsewhere on the desk.',
      },
    ],
    faqs: [
      {
        question: 'Do value masters give a fair-value number?',
        answer:
          'They may discuss valuation frames. They do not emit a buy rating. You still own the decision.',
      },
    ],
    related: [
      { label: 'Buffett AI agent', href: '/warren-buffett-ai-agent' },
      { label: '61 masters', href: '/61-investing-masters' },
      { label: 'Masters directory', href: '/masters' },
      { label: 'Growth cluster', href: '/growth-investing-ai-masters' },
    ],
    ctaTitle: 'Staff value seats',
    ctaBody: 'Unlock a plan and Ask on a name with filings.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'growth-investing-ai-masters',
    path: '/growth-investing-ai-masters',
    keyword: 'growth investing AI masters',
    title: 'Growth Investing AI Masters — Wood, Lynch, Momentum…',
    description:
      'Growth investing AI masters: Wood, Lynch, and timing/momentum seats on Agents61. Isolated briefs and paper strategies — not a tip sheet.',
    h1: 'Growth investing AI masters — opportunity with falsifiers',
    eyebrow: 'Cluster · Growth',
    intro:
      'Growth and opportunity seats hunt where capital may flow — and must still write what would kill the idea. Cathie Wood, Peter Lynch, and timing masters (O’Neil, Minervini…) show up across Ask and US strategies.',
    bullets: [
      'Thematic + consumer growth language on research Ask.',
      'CANSLIM / stage-2 style templates on Quant & US strategies.',
      'Always invert: growth without a falsifier is a mood.',
      'Directory: /masters',
    ],
    sections: [
      {
        heading: 'Paper before size',
        body: 'Follow growth timing templates into the $100k paper book. Read drawdown. Then decide at your broker.',
      },
    ],
    faqs: [
      {
        question: 'Is Cathie Wood on Agents61?',
        answer: 'As a methodology seat — not an endorsement. See /masters/cathie-wood.',
      },
    ],
    related: [
      { label: 'US strategies', href: '/research/us-quant' },
      { label: '61 masters', href: '/61-investing-masters' },
      { label: 'Value cluster', href: '/value-investing-ai-masters' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
    ],
    ctaTitle: 'Run growth seats',
    ctaBody: 'Ask on a growth name — then write the kill-condition.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'macro-investing-ai-masters',
    path: '/macro-investing-ai-masters',
    keyword: 'macro investing AI masters',
    title: 'Macro Investing AI Masters — Dalio, Druckenmiller…',
    description:
      'Macro investing AI masters on Agents61: Dalio cycle language, Druckenmiller-style opportunistic macro, and related seats. Isolated research — not a hedge fund.',
    h1: 'Macro investing AI masters — cycle and opportunistic seats',
    eyebrow: 'Cluster · Macro',
    intro:
      'Macro seats place a name in debt cycles, liquidity, and policy context. They do not replace a terminal. They refuse to treat every equity story as company-only.',
    bullets: [
      'Dalio / Marks / Templeton-style overlays in the pipeline.',
      'Useful when the thesis hinges on rates, FX, or geopolitics.',
      'Pair with Prediction Markets when an event mid exists.',
      'Profiles on /masters',
    ],
    sections: [
      {
        heading: 'Macro + prediction gaps',
        body: 'If the key risk is a dated event with a Polymarket mid, research the Probability Gap after the equity brief — still no bet ticket from Agents61.',
      },
    ],
    faqs: [
      {
        question: 'Do macro seats give portfolio weights?',
        answer: 'They discuss context and risks. Mandate and you own sizing.',
      },
    ],
    related: [
      { label: 'Ray Dalio master', href: '/masters/ray-dalio' },
      { label: 'Prediction Markets', href: '/predictions' },
      { label: '61 masters', href: '/61-investing-masters' },
      { label: 'Probability Gap', href: '/what-is-a-probability-gap' },
    ],
    ctaTitle: 'Staff macro seats',
    ctaBody: 'Unlock and Ask with cycle context in the question.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
];
