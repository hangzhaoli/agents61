import type { SeoFaq, SeoHub, SeoSection } from '@/lib/seo/hub-types';

/** Depth pack applied to thin hubs so index quality is not template-thin. */
const DEPTH: Record<
  string,
  { sections?: SeoSection[]; faqs?: SeoFaq[]; bullets?: string[] }
> = {
  'ai-mandate-investing': {
    bullets: [
      'Plain English → structured limits.',
      'Feeds Always-on Scan and Paper checks.',
      'Push Build drafts into the same constitution.',
      'Forbidden list stops pennies / leverage you do not understand.',
      'Not advice — your rules, your broker.',
    ],
    sections: [
      {
        heading: 'What to write in a Mandate (examples)',
        body: `Use numbers you can live with: “Max 8% per name. Cash floor 12%. Horizon 3+ years. Forbidden: leveraged ETFs, OTC pennies, naked short options.” Paste into the desk Mandate field and Parse & save.\n\nIf you cannot explain a forbidden line to a friend, keep it forbidden. The point of how to invest in stocks on Agents61 starts here — not with a tip.`,
      },
      {
        heading: 'How Always-on and Proof use it',
        body: `Always-on Scan compares your paper book (and later marks you care about) to max % and cash floor. Proof shows whether you armed Mandate before you fantasized about size.\n\nWithout a Mandate, “AI investing bot” is just chat. With one, the bot has a constitution.`,
      },
      {
        heading: 'Common Mandate mistakes',
        body: `Copying someone else’s size rules. Setting max % so high it never binds. Forbidding nothing. Changing rules mid-drawdown to justify averaging down.\n\nEdit Mandate when your life changes — not when Twitter changes.`,
      },
    ],
    faqs: [
      {
        question: 'Is a Mandate investment advice?',
        answer: 'No. It is your own IPS text structured for the desk.',
      },
      {
        question: 'Where do I open it?',
        answer: 'Register, then /dashboard?entry=mandate.',
      },
      {
        question: 'Can Mandate block penny stocks?',
        answer: 'Yes — put them on the forbidden list. See /how-to-trade-penny-stocks.',
      },
      {
        question: 'Does Mandate auto-trade?',
        answer: 'No. It constrains research and alerts. Tickets stay at your broker.',
      },
    ],
  },
  'ai-always-on-investing': {
    sections: [
      {
        heading: 'What Scan checks today',
        body: `Cash below floor, positions over max %, paper stops, cost moves vs your threshold, and a news reminder to open Home → News.\n\nResults land in the Always-on inbox. This is a watch layer — not push notifications to your phone yet, and not equity auto-orders.`,
      },
      {
        heading: 'How to use it in a weekly loop',
        body: `Monday: Scan after you update paper marks. Midweek: open any mandate breach before you Ask new names. Friday: Proof checklist — Mandate armed? Always-on run? Paper Follow current?\n\nPair with /ai-investing-proof and /using-ai-to-trade-stocks so “always on” does not mean “always trading.”`,
      },
      {
        heading: 'Roadmap honesty',
        body: `Scheduled push and broker-linked marks come later. Shipping watch-before-act is intentional: agentic routing without a Mandate is how accounts get hurt.`,
      },
    ],
    faqs: [
      {
        question: 'Does Always-on place trades?',
        answer: 'No. It alerts. Execution stays at your broker.',
      },
      {
        question: 'Is Always-on the same as a trading bot?',
        answer: 'No. See /ai-investing-bot-vs-trading-bot. Watch ≠ Roomba.',
      },
      {
        question: 'What should I Scan after news?',
        answer: 'Mandate breaches first, then open News chat for plain-language takes — not a panic ticket.',
      },
    ],
  },
  'ai-investing-proof': {
    sections: [
      {
        heading: 'What counts as proof here',
        body: `Logged paper fills, marked equity, and whether Mandate / Always-on / Build were armed. Template past scores from Quant/US strategies are published rehearsal — not audited live income.\n\nGreen curves on a marketing site are not proof. Your tape is.`,
      },
      {
        heading: 'How to read the checklist',
        body: `Mandate written? Always-on Scan run this week? Build draft saved? Paper Follow open? If any box is empty, you are still in tip mode.\n\nThen decide at your broker — Agents61 does not click buy.`,
      },
      {
        heading: 'Proof vs promise',
        body: `We will not promise you will make money. We will show whether you rehearsed. That is the product honesty behind “AI investing bot.”`,
      },
    ],
    faqs: [
      {
        question: 'Is paper P&L real money?',
        answer: 'No. Virtual $100k rehearsal only.',
      },
      {
        question: 'Where is Proof?',
        answer: '/dashboard?entry=proof after you register.',
      },
      {
        question: 'Do template scores guarantee future returns?',
        answer: 'No. Past paper scores are not live income.',
      },
    ],
  },
  'ai-build-strategy': {
    sections: [
      {
        heading: 'From sentence to rules',
        body: `Describe one idea in plain English. Build drafts universe, entry, exit, sizing, and a falsifier. Agents61 AI helps when keyed; otherwise you get a local scaffold.\n\nIf there is no falsifier, there is no strategy — only a vibe.`,
      },
      {
        heading: 'Push into Mandate or Paper',
        body: `Merge size limits into Mandate. Follow on Quant Lab / Paper. Proof checks whether you actually ran it.\n\nBuild never places a live equity order.`,
      },
      {
        heading: 'When Build is the wrong tool',
        body: `If you only have a ticker hunch, Ask masters first. If you only have a macro headline, use News chat. Build is for rules you can Scan.`,
      },
    ],
    faqs: [
      {
        question: 'Does Build auto-trade?',
        answer: 'No. It drafts rules. You Follow on paper or trade at your broker.',
      },
      {
        question: 'Build vs Quant Lab?',
        answer: 'Build is plain-language rules. Quant Lab compiles timing masters into paper backtests.',
      },
    ],
  },
  agents61: {
    sections: [
      {
        heading: 'What Agents61 is',
        body: `A research simulation desk staffed with up to 61 named investing methodologies. Isolated briefs, clerk stacks, Mandate, Always-on, Build, Proof, Prediction Markets odds research.\n\nBrand first: 61 investing masters. Search intent also matches AI investing bot — same desk.`,
      },
      {
        heading: 'What Agents61 is not',
        body: `Not Bloomberg. Not Seeking Alpha stars. Not a custody broker. Not a buy button. Money moves at your venue after homework.`,
      },
      {
        heading: 'Where to start',
        body: `Product hub /ai-investing-bot, guides index /guides, masters directory /masters, or Register → Mandate → Ask.`,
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
      {
        question: 'How much does it cost?',
        answer: 'Observer free (silent). Analyst from $19/mo for 16 seats. See /pricing.',
      },
    ],
  },
  'finance-ai-agent': {
    sections: [
      {
        heading: 'Agent jobs on this desk',
        body: `Master research agents, specialist tasks (comps, DCF frameworks), Mandate/Always-on/Build loop, prediction clerks, quant timing agents.\n\nA finance AI agent should do desk work — not only chat fluency.`,
      },
      {
        heading: 'Agent ≠ autopilot broker',
        body: `Finance agents that skip Mandate and falsifiers become expensive mood amplifiers. Humans stay responsible for size. See /using-ai-to-trade-stocks.`,
      },
      {
        heading: 'Try a job',
        body: `Home agent chips or Ask freeform. Attach Excel/PDF. Then Build or Paper. MCP research tools on /mcp — not equity routing.`,
      },
    ],
    faqs: [
      {
        question: 'What finance AI agents do you ship?',
        answer: 'Master seats + specialist agent-tasks + prediction seats + quant timing agents.',
      },
      {
        question: 'Can a finance AI agent trade for me?',
        answer: 'Not on Agents61. Research and paper only.',
      },
    ],
  },
  'investment-ai-agent': {
    sections: [
      {
        heading: 'Committee shape',
        body: `Investment AI agents here are named master seats. They write alone. The clerk stacks splits. You force a kill-condition.\n\nEmpty chairs are intentional — staffing is the product.`,
      },
      {
        heading: 'From agent to money',
        body: `Better homework → fewer unforced errors → capital compounds at your broker. We do not pay you and we do not click buy.`,
      },
      {
        heading: 'Single agent vs many',
        body: `One investment chatbot wearing many hats is not a committee. See /multi-agent-investing and /warren-buffett-ai-agent.`,
      },
    ],
    faqs: [
      {
        question: 'Single agent or many?',
        answer: 'Many isolated seats. That is the point versus one investment chatbot.',
      },
      {
        question: 'Is this affiliated with Buffett or other names?',
        answer: 'No. Unaffiliated simulations from public text.',
      },
    ],
  },
  'multi-agent-investing': {
    sections: [
      {
        heading: 'Why isolation matters',
        body: `If every “agent” shares one draft, you bought eloquence, not a committee. Locked seats stay dark so staffing is real.\n\nMulti-agent investing hype usually means role-play. Agents61 means unlocked seats that cannot see peers until a clerk pass.`,
      },
      {
        heading: 'Where it shows up',
        body: `Home Ask, stock pages, Prediction Markets specialized seats, Quant timing masters, News 3-seat chat (plain-language mode).`,
      },
      {
        heading: 'Division of labor vs isolated',
        body: `Isolated is default. Pipeline handoff is optional — later groups may read earlier notes; peers still cannot see each other.`,
      },
    ],
    faqs: [
      {
        question: 'Is this AutoGen for stocks?',
        answer: 'Productized investing seats with methodology cards — not a DIY agent framework.',
      },
    ],
  },
  'options-trading-basics': {
    sections: [
      {
        heading: 'Vocabulary first',
        body: `Call = right to buy; Put = right to sell. Strike, expiry, premium, intrinsic vs time value, long vs short.\n\nIf you cannot explain max loss in one sentence, do not size. See /options-risk-basics.`,
      },
      {
        heading: 'Where Agents61 helps',
        body: `Research the underlying with masters. US quant “wheel” language is model-premium rehearsal on stock tape — not a live OPRA chain. Keep broker education modules for live Greeks.`,
      },
      {
        heading: 'Next lessons',
        body: `Covered calls (/covered-call-basics) and defined-risk mindset. Always paper or tiny size first at your broker. Agents61 does not route options.`,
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
      {
        question: 'Should beginners sell options?',
        answer:
          'Many educators say no until max loss is instinctive. We teach risk framing — not a prescription.',
      },
    ],
  },
  'blockchain-investing-basics': {
    sections: [
      {
        heading: 'BTC and ETH in one minute',
        body: `BTC as scarce settlement / collateral narrative. ETH as programmable platform with fee and staking debates. Neither is a free lunch.\n\nSeparate tokens from equity research — no fake P/E.`,
      },
      {
        heading: 'Agents61 crypto desk',
        body: `Research board + paper perpetual strategies. See /research/crypto, /bitcoin-price-usd for quote vs research split, /crypto-on-chain-research for method.`,
      },
      {
        heading: 'Safety basics',
        body: `Self-custody vs exchange risk, phishing, irreversible sends. We will not hold your keys. Paper first if you do not understand withdrawals.`,
      },
    ],
    faqs: [
      {
        question: 'Can Agents61 buy crypto for me?',
        answer: 'No. Research and paper only.',
      },
      {
        question: 'Where is Bitcoin price USD?',
        answer: 'On your exchange or quote site. Our /bitcoin-price-usd page explains the split.',
      },
    ],
  },

  // —— Brand / compare leftovers ——
  'agents61-ai': {
    sections: [
      {
        heading: 'Where Agents61 AI shows up',
        body: `Brief engine labels, Build drafts, agent tasks, Always-on copy, prediction refine — branded Agents61 AI. Offline seats fall back to methodology cards so the desk never looks empty of method.\n\nPrivacy and /ai-disclosure may name providers for compliance. Product UI does not market a third-party model brand.`,
      },
      {
        heading: 'Quality bar',
        body: `Isolation survives. No averaged buy score. Falsifiers over eloquence. If a seat times out, you still get the methodology card — not a hallucinated consensus.`,
      },
      {
        heading: 'Agents61 AI vs “just ChatGPT”',
        body: `One fluent memo is not a committee. Agents61 AI writes behind named seats that cannot see each other until a clerk pass. See /compare/chatgpt and /multi-agent-investing.`,
      },
    ],
    faqs: [
      {
        question: 'Which model is Agents61 AI?',
        answer: 'A branded analysis layer. See /ai-disclosure for provider notes when required.',
      },
      {
        question: 'Does Agents61 AI give buy ratings?',
        answer: 'No. Research simulation — never “you should buy.”',
      },
    ],
  },
  'agents61-vs-public-agents': {
    sections: [
      {
        heading: 'Different jobs',
        body: `Public Agents automate inside a brokerage: intent → agent → account actions. Agents61 is a research committee with Mandate, Always-on watch, and paper proof.\n\nMany investors need both — homework here, execution there. Do not confuse research rehearsal with in-broker automation.`,
      },
      {
        heading: 'When Public Agents win',
        body: `You already know the trade and want the broker agent to place/size/rebalance inside the account. You accept broker custody and agent permissions.`,
      },
      {
        heading: 'When Agents61 wins',
        body: `You need named methods, a written constitution, kill-conditions, and a paper tape before capital is at risk. You refuse a buy button on the research desk.`,
      },
      {
        heading: 'Hybrid workflow',
        body: `Ask masters → write Mandate → Build → Proof on $100k → then place at Public (or any broker). Agents61 never routes the equity order today.`,
      },
    ],
    faqs: [
      {
        question: 'Can Agents61 replace Public Agents?',
        answer: 'No for execution. Yes for research homework. Different jobs.',
      },
      {
        question: 'Does Agents61 place trades?',
        answer: 'No equity order routing. Paper and research only.',
      },
    ],
  },
  'agents61-vs-robinhood-agents': {
    sections: [
      {
        heading: 'Research desk vs agentic brokerage',
        body: `Robinhood Agents aim to act inside a retail brokerage. Agents61 staffs 61 investing masters for isolated research, Mandate discipline, and paper rehearsal.\n\nIf your job is “click for me,” use a broker agent. If your job is “kill bad theses before I click,” use Agents61.`,
      },
      {
        heading: 'Mandate honesty',
        body: `An agent that can trade without your written max % and forbidden list is a mood amplifier with a wire. Agents61 forces Mandate → Always-on → Proof before you pretend size is safe.`,
      },
      {
        heading: 'What we will not claim',
        body: `We will not claim better fills, free commissions, or guaranteed alpha vs Robinhood. We claim clearer research process and paper proof.`,
      },
    ],
    faqs: [
      {
        question: 'Should I cancel Robinhood?',
        answer: 'No. Keep a broker. Use Agents61 for committee homework.',
      },
      {
        question: 'Is Agents61 affiliated with Robinhood?',
        answer: 'No. Independent research desk.',
      },
    ],
  },
  'covered-call-basics': {
    sections: [
      {
        heading: 'What a covered call is',
        body: `You own (or buy) shares and sell a call against them. You collect premium; you cap upside if the stock rips through the strike. Max loss still looks like stock ownership minus premium — not “free income.”\n\nIf you do not own the shares, it is not covered.`,
      },
      {
        heading: 'When people misuse it',
        body: `Selling calls on names they would panic-sell. Ignoring assignment near dividends. Treating premium as risk-free yield. Skipping /options-risk-basics until max loss is instinctive.`,
      },
      {
        heading: 'Agents61 role',
        body: `Research the underlying with masters. Paper equity rules first. We do not route live options. Broker education + tiny size after you can state max loss in one sentence.`,
      },
    ],
    faqs: [
      {
        question: 'Is covered call safe income?',
        answer: 'No. You still own equity downside. Premium only softens it.',
      },
      {
        question: 'Does Agents61 sell covered calls for me?',
        answer: 'No. Education + equity/crypto paper only.',
      },
    ],
  },
  'options-risk-basics': {
    sections: [
      {
        heading: 'Max loss before Greeks',
        body: `Long options: premium paid can go to zero. Short naked calls: theoretically unlimited. Defined-risk spreads: difference in strikes minus net credit/debit — know the number before you click.\n\nIf you cannot write max loss on a sticky note, you are not ready to size.`,
      },
      {
        heading: 'Common beginner traps',
        body: `Buying cheap OTM lotto calls as “investment.” Selling premium because “theta is friends.” Ignoring pin risk and early assignment. Confusing paper equity wheel language with live OPRA fills.`,
      },
      {
        heading: 'Desk honesty',
        body: `Agents61 teaches framing and researches underlyings. It does not place option tickets. See /options-trading-basics and /covered-call-basics next.`,
      },
    ],
    faqs: [
      {
        question: 'Should beginners sell options?',
        answer:
          'Many educators say no until max loss is instinctive. We teach risk framing — not a prescription.',
      },
      {
        question: 'Are options investment advice here?',
        answer: 'No. Education only. Options can expire worthless or produce large losses.',
      },
    ],
  },
  'bitcoin-research-desk': {
    sections: [
      {
        heading: 'Quote vs research',
        body: `Bitcoin price USD lives on exchanges and quote sites. Agents61’s Bitcoin research desk asks methodology questions: scarcity narrative, miner stress, ETF flow framing, on-chain activity — without forcing a stock P/E onto BTC.\n\nSee /bitcoin-price-usd for the quote/research split.`,
      },
      {
        heading: 'How to run a sitting',
        body: `Open crypto board or Ask with BTC context. Staff unlocked seats. Force a falsifier (“what kills the thesis in 90 days?”). Paper perpetual strategies only if you understand liquidation — otherwise stay research-only.`,
      },
      {
        heading: 'Safety',
        body: `We do not hold keys. Phishing and irreversible sends are user risk. Research simulation is not a buy signal.`,
      },
    ],
    faqs: [
      {
        question: 'Does Agents61 show live BTC price?',
        answer: 'Not as a terminal. Use your exchange; we research.',
      },
      {
        question: 'Can I buy Bitcoin here?',
        answer: 'No. Research and paper only.',
      },
    ],
  },
  'crypto-on-chain-research': {
    sections: [
      {
        heading: 'What on-chain means here',
        body: `Activity, fee, staking, and flow narratives that belong to protocols — not copy-pasted equity multiples. ETH fee burns, L2 activity, stablecoin settlement are research objects; they are not automatic buys.`,
      },
      {
        heading: 'Committee method',
        body: `Isolated seats write. Clerk stacks splits. You write a kill-condition. Pair with /blockchain-investing-basics and /research/crypto.`,
      },
      {
        heading: 'Non-goals',
        body: `No wallet custody. No guaranteed alpha. No “smart money” badge that replaces your Mandate.`,
      },
    ],
    faqs: [
      {
        question: 'Is on-chain research investment advice?',
        answer: 'No. Educational research simulation.',
      },
      {
        question: 'Which chains?',
        answer: 'BTC, ETH, SOL and the research board first — expand carefully.',
      },
    ],
  },

  // —— Satellites ——
  'best-ai-investing-bot': {
    sections: [
      {
        heading: 'How we score “best”',
        body: `Named methods you can audit. A constitution (Mandate). A watch layer (Always-on). A tape you can show (Proof). Clear non-goals: no equity order routing from Agents61, no guaranteed returns.\n\n“Best AI investing bot” for research ≠ loudest buy button.`,
      },
      {
        heading: 'When another bot wins',
        body: `If you need 24/7 order placement inside Robinhood or Public, use those agents for execution. Keep Agents61 for dig-logic homework and kill-conditions.`,
      },
      {
        heading: 'Start path',
        body: `Open /ai-investing-bot → Register → Mandate → Ask masters → Build → Paper Proof. Compare /agents61-vs-public-agents and /ai-investing-bot-vs-trading-bot if you are shopping jobs.`,
      },
      {
        heading: 'What we will not claim',
        body: `We will not claim we beat every broker agent on fill quality or that paper scores equal live income. We claim a research desk with 61 investing masters and a discipline loop.`,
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
  },
  'ai-investing-bot-for-us-stocks': {
    sections: [
      {
        heading: 'Ticker → committee → kill-condition',
        body: `Type a US symbol on the desk. Unlocked seats write alone. Clerk stacks agreements and splits. Stop after one falsifier — that is the money-saving half of “make more money.”\n\nKeep quotes on Yahoo / broker; Agents61 writes.`,
      },
      {
        heading: 'US strategies on paper',
        body: `Timing masters publish paper scores. Follow books into virtual $100k. Sync marks. Still no live equity order. Pair with /how-to-invest-in-stocks and /stocks-to-invest-in for list hygiene.`,
      },
      {
        heading: 'Coverage honesty',
        body: `US listed equities and ETFs first. EM via ADRs. A-shares later. Crypto and prediction markets sit on adjacent boards — not forced into equity multiples.`,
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
  },
  'how-to-use-ai-investing-bot': {
    sections: [
      {
        heading: 'Step 1 — Mandate',
        body: `Write max % per name, cash floor, horizon, forbidden list. Parse & save. Without this, the bot is just chat.`,
      },
      {
        heading: 'Step 2 — Ask masters',
        body: `Isolated seats dig logic on a ticker or theme. Read splits. Force a kill-condition before you fantasize size.`,
      },
      {
        heading: 'Step 3 — News (optional)',
        body: `Hunt opportunities in headlines with plain-language takes — not a panic ticket. Then Scan Always-on for Mandate breaches.`,
      },
      {
        heading: 'Step 4 — Build → Paper → Proof',
        body: `Draft rules. Follow on $100k paper. Open Proof checklist. Only then decide at your broker. Full loop on /ai-investing-bot.`,
      },
    ],
    faqs: [
      {
        question: 'How long is the first sitting?',
        answer: 'Twenty to forty minutes if you already know the name. Mandate first if you have never written rules.',
      },
      {
        question: 'Do I need all 61 seats?',
        answer: 'No. Analyst 16 is the working set. Unlock more when you need breadth.',
      },
    ],
  },
  'ai-investing-bot-vs-trading-bot': {
    sections: [
      {
        heading: 'Research bot vs trading bot',
        body: `Trading bots route or signal entries/exits on a schedule. An AI investing bot on Agents61 researches with named methods, watches Mandate breaches, and rehearses on paper.\n\nWatch ≠ Roomba. If you want unattended equity orders, use a broker or a dedicated execution stack — not this desk.`,
      },
      {
        heading: 'Where people get hurt',
        body: `Gluing a chat model to a market order without max loss, falsifiers, or paper proof. Calling that “AI investing.”`,
      },
      {
        heading: 'Hybrid',
        body: `Agents61 for homework and discipline → your trading tools or broker for tickets. See /using-ai-to-trade-stocks.`,
      },
    ],
    faqs: [
      {
        question: 'Is Agents61 a trading bot?',
        answer: 'No. Research + paper. No equity order routing.',
      },
      {
        question: 'Can I connect my broker?',
        answer: 'Not for auto-orders today. Export homework; trade where you custody.',
      },
    ],
  },
  'what-is-a-probability-gap': {
    sections: [
      {
        heading: 'Definition',
        body: `A probability gap is the distance between crowd YES odds (e.g. Polymarket) and your researched probability after a committee pass. Large gaps are research objects — not automatic bets.\n\nAgents61 compares; it never clicks Buy YES.`,
      },
      {
        heading: 'How to hunt one',
        body: `Pick a liquid market. Note mid. Staff prediction seats. Write why the crowd might be wrong and what would close the gap. Paper the rule if you must rehearse — real money stays at the venue you choose.`,
      },
      {
        heading: 'Non-goals',
        body: `No guaranteed edge. No “smart money” badge. Fees and resolution risk still exist on prediction venues.`,
      },
    ],
    faqs: [
      {
        question: 'Is a probability gap a trade signal?',
        answer: 'No. It is a research prompt. You decide elsewhere.',
      },
      {
        question: 'Where do I start?',
        answer: '/polymarket-odds-research and /predictions.',
      },
    ],
  },
  'polymarket-odds-research': {
    sections: [
      {
        heading: 'Odds as input, not oracle',
        body: `Polymarket mids are crowd prices. Agents61 treats them as inputs for probability-gap research with isolated prediction seats and a clerk stack.\n\nNever “Buy YES” from this desk.`,
      },
      {
        heading: 'Workflow',
        body: `Scanner or watchlist → note mid → convene seats → write falsifier → optional paper mid-fill rules. Pair with /what-is-a-probability-gap.`,
      },
      {
        heading: 'Risk honesty',
        body: `Resolution rules, liquidity, and fees can erase a pretty gap. Research first.`,
      },
    ],
    faqs: [
      {
        question: 'Does Agents61 bet on Polymarket?',
        answer: 'No. Research simulation and optional paper — not venue routing.',
      },
      {
        question: 'Is this affiliated with Polymarket?',
        answer: 'No. Independent research layer.',
      },
    ],
  },
  'prediction-market-paper-trading': {
    sections: [
      {
        heading: 'Why paper mids',
        body: `Rehearse entry/exit rules against mid fills before you risk venue capital. Slippage and fees still matter live — paper is honesty practice, not a promise.`,
      },
      {
        heading: 'Rules to write',
        body: `Max size, gap threshold, time stop, what closes the thesis. Build can draft; Proof checks whether you ran it.`,
      },
      {
        heading: 'Link to equity desk',
        body: `Same Mandate discipline. Prediction paper does not unlock equity auto-orders.`,
      },
    ],
    faqs: [
      {
        question: 'Is paper P&L real?',
        answer: 'No. Rehearsal only.',
      },
      {
        question: 'Can I export to Polymarket?',
        answer: 'You decide at the venue. We do not route bets.',
      },
    ],
  },
  '61-investing-masters': {
    sections: [
      {
        heading: 'What “61 investing masters” means',
        body: `Brand: sixty-one historical investor methodologies modeled as seats — Graham, Buffett, Lynch, Wood, Dalio, Burry, and the rest. Unlocked seats write. Locked seats stay empty.\n\nUnaffiliated simulations from public books and letters — not endorsements.`,
      },
      {
        heading: 'How seating works',
        body: `Observer silent → Analyst 16 → Associate 29 → Principal 48 → Committee 61. Empty chairs are the product. See /masters and /pricing.`,
      },
      {
        heading: 'AI investing bot intent',
        body: `Search may say AI investing bot. Brand stays 61 investing masters. Same desk: /ai-investing-bot.`,
      },
    ],
    faqs: [
      {
        question: 'Are the masters real people advising me?',
        answer: 'No. Methodology simulations. Not affiliated with the living or estates as advisers.',
      },
      {
        question: 'Where is the directory?',
        answer: '/masters',
      },
    ],
  },
  'warren-buffett-ai-agent': {
    sections: [
      {
        heading: 'What the seat does',
        body: `A Buffett-method simulation: owner earnings framing, moat language, circle of competence questions, and patience bias — written in isolation from other seats.\n\nNot Warren Buffett. Not Berkshire advice. Unaffiliated.`,
      },
      {
        heading: 'How to use it',
        body: `Unlock the seat on your plan. Ask on a ticker. Read the falsifier. Compare with value cluster seats on /value-investing-ai-masters. Still no buy button.`,
      },
      {
        heading: 'Common misuse',
        body: `Treating the seat as a celebrity tip service. Ignoring Mandate size. Skipping red-team seats that disagree.`,
      },
    ],
    faqs: [
      {
        question: 'Is this affiliated with Berkshire?',
        answer: 'No. Educational methodology simulation from public text.',
      },
      {
        question: 'Will the Buffett agent tell me to buy?',
        answer: 'Product rule: never “you should buy.” Research only.',
      },
    ],
  },
  'value-investing-ai-masters': {
    sections: [
      {
        heading: 'Value cluster seats',
        body: `Graham, Buffett, Klarman-style pessimism, and related quality/value methods. They write alone so “value” does not become one averaged slogan.\n\nUse when you care about margin of safety language and kill-conditions on price vs worth.`,
      },
      {
        heading: 'Pair with Mandate',
        body: `Value seats without max % still blow up accounts on leverage and pennies. Write forbidden lists. See /ai-mandate-investing.`,
      },
      {
        heading: 'Next',
        body: `/warren-buffett-ai-agent, /best-investing-books, /how-to-invest-in-stocks.`,
      },
    ],
    faqs: [
      {
        question: 'Do value seats give target prices as advice?',
        answer: 'No. Research framing only — not personalized advice.',
      },
    ],
  },
  'growth-investing-ai-masters': {
    sections: [
      {
        heading: 'Growth cluster seats',
        body: `Wood-style disruptive growth, Lynch “know what you own,” momentum/timing adjacent seats. Isolation keeps growth narratives from laundering into one hype memo.`,
      },
      {
        heading: 'Falsifiers matter more here',
        body: `Growth stories die on unit economics, competition, and funding. Force a 90-day kill-condition before you chase AI stocks lists. See /how-to-invest-in-ai-stocks.`,
      },
      {
        heading: 'Paper first',
        body: `Follow timing strategies on $100k paper. Proof checklist before broker size.`,
      },
    ],
    faqs: [
      {
        question: 'Is Cathie Wood on the desk?',
        answer: 'A methodology simulation seat — unaffiliated, not personal advice.',
      },
    ],
  },
  'macro-investing-ai-masters': {
    sections: [
      {
        heading: 'Macro cluster seats',
        body: `Dalio debt-cycle framing, Druckenmiller-style opportunistic macro, Marks pendulum language. Useful before single-name size when regime risk dominates.`,
      },
      {
        heading: 'Cycle meter',
        body: `Pair with /cycle for a regime note — not a timing ticket. Macro seats still cannot see each other until clerk.`,
      },
      {
        heading: 'Do not skip Mandate',
        body: `Macro confidence without cash floor and max % is how accounts overtrade headlines. Always-on Scan after big prints.`,
      },
    ],
    faqs: [
      {
        question: 'Will macro seats call the top?',
        answer: 'No crystal ball. Research framing and falsifiers only.',
      },
    ],
  },

  // —— Core feature hubs (depth for index quality) ——
  'ai-investing-bot': {
    sections: [
      {
        heading: 'Mission: make more money through better research',
        body: `Kill weak ideas early. Mine news for real opportunities. Rehearse rules on paper. Capital compounds at your broker — never via an Agents61 order ticket.\n\nBrand is 61 investing masters. Search intent is AI investing bot. Same desk.`,
      },
      {
        heading: 'Investing loop — Mandate · Always-on · Build · Proof',
        body: `Write how you invest. Scan breaches and stops. Draft rules from an idea. Show the paper tape. That is what “AI investing bot” means here — discipline, not vibes.\n\nDeep links: /ai-mandate-investing, /ai-always-on-investing, /ai-build-strategy, /ai-investing-proof.`,
      },
      {
        heading: '61 investing masters first',
        body: `Named seats write in isolation. Clerk stacks splits. Locked seats stay dark. Agents61 AI powers live analysis with methodology fallback. See /61-investing-masters.`,
      },
      {
        heading: 'Finance AI agents on one desk',
        body: `Master seats, specialist agent tasks, prediction clerks, Quant timing. Multi-agent investing with isolation — not one model role-playing a committee. Compare /best-ai-investing-bot and /ai-investing-bot-vs-trading-bot.`,
      },
      {
        heading: 'How to start in one sitting',
        body: `Register → Mandate → Ask a ticker you already know → write one falsifier → Build or Paper Follow → Proof checklist → decide at your broker. Guide: /how-to-use-ai-investing-bot. Index: /guides.`,
      },
    ],
    faqs: [
      {
        question: 'What is an AI investing bot?',
        answer:
          'Software that helps you research investing with AI. Agents61 is an AI investing bot with 61 named master seats, Mandate, Always-on, Build, and paper proof. Not a buy button.',
      },
      {
        question: 'Will this AI investing bot make me money?',
        answer:
          'We help you make more money by improving research quality. We do not place trades or promise returns. Money is made at your broker after better homework.',
      },
      {
        question: 'Is this investment advice?',
        answer: 'No. Research simulation and educational publication. No equity order routing.',
      },
      {
        question: 'How is this different from ChatGPT as an investing bot?',
        answer: 'Isolation and named methods. See /compare/chatgpt.',
      },
    ],
  },

  'ai-investment-committee': {
    sections: [
      {
        heading: 'Committee means empty chairs',
        body: `If you pay for 16, 45 stay empty. That is the product. A louder chat with 61 names sharing one draft is not a committee. You unlock seats; locked methodologies do not silently rewrite the brief.\n\nStaffing is the product. See /pricing and /61-investing-masters.`,
      },
      {
        heading: 'What the clerk does',
        body: `After isolated writing, a clerk stacks agreements and splits. It does not vote. It does not emit “you should buy.” Read the stack like minutes: agreements first, splits second, eloquence last.`,
      },
      {
        heading: 'Isolated vs division of labor',
        body: `Isolated is the default — seats see the ticker and their rules only. Division of labor is a sequenced pipeline (trend → cycle → selection → debate) where later groups may read earlier notes. Peers inside a group still cannot see each other.`,
      },
      {
        heading: 'Who it is for',
        body: `Intermediate investors who already pull quotes elsewhere and want named disagreement on the record. Not beginners who want a button. Not professionals who need a Bloomberg replacement.\n\nPair with /ai-stock-research and /ai-investing-bot for the full desk loop.`,
      },
    ],
    faqs: [
      {
        question: 'Is this investment advice?',
        answer: 'No. Research simulation and educational publication. No order routing.',
      },
      {
        question: 'How is this different from ChatGPT?',
        answer: 'Isolation and named methods. See /compare/chatgpt.',
      },
      {
        question: 'What do tiers unlock?',
        answer:
          'How many seats run — Analyst 16, Associate 29, Principal 48, Committee/Partners 61. You pay for staffing, not a louder chat. See /pricing.',
      },
      {
        question: 'Can I try before paying?',
        answer: 'Register to open the desk. Pricing and seating details live on /pricing.',
      },
    ],
  },
  'ai-stock-research': {
    sections: [
      {
        heading: 'Keep your tape',
        body: `Quotes live on Yahoo, Koyfin, or a broker. Agents61 writes. That split is intentional. We will not race a terminal on charts; we will staff methods after you already verified the name.\n\nSee /compare/yahoo-finance and /compare/koyfin.`,
      },
      {
        heading: 'What a run looks like',
        body: `Pick Isolated (default) or Division of labor → unlocked seats write → clerk stacks agreements and splits → you force one kill-condition before size. Eloquent paragraphs from one seat are not a vote.`,
      },
      {
        heading: 'Red team is first-class',
        body: `Debate seats exist so the bull paragraph cannot edit the bear paragraph. If you cannot write what would kill the idea, you do not have a thesis — you have a mood.`,
      },
      {
        heading: 'From research to Mandate',
        body: `After a sitting, write max % and forbidden names into Mandate, then Always-on Scan and paper Proof. Hub: /ai-investing-bot. Drill: /learn/research-a-stock-in-20-minutes.`,
      },
    ],
    faqs: [
      {
        question: 'Which market first?',
        answer: 'US listed equities. ETFs adjacent. A-shares later.',
      },
      {
        question: 'Does this replace Yahoo Finance?',
        answer: 'No. See /compare/yahoo-finance. Tape first, committee second.',
      },
      {
        question: 'Will the desk tell me what to buy?',
        answer: 'No. Briefs never end in a buy instruction. No order routing.',
      },
    ],
  },
  'stock-analysis-ai': {
    sections: [
      {
        heading: 'Who should skip this',
        body: `Beginners who want a button. Passive investors who want one ETF checkup. Anyone who needs a terminal. Agents61 is for people who already research and want disagreement on the record.`,
      },
      {
        heading: 'Why refuse a composite score',
        body: `TipRanks-style smart scores and Morningstar stars answer different jobs. For ticker research, averaging hides which method killed the idea. The clerk stacks splits instead.\n\nSee /compare/tipranks and /compare/morningstar.`,
      },
      {
        heading: 'What “stock analysis AI” means here',
        body: `Named methodologies, isolation or pipeline handoff, debate seats, and a clerk — not a chatbot that role-plays analysts in one thread. Compare /compare/chatgpt and /compare/seeking-alpha.`,
      },
      {
        heading: 'Next steps',
        body: `Open /ai-stock-research for the desk job, /stock-analysis-ai for this framing, then Register → Ask a name you already know.`,
      },
    ],
    faqs: [
      {
        question: 'Do you cover options or futures?',
        answer:
          'Educational options basics exist; live options routing does not. Equity/crypto research and paper first.',
      },
      {
        question: 'How is this different from Seeking Alpha?',
        answer: 'SA sells bylines and ratings. Agents61 sells isolated seats and splits. See /compare/seeking-alpha.',
      },
      {
        question: 'Is there a free trial analyze?',
        answer:
          'Register to open the desk. Prediction Markets also offers one free Analyze on event odds — separate from equity seating.',
      },
    ],
  },
  'investment-research-simulation': {
    sections: [
      {
        heading: 'Why we repeat “not advice”',
        body: `Because fluency is dangerous. A well-written brief can feel like a recommendation. The software is built to refuse the last sentence — no buy button, no order routing, no composite rating that pretends to be a call.`,
      },
      {
        heading: 'Unaffiliated by design',
        body: `Master seats are simulations from public text. They are not endorsed by the living people. A 13F is a filing; a brief is a method. Do not confuse them — see /compare/gurufocus and /compare/deepticker.`,
      },
      {
        heading: 'What you are buying',
        body: `Seating and compute for isolated research writing — not brokerage, not a terminal, not a tip service. Methodology notes live on /methodology. Compliance: /disclaimer and /ai-disclosure.`,
      },
      {
        heading: 'Simulation still needs a Mandate',
        body: `Homework without size rules is theater. Write Mandate, Scan Always-on, Proof on paper before broker tickets. See /ai-mandate-investing.`,
      },
    ],
    faqs: [
      {
        question: 'Are the masters affiliated?',
        answer: 'No. Unaffiliated simulations from public text. See /methodology.',
      },
      {
        question: 'Is Agents61 a registered adviser?',
        answer: 'No. Educational research simulation and publication. See /disclaimer.',
      },
      {
        question: 'Where is AI disclosure?',
        answer: 'On every public surface and at /ai-disclosure.',
      },
    ],
  },
  'prediction-market-research': {
    sections: [
      {
        heading: 'Markets price the future. Agents61 researches the odds.',
        body: `That line is the product. We compete as an intelligence layer, not as an exchange. Keep Polymarket for trading. Use Agents61 for disagreement — base rates, news, domain, market structure, Bayesian update, contrarian, red team, resolution, and risk.`,
      },
      {
        heading: 'What the committee covers',
        body: `Specialized prediction seats write, then a Prediction Clerk synthesizes range and confidence. The Probability Gap (Agents61 − Market) is disagreement under uncertainty — not a guaranteed edge. Resolution wording can dominate.\n\nDeep dive: /what-is-a-probability-gap.`,
      },
      {
        heading: 'Two-stage cost control',
        body: `Scan widely with cheap filters on Top Gaps and the scanner. Run the full committee only on candidates you open. Free desks get one Analyze to try the Strategy Report; paid desks add news layer and Pro Clerk.`,
      },
      {
        heading: 'What we will never ship',
        body: `A wallet, Buy YES/NO, or a position-size ticket disguised as research. View Market / Analyze / Watchlist only. Paper mid fills: /prediction-market-paper-trading.`,
      },
    ],
    faqs: [
      {
        question: 'Is this a Polymarket trading bot?',
        answer: 'No. Research and probability intelligence only.',
      },
      {
        question: 'Where is the live desk?',
        answer: 'Start at /predictions. Compare framing at /compare/polymarket.',
      },
      {
        question: 'What is a Probability Gap?',
        answer:
          'Agents61 estimate minus market YES%. It flags disagreement for research — not a guaranteed trade. See /learn/probability-gap-research.',
      },
      {
        question: 'Do you support Kalshi?',
        answer: 'Architecture is multi-provider. Polymarket is live first; Kalshi follows after validation.',
      },
    ],
  },
  'paper-trading-account': {
    sections: [
      {
        heading: 'What the $100k account is for',
        body: `Rehearsal. You see how a rule would occupy cash, how marks move equity, and how a stop language looks in dollars — not a track record of customer accounts, not income, not a broker API.`,
      },
      {
        heading: 'How a strategy lands in the book',
        body: `Pick a timing master and a universe pool (liquid mega-cap, growth, ETFs, or crypto majors). The desk screens, attaches live marks, and books up to N concurrent longs with equal cash slots. Sync market revalues open lots.`,
      },
      {
        heading: 'How this differs from US quant paper books',
        body: `US quant (/research/us-quant) is a single-name contract/shares/wheel tape on daily bars. The $100k account is a multi-name portfolio book you can refill from Quant Lab or the Paper desk. Both refuse live orders.`,
      },
      {
        heading: 'Proof loop',
        body: `Paper alone is not proof. Arm Mandate, run Always-on, then open Proof. Hub: /ai-investing-proof. Quant compile: /ai-quant-lab.`,
      },
    ],
    faqs: [
      {
        question: 'Is this live trading?',
        answer: 'No. Virtual cash and research marks only. No broker routing.',
      },
      {
        question: 'Where do I open the account?',
        answer:
          'Register, then open /dashboard?entry=paper. Quant Lab can also book signals into the same book.',
      },
      {
        question: 'Does Sync market use real-time quotes?',
        answer:
          'It pulls cached desk quotes and daily closes for research marks. Not a live terminal feed.',
      },
      {
        question: 'Can I reset the $100k?',
        answer:
          'Yes. Reset clears lots and restores virtual cash. Prior paper fills stay local as history until you clear the browser store.',
      },
    ],
  },
  'ai-quant-lab': {
    sections: [
      {
        heading: 'Single ticker vs full pipeline',
        body: `Compile writes a self-contained yfinance-style backtest for one symbol. Full pipeline screens a liquid pool with master proxies, ranks names, and simulates a multi-name paper path. Use pipeline when you care about selection, not one chart.`,
      },
      {
        heading: 'Trade-selection odds are not a live signal',
        body: `The odds card shrinks historical win rate toward 50% by sample size and Thorp edge language. It ranks paper candidates. It does not place an order.`,
      },
      {
        heading: 'From Lab to the $100k account',
        body: `After a pipeline run, book buy/hold signals into the virtual account at live marks. Open /dashboard?entry=paper to sync equity. That loop is “paper trading with AI strategies” without pretending we are a broker.\n\nSee /paper-trading-account.`,
      },
      {
        heading: 'Build vs Quant Lab',
        body: `Build drafts plain-language rules from an idea. Quant Lab compiles timing masters into backtests. Many users draft in Build, then stress in Quant. Neither auto-trades.`,
      },
    ],
    faqs: [
      {
        question: 'Is Quant Lab live trading?',
        answer: 'No. Paper research only. See /quant-lab.',
      },
      {
        question: 'Which masters can compile?',
        answer:
          'Timing / exit masters on the Quant Lab roster (e.g. William O’Neil, Richard Dennis, Ed Seykota, Mark Minervini, Jesse Livermore). Seating locks still apply.',
      },
      {
        question: 'Crypto in Quant Lab?',
        answer: 'Yes — BTC-USD / ETH-USD style pairs with price/volume rules. No invented equity fundamentals.',
      },
      {
        question: 'Where is the $100k book?',
        answer: 'Product hub /paper-trading-account · desk /dashboard?entry=paper.',
      },
    ],
  },
};

/** Merge depth packs into hubs — prefer pack copy when present (index quality). */
export function enrichHub(hub: SeoHub): SeoHub {
  const pack = DEPTH[hub.slug];
  if (!pack) return hub;
  return {
    ...hub,
    bullets: pack.bullets ?? hub.bullets,
    sections: pack.sections ?? hub.sections,
    faqs: pack.faqs ?? hub.faqs,
  };
}

export function enrichHubs(hubs: SeoHub[]): SeoHub[] {
  return hubs.map(enrichHub);
}
