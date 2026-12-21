import type { SeoHub } from '@/lib/seo/hub-types';

/**
 * Layer-2 SEO: feature / brand / compare / finance agent / options intro / crypto intro.
 * All use visual 图文 layout via SeoHubPage default.
 */
export const LAYER2_HUBS: SeoHub[] = [
  // —— 功能词 ——
  {
    slug: 'ai-mandate-investing',
    path: '/ai-mandate-investing',
    keyword: 'AI investing mandate',
    title: 'AI Investing Mandate — Plain-Language IPS | Agents61',
    description:
      'Write an AI investing mandate in plain language: max position %, cash floor, forbidden list. Agents61 turns it into desk rules for Always-on and Paper.',
    h1: 'AI investing mandate — your constitution before any tip',
    eyebrow: 'Feature · Mandate',
    intro:
      'An AI investing bot without a Mandate is just fluent chat. Agents61 starts with how you invest — size, cash, forbidden list — then masters and Always-on respect that frame.',
    bullets: [
      'Plain English → structured limits.',
      'Feeds Always-on Scan and Paper checks.',
      'Push Build drafts into the same constitution.',
      'Not advice — your rules, your broker.',
    ],
    sections: [
      {
        heading: 'Write how you invest',
        body: 'Max % per name, cash floor, horizon, forbidden instruments. Parse & save on the desk. Local today; cloud sync later.',
      },
      {
        heading: 'Enforce on Scan',
        body: 'Always-on Scan flags cash below floor and positions over max %. Fix before you fantasize about size.',
      },
      {
        heading: 'Tie to Build',
        body: 'Strategy drafts can merge into Mandate so idea and constitution stay one object.',
      },
    ],
    faqs: [
      {
        question: 'Is a Mandate investment advice?',
        answer: 'No. It is your own IPS text structured for the desk.',
      },
      {
        question: 'Where do I open it?',
        answer: '/dashboard?entry=mandate',
      },
    ],
    related: [
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: 'Always-on', href: '/ai-always-on-investing' },
      { label: 'How to use', href: '/how-to-use-ai-investing-bot' },
      { label: 'Open Mandate', href: '/dashboard?entry=mandate' },
    ],
    ctaTitle: 'Write your Mandate',
    ctaBody: 'Register and set max size before you Ask.',
    ctaHref: '/dashboard?entry=mandate',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dmandate',
  },
  {
    slug: 'ai-always-on-investing',
    path: '/ai-always-on-investing',
    keyword: 'AI always-on investing watch',
    title: 'AI Always-On Investing Watch — Scan Mandate & Stops',
    description:
      'Always-on investing watch on Agents61: Scan mandate breaches, paper stops, price moves, news reminders. Watch layer before auto-act.',
    h1: 'Always-on investing watch — Scan now, act later',
    eyebrow: 'Feature · Always-on',
    intro:
      'Searchers want an AI investing bot that watches for them. Agents61 Always-on is the watch layer: mandate, stops, moves, news reminder — inbox on the desk. Push and auto-act come next.',
    bullets: [
      'Manual Scan today; scheduled push next.',
      'Checks Mandate vs paper book.',
      'Stop and move thresholds.',
      'Pairs with Proof checklist.',
    ],
    sections: [
      {
        heading: 'What Scan checks',
        body: 'Cash floor, max position %, paper stops, cost moves vs threshold, news reminder. Results land in the alert inbox.',
      },
      {
        heading: 'Not a Roomba yet',
        body: 'No equity auto-orders. Watch first. Broker second — if you still believe the falsifier.',
      },
    ],
    faqs: [
      {
        question: 'Does Always-on place trades?',
        answer: 'No. It alerts. Execution stays at your broker.',
      },
    ],
    related: [
      { label: 'Mandate', href: '/ai-mandate-investing' },
      { label: 'Proof', href: '/ai-investing-proof' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: 'Open Always-on', href: '/dashboard?entry=always-on' },
    ],
    ctaTitle: 'Open Always-on',
    ctaBody: 'Scan your Mandate and paper book.',
    ctaHref: '/dashboard?entry=always-on',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dalways-on',
  },
  {
    slug: 'ai-investing-proof',
    path: '/ai-investing-proof',
    keyword: 'AI investing proof paper track record',
    title: 'AI Investing Proof — Paper Tape & Checklist',
    description:
      'AI investing proof on Agents61: paper equity, fills, Mandate/Always-on/Build checklist, template past scores. Show the tape — not a profit promise.',
    h1: 'AI investing proof — show the tape',
    eyebrow: 'Feature · Proof',
    intro:
      'Skeptical searchers ask “does it work?” Proof aggregates your paper book, loop checklist, and published template scores. Rehearsal evidence — not audited live income.',
    bullets: [
      'Paper equity and return %.',
      'Loop checklist: Mandate · Always-on · Build · Paper.',
      'Template past scores from Quant/US strategies.',
      'Green curves ≠ income.',
    ],
    sections: [
      {
        heading: 'What counts as proof here',
        body: 'Logged fills, marked equity, and whether you armed Mandate and Always-on. Not a screenshot from a random bot leaderboard.',
      },
      {
        heading: 'Next step after Proof',
        body: 'If the tape survives your falsifier, size at your broker. Agents61 does not click buy.',
      },
    ],
    faqs: [
      {
        question: 'Is paper P&L real money?',
        answer: 'No. Virtual $100k rehearsal only.',
      },
    ],
    related: [
      { label: 'Paper $100k hub', href: '/paper-trading-account' },
      { label: 'Always-on', href: '/ai-always-on-investing' },
      { label: 'Build strategy', href: '/ai-build-strategy' },
      { label: 'Open Proof', href: '/dashboard?entry=proof' },
    ],
    ctaTitle: 'Open Proof',
    ctaBody: 'Check the checklist and paper tape.',
    ctaHref: '/dashboard?entry=proof',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dproof',
  },
  {
    slug: 'ai-build-strategy',
    path: '/ai-build-strategy',
    keyword: 'AI build investing strategy',
    title: 'AI Build Strategy — Idea to Rules to Paper',
    description:
      'Build an investing strategy with AI: plain idea → entry/exit/size/falsifier → Mandate or Quant/Paper. Agents61 H4 loop.',
    h1: 'Build strategy — idea → rules → paper',
    eyebrow: 'Feature · Build',
    intro:
      'Turn a sentence into a structured draft: universe, entry, exit, sizing, falsifier. Then push into Mandate or open Quant Lab / Paper Follow. Not a live order ticket.',
    bullets: [
      'Agents61 AI draft when keyed; local scaffold otherwise.',
      'Falsifier required before you trust fluency.',
      'Links to Mandate, Quant, Paper, Proof.',
      'Research simulation only.',
    ],
    sections: [
      {
        heading: 'From chat to checklist',
        body: 'Most AI “strategies” are paragraphs. Build forces rules you can Scan and Follow on paper.',
      },
      {
        heading: 'Bridge to Follow',
        body: 'Use the draft as a brief for Quant templates or manual Mandate limits — then book paper lots.',
      },
    ],
    faqs: [
      {
        question: 'Does Build auto-trade?',
        answer: 'No. It drafts rules. You Follow on paper or trade at your broker.',
      },
    ],
    related: [
      { label: 'How to use AI investing bot', href: '/how-to-use-ai-investing-bot' },
      { label: 'AI Quant Lab', href: '/ai-quant-lab' },
      { label: 'Proof', href: '/ai-investing-proof' },
      { label: 'Open Build', href: '/dashboard?entry=build' },
    ],
    ctaTitle: 'Open Build',
    ctaBody: 'Describe one idea. Get rules.',
    ctaHref: '/dashboard?entry=build',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dbuild',
  },

  // —— 品牌词 ——
  {
    slug: 'agents61',
    path: '/agents61',
    keyword: 'Agents61',
    title: 'Agents61 — 61 Investing Masters AI Research Desk',
    description:
      'Agents61 is 61 investing masters as an AI research desk and AI investing bot: isolated briefs, Mandate, Always-on, Paper $100k, Prediction Markets. Not a buy button.',
    h1: 'Agents61 — 61 investing masters for research that compounds',
    eyebrow: 'Brand · Agents61',
    intro:
      'Agents61 staffs named master methodologies so intermediate investors can dig logic, hunt news opportunities, and rehearse rules on paper. Brand first: 61 investing masters. Product also matches AI investing bot intent.',
    bullets: [
      '61 seats · Analyst from $19/mo.',
      'Isolated briefs + clerk stacks.',
      'Investing loop: Mandate · Always-on · Build · Proof.',
      'Prediction Markets odds research.',
      'No equity order routing.',
    ],
    sections: [
      {
        heading: 'What Agents61 is',
        body: 'A research simulation desk — seating, not a louder chatbot. Locked seats stay empty. Output never ends in “you should buy.”',
      },
      {
        heading: 'What Agents61 is not',
        body: 'Not Bloomberg. Not Seeking Alpha stars. Not a custody broker. Money moves at your venue after homework.',
      },
      {
        heading: 'Where to start',
        body: 'Home Ask, /ai-investing-bot hub, or /masters directory. Pricing on /pricing.',
      },
    ],
    faqs: [
      {
        question: 'Who is Agents61 for?',
        answer: 'Intermediate US investors who already research names and want structured disagreement.',
      },
      {
        question: 'Is Agents61 an adviser?',
        answer: 'No. Educational research simulation. See /disclaimer.',
      },
    ],
    related: [
      { label: 'About', href: '/about' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: '61 masters', href: '/61-investing-masters' },
      { label: 'Pricing', href: '/pricing' },
    ],
    ctaTitle: 'Open Agents61',
    ctaBody: 'Register and staff your first seats.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'agents61-ai',
    path: '/agents61-ai',
    keyword: 'Agents61 AI',
    title: 'Agents61 AI — Intelligent Analysis for Master Seats',
    description:
      'Agents61 AI powers isolated master briefs, clerk stacks, Build drafts, and prediction clerks. User-facing name for live analysis — methodology cards when offline.',
    h1: 'Agents61 AI — the analysis layer behind 61 masters',
    eyebrow: 'Brand · Agents61 AI',
    intro:
      'Live desks run Agents61 AI intelligent analysis for cards, debate, Build, and prediction refine. Seats that time out fall back to methodology cards. Never marketed as a third-party model name in the product UI.',
    bullets: [
      'Fast lane for methodology cards.',
      'Deep lane for debate and clerk.',
      'Graceful template fallback.',
      'Research simulation — not advice.',
    ],
    sections: [
      {
        heading: 'Where you see it',
        body: 'Brief engine labels, Build drafts, agent tasks, Always-on copy — Agents61 AI. Privacy/disclosure pages may name providers for compliance.',
      },
      {
        heading: 'Quality bar',
        body: 'Isolation survives. No averaged buy score. Falsifiers over eloquence.',
      },
    ],
    faqs: [
      {
        question: 'Which model is Agents61 AI?',
        answer: 'A branded analysis layer. See /ai-disclosure for provider notes when required.',
      },
    ],
    related: [
      { label: 'Agents61 brand', href: '/agents61' },
      { label: 'AI disclosure', href: '/ai-disclosure' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: 'Open desk', href: '/dashboard' },
    ],
    ctaTitle: 'Run Agents61 AI on a ticker',
    ctaBody: 'Ask unlocked seats on Home.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },

  // —— 对比词 ——
  {
    slug: 'agents61-vs-public-agents',
    path: '/agents61-vs-public-agents',
    keyword: 'Agents61 vs Public Agents',
    title: 'Agents61 vs Public Agents — Research Desk vs Agentic Brokerage',
    description:
      'Agents61 vs Public Agents: 61 masters research + paper vs in-broker AI agents that can execute. Use research here, execute there — or pick one job.',
    h1: 'Agents61 vs Public Agents — different jobs',
    eyebrow: 'Compare · Public Agents',
    intro:
      'Public Agents automate inside a brokerage. Agents61 is a research committee with Mandate, Always-on watch, and paper proof. Many investors need both — homework then execution.',
    bullets: [
      'Public: intent → agent → account actions.',
      'Agents61: isolated masters → clerk → paper.',
      'Agents61 does not route equity orders today.',
      'Prediction Markets odds research on Agents61.',
    ],
    sections: [
      {
        heading: 'When Public wins',
        body: 'You already bank there and want plain-language automation with approvals in-app.',
      },
      {
        heading: 'When Agents61 wins',
        body: 'You want named method disagreement, a written Mandate, and paper drawdowns before size.',
      },
      {
        heading: 'Honest combo',
        body: 'Dig logic and falsifiers on Agents61. Place tickets on Public (or any broker) yourself.',
      },
    ],
    faqs: [
      {
        question: 'Can Agents61 replace Public Agents?',
        answer: 'Not for in-broker automation. It replaces shallow chat research.',
      },
    ],
    related: [
      { label: 'vs trading bot', href: '/ai-investing-bot-vs-trading-bot' },
      { label: 'vs ChatGPT', href: '/compare/chatgpt' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: 'Best AI investing bot', href: '/best-ai-investing-bot' },
    ],
    ctaTitle: 'Try Agents61 research',
    ctaBody: 'Mandate first — then decide where to execute.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'agents61-vs-robinhood-agents',
    path: '/agents61-vs-robinhood-agents',
    keyword: 'Agents61 vs Robinhood Agents',
    title: 'Agents61 vs Robinhood Agents — Committee Research vs Agentic Trading',
    description:
      'Agents61 vs Robinhood Agents: multi-master research desk vs agentic trading account. Compare jobs, risk, and when to use each.',
    h1: 'Agents61 vs Robinhood Agents',
    eyebrow: 'Compare · Robinhood Agents',
    intro:
      'Robinhood Agents (and MCP agentic accounts) aim at supervised or autonomous trading in a dedicated account. Agents61 aims at 61-master research, Mandate discipline, and paper rehearsal without custody.',
    bullets: [
      'Robinhood: agentic account + approvals dial.',
      'Agents61: seating, clerk stacks, $100k paper.',
      'Different compliance and failure modes.',
      'Research ≠ Roomba with a brokerage license.',
    ],
    sections: [
      {
        heading: 'Risk framing',
        body: 'Agentic trading can compound a bad mandate quickly. Agents61 forces falsifiers and paper before you touch live size elsewhere.',
      },
      {
        heading: 'Product boundary',
        body: 'We will not pretend to be Robinhood. We will pretend to be a committee that refuses consensus badges.',
      },
    ],
    faqs: [
      {
        question: 'Do you connect to Robinhood MCP?',
        answer: 'Not as an equity order router today. MCP on Agents61 is research tools. See /mcp.',
      },
    ],
    related: [
      { label: 'vs Public Agents', href: '/agents61-vs-public-agents' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: 'MCP', href: '/mcp' },
      { label: 'Disclaimer', href: '/disclaimer' },
    ],
    ctaTitle: 'Open the research desk',
    ctaBody: 'Staff masters before any agentic live experiment.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'multi-agent-investing',
    path: '/multi-agent-investing',
    keyword: 'multi-agent investing',
    title: 'Multi-Agent Investing — Isolated Master Seats | Agents61',
    description:
      'Multi-agent investing on Agents61: 61 methodologies write in isolation, clerk stacks splits. Not a single LLM wearing many hats.',
    h1: 'Multi-agent investing that keeps seats isolated',
    eyebrow: 'Feature · Multi-agent',
    intro:
      'Multi-agent hype usually means one model role-playing. Agents61 means unlocked master seats that cannot see peers until a clerk pass — so disagreement survives.',
    bullets: [
      'Isolated default.',
      'Division-of-labor pipeline optional.',
      'Empty chairs are intentional.',
      'Clerk does not vote buy.',
    ],
    sections: [
      {
        heading: 'Why isolation matters',
        body: 'If every “agent” shares one draft, you bought eloquence, not a committee. Locked seats stay dark so staffing is real.',
      },
      {
        heading: 'Where it shows up',
        body: 'Home Ask, stock pages, Prediction Markets specialized seats, Quant timing masters.',
      },
    ],
    faqs: [
      {
        question: 'Is this AutoGen for stocks?',
        answer: 'Productized investing seats with methodology cards — not a DIY agent framework.',
      },
    ],
    related: [
      { label: 'AI investment committee', href: '/ai-investment-committee' },
      { label: 'Finance AI agent', href: '/finance-ai-agent' },
      { label: '61 masters', href: '/61-investing-masters' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
    ],
    ctaTitle: 'Convene multi-agent seats',
    ctaBody: 'Ask on Home with Isolated on.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },

  // —— 金融 agent ——
  {
    slug: 'finance-ai-agent',
    path: '/finance-ai-agent',
    keyword: 'finance AI agent',
    title: 'Finance AI Agent — Research Seats & Desk Jobs | Agents61',
    description:
      'Finance AI agent desk: master research agents, comps/DCF agent tasks, Mandate, Always-on, prediction clerks. Agents61 — research simulation.',
    h1: 'Finance AI agent — jobs on a real investing desk',
    eyebrow: 'Product · Finance AI agent',
    intro:
      'A finance AI agent should do desk work: dig filings logic, invert theses, draft rules, watch mandate breaches — not only chat. Agents61 packages those jobs as masters and agent tasks.',
    bullets: [
      '61 master research agents.',
      'Specialist tasks: comps, DCF, earnings, M&A frameworks.',
      'Investing loop modules.',
      'Prediction probability agents.',
    ],
    sections: [
      {
        heading: 'Agent ≠ autopilot broker',
        body: 'Finance agents that skip Mandate and falsifiers become expensive mood amplifiers. We keep the human responsible for size.',
      },
      {
        heading: 'Try a job',
        body: 'Home agent chips or Ask freeform. Attach Excel/PDF for context. Then Build or Paper.',
      },
    ],
    faqs: [
      {
        question: 'What finance AI agents do you ship?',
        answer: 'Master seats + specialist agent-tasks + prediction seats + quant timing agents.',
      },
    ],
    related: [
      { label: 'Investment AI agent', href: '/investment-ai-agent' },
      { label: 'Multi-agent investing', href: '/multi-agent-investing' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: 'MCP for agents', href: '/mcp' },
    ],
    ctaTitle: 'Run a finance agent job',
    ctaBody: 'Register and open Home Ask.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'investment-ai-agent',
    path: '/investment-ai-agent',
    keyword: 'investment AI agent',
    title: 'Investment AI Agent — 61 Masters Committee | Agents61',
    description:
      'Investment AI agent with named master methodologies, clerk stack, paper rehearsal. Agents61 investment research agents — not a buy tip bot.',
    h1: 'Investment AI agent that refuses a consensus badge',
    eyebrow: 'Product · Investment AI agent',
    intro:
      'Investment AI agents on Agents61 are master seats: Buffett, Lynch, Wood, Dalio, and peers. They write alone. The clerk stacks splits. You force a kill-condition.',
    bullets: [
      'Named methods from public text.',
      'Not celebrity endorsement.',
      'Paper $100k before live size.',
      'US stocks first.',
    ],
    sections: [
      {
        heading: 'Committee shape',
        body: 'Staffing tiers unlock seats. Empty chairs are the product — not a bug.',
      },
      {
        heading: 'From agent to money',
        body: 'Better homework → fewer unforced errors → capital compounds at your broker. We do not pay you.',
      },
    ],
    faqs: [
      {
        question: 'Single agent or many?',
        answer: 'Many isolated seats. That is the point versus one investment chatbot.',
      },
    ],
    related: [
      { label: 'Finance AI agent', href: '/finance-ai-agent' },
      { label: 'Warren Buffett AI agent', href: '/warren-buffett-ai-agent' },
      { label: 'AI investment committee', href: '/ai-investment-committee' },
      { label: 'Agents61', href: '/agents61' },
    ],
    ctaTitle: 'Staff investment agents',
    ctaBody: 'Unlock seats and Ask on a ticker.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },

  // —— 期权教学入门 ——
  {
    slug: 'options-trading-basics',
    path: '/options-trading-basics',
    keyword: 'options trading basics',
    title: 'Options Trading Basics — Calls, Puts, Risk | Agents61 Learn',
    description:
      'Options trading basics for beginners: calls, puts, premium, defined risk vs undefined risk. Educational — then rehearse ideas on Agents61 paper desks. Not advice.',
    h1: 'Options trading basics — learn risk before premium stories',
    eyebrow: 'Learn · Options intro',
    intro:
      'Options are contracts, not lottery tickets. Start with what you buy/sell, what you can lose, and why assignment exists. Agents61 can help research underliers and paper stock strategies — it is not a live options chain.',
    bullets: [
      'Call = right to buy; Put = right to sell.',
      'Premium is the price of the contract.',
      'Defined-risk spreads vs naked short risk.',
      'Paper stock books ≠ options fills.',
    ],
    sections: [
      {
        heading: 'Vocabulary first',
        body: 'Strike, expiry, intrinsic vs time value, long vs short. If you cannot explain max loss in one sentence, do not size.',
      },
      {
        heading: 'Where Agents61 helps',
        body: 'Research the underlying with masters. US quant “wheel” language is model-premium rehearsal on stock tape — not a live OPRA chain. Keep a broker education module for Greeks live.',
      },
      {
        heading: 'Next lessons',
        body: 'Covered calls intro and defined-risk mindset pages. Always paper or tiny size first at your broker.',
      },
    ],
    faqs: [
      {
        question: 'Does Agents61 trade options for me?',
        answer: 'No. Educational framing + equity/crypto paper. No live options routing.',
      },
      {
        question: 'Is this advice?',
        answer: 'No. Education only. Options can expire worthless or produce large losses.',
      },
    ],
    related: [
      { label: 'Covered call basics', href: '/covered-call-basics' },
      { label: 'Options risk basics', href: '/options-risk-basics' },
      { label: 'US quant paper', href: '/research/us-quant' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
    ],
    ctaTitle: 'Research an underlying first',
    ctaBody: 'Ask masters on the stock before any options fantasy.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'covered-call-basics',
    path: '/covered-call-basics',
    keyword: 'covered call basics',
    title: 'Covered Call Basics — Income Framing for Beginners',
    description:
      'Covered call basics: own shares, sell a call, collect premium, cap upside. Educational intro — Agents61 paper wheel is rehearsal, not live options.',
    h1: 'Covered call basics — premium with a ceiling',
    eyebrow: 'Learn · Covered calls',
    intro:
      'A covered call means you own the shares and sell a call against them. You keep premium; you may give up upside above the strike. Assignment and taxes are real. This page is education — not a recommendation.',
    bullets: [
      'Long stock + short call.',
      'Income vs capped upside tradeoff.',
      'Watch ex-div and early assignment risk.',
      'Agents61 wheel book = model premium rehearsal.',
    ],
    sections: [
      {
        heading: 'When people misuse it',
        body: 'Selling calls on names they do not want to own, ignoring drawdown on the stock leg, treating premium as “free yield.”',
      },
      {
        heading: 'Practice path',
        body: 'Research the stock on Agents61. Read US quant wheel as a teaching tape. Open a broker paper options account for real chain practice.',
      },
    ],
    faqs: [
      {
        question: 'Is covered call safe?',
        answer: 'Safer than naked short calls, not safe. Stock can still fall hard.',
      },
    ],
    related: [
      { label: 'Options basics', href: '/options-trading-basics' },
      { label: 'Options risk', href: '/options-risk-basics' },
      { label: 'US quant', href: '/research/us-quant' },
      { label: 'Paper $100k', href: '/paper-trading-account' },
    ],
    ctaTitle: 'Research the stock leg',
    ctaBody: 'Masters first. Premium second.',
    ctaHref: '/dashboard',
    ctaGuestHref: '/register?next=%2Fdashboard',
  },
  {
    slug: 'options-risk-basics',
    path: '/options-risk-basics',
    keyword: 'options trading risk for beginners',
    title: 'Options Risk for Beginners — Max Loss Before Greeks',
    description:
      'Options risk basics: max loss, undefined risk, leverage of premium, time decay. Learn before leverage. Agents61 education — not advice.',
    h1: 'Options risk basics — max loss before Greeks',
    eyebrow: 'Learn · Options risk',
    intro:
      'Beginners memorize delta before they can state max loss. Flip that. If you cannot write the worst case in dollars, you are not ready. Agents61 will not soft-pedal that.',
    bullets: [
      'Long options: premium at risk (plus fees).',
      'Naked short: theoretically large / undefined.',
      'Spreads define risk if structured correctly.',
      'Time decay hurts longs; helps some shorts.',
    ],
    sections: [
      {
        heading: 'Write the worst case',
        body: 'One sentence, dollars, before entry. Assignment, gap risk, and liquidity count.',
      },
      {
        heading: 'Agents61 role',
        body: 'Research underliers and refuse weak equity theses. Options chain execution stays at your broker education tools.',
      },
    ],
    faqs: [
      {
        question: 'Should beginners sell options?',
        answer: 'Many educators say no until max loss is instinctive. We teach risk framing — not a strategy prescription.',
      },
    ],
    related: [
      { label: 'Options basics', href: '/options-trading-basics' },
      { label: 'Covered calls', href: '/covered-call-basics' },
      { label: 'Mandate', href: '/ai-mandate-investing' },
      { label: 'Disclaimer', href: '/disclaimer' },
    ],
    ctaTitle: 'Set a Mandate with forbidden list',
    ctaBody: 'Ban structures you do not understand.',
    ctaHref: '/dashboard?entry=mandate',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dmandate',
  },

  // —— 区块链入门 ——
  {
    slug: 'blockchain-investing-basics',
    path: '/blockchain-investing-basics',
    keyword: 'blockchain investing basics',
    title: 'Blockchain Investing Basics — BTC, ETH, Risk | Agents61',
    description:
      'Blockchain investing basics: what BTC/ETH are, custody risk, volatility, on-chain research vs equity multiples. Agents61 crypto desk — research + paper perps, not a buy button.',
    h1: 'Blockchain investing basics — without fake P/E on tokens',
    eyebrow: 'Learn · Blockchain intro',
    intro:
      'Crypto is not a cash-flow equity unless a business sits underneath. Start with settlement assets (BTC), smart-contract platforms (ETH), custody, and volatility. Agents61 keeps crypto on its own board.',
    bullets: [
      'Separate tokens from equity research.',
      'Custody and key risk are first-class.',
      'On-chain and policy narratives matter.',
      'Paper perps ≠ exchange account.',
    ],
    sections: [
      {
        heading: 'BTC and ETH in one minute',
        body: 'BTC as scarce settlement / collateral narrative. ETH as programmable platform with fee and staking debates. Neither is a free lunch.',
      },
      {
        heading: 'Agents61 crypto desk',
        body: 'Research board + paper perpetual strategies. No forced equity multiple. See /research/crypto and dashboard Crypto.',
      },
      {
        heading: 'Safety basics',
        body: 'Self-custody vs exchange risk, phishing, irreversible sends. We will not hold your keys.',
      },
    ],
    faqs: [
      {
        question: 'Can Agents61 buy crypto for me?',
        answer: 'No. Research and paper only. Use your exchange if you trade.',
      },
    ],
    related: [
      { label: 'Crypto on-chain desk', href: '/crypto-on-chain-research' },
      { label: 'Bitcoin research', href: '/bitcoin-research-desk' },
      { label: 'Research/crypto', href: '/research/crypto' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
    ],
    ctaTitle: 'Open crypto research',
    ctaBody: 'Masters on-chain — no fake P/E.',
    ctaHref: '/dashboard?entry=crypto',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dcrypto',
  },
  {
    slug: 'bitcoin-research-desk',
    path: '/bitcoin-research-desk',
    keyword: 'Bitcoin research desk',
    title: 'Bitcoin Research Desk — On-Chain Agents | Agents61',
    description:
      'Bitcoin research desk with AI masters: settlement thesis, policy risk, paper perps. Agents61 crypto board — research simulation.',
    h1: 'Bitcoin research desk — settlement narrative, not a stock multiple',
    eyebrow: 'Learn · Bitcoin',
    intro:
      'Research BTC as a settlement / collateral asset with drawdown history and policy risk. Agents61 seats write on-chain aware notes. Paper perps rehearse rules — exchanges execute if you choose.',
    bullets: [
      'Symbol path /crypto/btc.',
      'Masters avoid fake earnings multiples.',
      'Paper perpetual strategies available.',
      'Not financial advice.',
    ],
    sections: [
      {
        heading: 'What to ask the desk',
        body: 'Custody regimes, miner/security budget debates, correlation to liquidity, falsifiers for the thesis.',
      },
      {
        heading: 'Paper then venue',
        body: 'Follow crypto strategies on paper. Live size only on an exchange you trust — outside Agents61.',
      },
    ],
    faqs: [
      {
        question: 'Do you custody Bitcoin?',
        answer: 'No.',
      },
    ],
    related: [
      { label: 'Blockchain basics', href: '/blockchain-investing-basics' },
      { label: 'BTC page', href: '/crypto/btc' },
      { label: 'Crypto desk', href: '/dashboard?entry=crypto' },
      { label: 'On-chain research', href: '/crypto-on-chain-research' },
    ],
    ctaTitle: 'Open BTC research',
    ctaBody: 'Ask masters with on-chain constraints.',
    ctaHref: '/crypto/btc',
    ctaGuestHref: '/register?next=%2Fcrypto%2Fbtc',
  },
  {
    slug: 'crypto-on-chain-research',
    path: '/crypto-on-chain-research',
    keyword: 'crypto on-chain research',
    title: 'Crypto On-Chain Research Desk | Agents61',
    description:
      'Crypto on-chain research with AI masters for BTC/ETH and liquid pairs. Usage, settlement, policy — Agents61 paper perps. Not a buy button.',
    h1: 'Crypto on-chain research — usage and policy, not slide-deck TVL theater',
    eyebrow: 'Product · On-chain desk',
    intro:
      'On-chain research asks what the network is doing and what could break the story. Agents61 keeps a dedicated crypto board so equity habits do not leak fake fundamentals onto tokens.',
    bullets: [
      'BTC / ETH / SOL research board.',
      'Paper perpetual strategies.',
      'Masters with crypto-aware duties.',
      'Separate from US equity Follow book.',
    ],
    sections: [
      {
        heading: 'Method',
        body: 'Settlement, fees, security, governance, regulatory path. Red-team the narrative. Write a falsifier.',
      },
      {
        heading: 'Product entry',
        body: '/research/crypto public board; /dashboard?entry=crypto for paper Follow.',
      },
    ],
    faqs: [
      {
        question: 'Is TVL enough?',
        answer: 'No. Treat headline TVL as a starting question, not a valuation.',
      },
    ],
    related: [
      { label: 'Blockchain basics', href: '/blockchain-investing-basics' },
      { label: 'Bitcoin desk', href: '/bitcoin-research-desk' },
      { label: 'Research/crypto', href: '/research/crypto' },
      { label: 'Solutions: crypto', href: '/solutions/crypto-researchers' },
    ],
    ctaTitle: 'Open on-chain desk',
    ctaBody: 'Crypto board + paper perps.',
    ctaHref: '/dashboard?entry=crypto',
    ctaGuestHref: '/register?next=%2Fdashboard%3Fentry%3Dcrypto',
  },
];
