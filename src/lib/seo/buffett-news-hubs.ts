import type { SeoHub } from '@/lib/seo/hub-types';

/** Search queries for the Dec 1, 2026 Berkshire announcement. */
export const BUFFETT_SEO_KEYWORDS = [
  'Warren Buffett death',
  'Warren Buffett dies',
  'Warren Buffett dead',
  'Warren Buffett obituary',
  'Warren Buffett died at 96',
  'Buffett death',
  'Oracle of Omaha death',
  'Berkshire Hathaway Buffett death',
  'Berkshire after Buffett',
  'Berkshire Hathaway after Warren Buffett',
  'Greg Abel Berkshire',
  'BRK.B after Buffett',
  'BRK.A after Buffett death',
  'what happens to Berkshire when Buffett dies',
  'Buffett succession',
  'Warren Buffett news',
  'Buffett news research',
] as const;

const desk = '/dashboard';
const register = '/register?next=%2Fdashboard';

export const BUFFETT_NEWS_HUBS: SeoHub[] = [
  {
    slug: 'warren-buffett-death',
    path: '/warren-buffett-death',
    keyword: 'Warren Buffett death',
    title: 'Warren Buffett Death — What Berkshire Actually Announced',
    description:
      'Warren Buffett died on December 1, 2026, at 96. Berkshire Hathaway’s release, what it does not say, and the research questions that belong on the page before any BRK.B trade.',
    h1: 'Warren Buffett death — read the release before the tape',
    eyebrow: 'News · Warren Buffett · December 1, 2026',
    intro:
      'Berkshire Hathaway announced on December 1, 2026 that Warren E. Buffett, its Chairman Emeritus, died peacefully at 96. The company statement does not give a cause or a place. This page is a research map for that headline — not a eulogy trade and not a buy or sell on BRK.B.',
    bullets: [
      'Source: Berkshire Hathaway release, December 1, 2026.',
      'Role at death: Chairman Emeritus. He had retired as Chairman in September 2026.',
      'Howard Buffett is Chairman of the board. Greg Abel is Chief Executive Officer.',
      'No cause of death and no location in the company statement.',
      'Agents61 does not place the trade. Masters argue the succession questions.',
    ],
    sections: [
      {
        heading: 'What the company said',
        body: 'Berkshire Hathaway Inc. said Warren E. Buffett passed away peacefully on December 1, 2026, at the age of 96. Howard Buffett, Chairman of the board, spoke for the family: they lost a father, grandfather, and great-grandfather, and Berkshire lost the person who cared most that the company could still thrive after he was gone. He pointed to his father’s September 2026 retirement as Chairman and said the company was in excellent hands. Greg Abel, CEO, attached a tribute. Berkshire and the family will honor Buffett at the next annual meeting.',
      },
      {
        heading: 'What the release does not say',
        body: 'The statement does not list a cause of death or where he died. It does not give a capital-return plan, a special dividend, or a change in the equity portfolio. Anyone filling those blanks from a headline is writing fan fiction. Put “unknown” on the page until a filing or a later company note says otherwise.',
      },
      {
        heading: 'Research questions that survive the first day',
        body: '1) What did Buffett already hand off before this date — Chairman in September 2026, Abel as CEO — versus what the market is treating as new. 2) Which Berkshire facts are in the last 10-K and 10-Q (insurance float, operating earnings, cash, equity portfolio concentration) and which are only memories of the annual letter. 3) What would falsify “nothing operational changes” and what would falsify “the franchise breaks without him.” 4) Culture and capital allocation under Abel, as a question, not a verdict.',
      },
      {
        heading: 'How to use the desk on this headline',
        body: 'Open Home → News and use the Buffett card, or the Buffett news and Buffett playbook chips above the ask box. Three masters answer in plain language. Ask for kill-conditions and for a split between succession facts and tape emotion. Do not ask the desk for a buy rating.',
      },
    ],
    faqs: [
      {
        question: 'When did Warren Buffett die?',
        answer:
          'Berkshire Hathaway announced on December 1, 2026 that Warren E. Buffett, Chairman Emeritus, died that day at 96.',
      },
      {
        question: 'Did Berkshire say how he died?',
        answer: 'No. The December 1, 2026 release says he passed away peacefully. It does not give a cause or a location.',
      },
      {
        question: 'Who runs Berkshire now?',
        answer:
          'The release identifies Howard Buffett as Chairman of the board and Greg Abel as Chief Executive Officer. Buffett had retired as Chairman in September 2026.',
      },
      {
        question: 'Should I buy or sell BRK.B because of this?',
        answer:
          'Agents61 will not tell you to. Use the release and the filings. Price the headline only after you can say what would make the succession story wrong.',
      },
    ],
    related: [
      { label: 'Berkshire after Buffett', href: '/berkshire-after-buffett' },
      { label: 'BRK.B research after the death', href: '/brk-b-after-buffett-death' },
      { label: 'Buffett news playbook', href: '/buffett-news-research-playbook' },
      { label: 'Warren Buffett seat', href: '/masters/warren-buffett' },
      { label: 'Open the news desk', href: desk },
    ],
    ctaTitle: 'Ask the desk about the Buffett headline',
    ctaBody:
      'News chat on the Berkshire release. Masters reply in plain language. Research only — no buy button.',
    ctaHref: desk,
    ctaGuestHref: register,
  },
  {
    slug: 'berkshire-after-buffett',
    path: '/berkshire-after-buffett',
    keyword: 'Berkshire Hathaway after Warren Buffett',
    title: 'Berkshire Hathaway After Warren Buffett — Succession Facts',
    description:
      'Berkshire after Buffett: Greg Abel as CEO, Howard Buffett as Chairman, and the operating questions the December 1, 2026 announcement does not answer.',
    h1: 'Berkshire Hathaway after Warren Buffett',
    eyebrow: 'Succession · Berkshire · Greg Abel',
    intro:
      '“Berkshire after Buffett” is now a news query, not a hypothetical. The December 1, 2026 release names the seats that already existed: Howard Buffett as Chairman, Greg Abel as CEO. The research job is to separate that org chart from a story that the whole franchise just became a different company overnight.',
    bullets: [
      'Chairman of the board: Howard Buffett, per the company release.',
      'Chief Executive Officer: Gregory E. Abel.',
      'Buffett’s own September 2026 step-down as Chairman is part of the record his son cited.',
      'The release promises a tribute at the next annual meeting, not a new portfolio policy.',
      'Float, cash, and the equity book still have to be read from filings.',
    ],
    sections: [
      {
        heading: 'Succession the release actually names',
        body: 'Howard Buffett’s statement says the family lost a father and Berkshire lost the man who cared that it could thrive after he was gone. He quotes the September 2026 retirement as Chairman and says the company is in excellent hands. Abel’s tribute is attached to the same release. Those are the named facts. “Excellent hands” is a family’s judgment, not a 10-K line.',
      },
      {
        heading: 'What still has to be researched',
        body: 'Insurance float and underwriting, the railroad and energy operations, cash and T-bills, and the concentration of the public equity portfolio. None of that is rewritten by an obituary. A desk that skips the latest 10-K and 10-Q and argues only about the man is not researching Berkshire.',
      },
      {
        heading: 'Two stories that can both be lazy',
        body: 'Story A: nothing changes, so the headline is noise. Story B: the culture dies with him, so the franchise is broken. Both need a falsifier. For A: a real change in capital allocation, repurchase policy, or operating autonomy. For B: evidence that operating managers and the insurance engine were already running without his daily signature. Write both before anyone talks size.',
      },
    ],
    faqs: [
      {
        question: 'Who is CEO of Berkshire after Buffett’s death?',
        answer: 'Gregory E. Abel. The December 1, 2026 release identifies him as Chief Executive Officer.',
      },
      {
        question: 'Who is Chairman?',
        answer: 'Howard Buffett, Chairman of Berkshire’s board, is the family voice in the release.',
      },
      {
        question: 'Did the announcement change Berkshire’s portfolio?',
        answer:
          'It does not describe a portfolio change. Treat any “they will sell Apple” style claim as rumor until a filing or company statement says it.',
      },
    ],
    related: [
      { label: 'Warren Buffett death', href: '/warren-buffett-death' },
      { label: 'BRK.B after the announcement', href: '/brk-b-after-buffett-death' },
      { label: 'Playbook for the headline', href: '/buffett-news-research-playbook' },
      { label: 'Open the desk', href: desk },
    ],
    ctaTitle: 'Stress the succession, not the rumor',
    ctaBody: 'Ask masters what would falsify “nothing changes” and “the franchise breaks.” Research only.',
    ctaHref: desk,
    ctaGuestHref: register,
  },
  {
    slug: 'brk-b-after-buffett-death',
    path: '/brk-b-after-buffett-death',
    keyword: 'BRK.B after Buffett death',
    title: 'BRK.B After Buffett’s Death — Research, Not a Rating',
    description:
      'BRK.B and BRK.A after Warren Buffett’s death: which questions belong on a research page, and which ones a headline cannot answer. No buy or sell rating.',
    h1: 'BRK.B after Buffett’s death — questions, not a rating',
    eyebrow: 'BRK.B · BRK.A · Research',
    intro:
      'Searches for BRK.B after Buffett’s death spike with every alert. Agents61 is not a quote page and not a rating. The useful work is a short list of facts, unknowns, and kill-conditions around Berkshire Hathaway’s Class B and Class A shares.',
    bullets: [
      'Two share classes, one company. Do not treat a headline as a new security.',
      'Price belongs on a broker or quote site. The desk writes the argument.',
      'No target price, no buy, no sell.',
      'Key-man risk was discussed for years. The date makes it current, not automatically decisive.',
      'Cash, float, and operating earnings are filing items.',
    ],
    sections: [
      {
        heading: 'A page that can survive a week',
        body: 'Write three blocks. Facts: death announced December 1, 2026; Chairman Emeritus; Abel CEO; Howard Buffett Chairman; prior retirement as Chairman in September 2026. Unknowns: cause, any capital-return change, any portfolio instruction. Falsifiers: what operating or capital-allocation evidence would make you throw out “steady succession” or “broken culture.”',
      },
      {
        heading: 'Class A and Class B',
        body: 'BRK.A and BRK.B are the two public classes. Liquidity and vote differ. A research note that only says “Buffett stock” is not done. Say which class you mean, then go back to the business.',
      },
      {
        heading: 'What not to outsource to a chatbot',
        body: 'A single fair-value number. A claim that the stock “always” does a certain thing on bad news. A fake letter from Buffett. If the model cannot point at the release or a filing, label it as an assumption or delete it.',
      },
    ],
    faqs: [
      {
        question: 'Is this a BRK.B price quote?',
        answer: 'No. Get the print from your broker or a quote site. This page is the research checklist around the death announcement.',
      },
      {
        question: 'Will Agents61 tell me whether BRK.B is a buy?',
        answer: 'No. The desk refuses buy and sell ratings. It will staff the argument and the kill-conditions.',
      },
      {
        question: 'What keyword is this page for?',
        answer:
          'BRK.B after Buffett death, BRK.A after Buffett, and what happens to Berkshire when Buffett dies — answered as research, not a tip.',
      },
    ],
    related: [
      { label: 'Warren Buffett death', href: '/warren-buffett-death' },
      { label: 'Berkshire after Buffett', href: '/berkshire-after-buffett' },
      { label: 'Playbook', href: '/buffett-news-research-playbook' },
      { label: 'BRK.B on the desk', href: '/stocks/brk-b' },
    ],
    ctaTitle: 'Open BRK as a research question',
    ctaBody: 'Masters write alone. You keep the decision. No buy button.',
    ctaHref: desk,
    ctaGuestHref: register,
  },
  {
    slug: 'buffett-news-research-playbook',
    path: '/buffett-news-research-playbook',
    keyword: 'Buffett news research playbook',
    title: 'Buffett News Playbook — How to Use the Desk on This Headline',
    description:
      'A playbook for the Warren Buffett death headline: which card to tap, which questions to ask, and how not to turn an obituary into a trade ticket.',
    h1: 'Buffett news playbook — how to use the desk',
    eyebrow: 'Playbook · News tool · Buffett',
    intro:
      'The news tool on the home desk now has a Buffett module and a playbook module. One is the headline. The other is the sequence: release first, filings second, falsifiers third, size never from the chat.',
    bullets: [
      'News card: Buffett death — what the release says.',
      'Playbook chip: a fixed question order above the ask box.',
      'Comment runs a short master chat, not a research template.',
      'Still not advice. Still not an order ticket.',
      'Pair it with the Berkshire and BRK.B pages when you want the long version.',
    ],
    sections: [
      {
        heading: 'Play 1 — Quote the release',
        body: 'Tap the Buffett card under News, or select Buffett news above the box. First output should restate December 1, 2026, age 96, Chairman Emeritus, peaceful death, no cause in the statement, Howard Buffett as Chairman, Greg Abel as CEO. If a reply adds a cause, a location, or a portfolio order, throw it out.',
      },
      {
        heading: 'Play 2 — Split man from machine',
        body: 'Use the Buffett playbook chip. Ask what was already handed to Abel before this week, and what key-man risk is still real. Insurance float and operating companies are the machine. The letters and the annual meeting were the man. Do not collapse them into one mood.',
      },
      {
        heading: 'Play 3 — Write two kill-conditions',
        body: 'One that kills “steady succession.” One that kills “franchise broken.” Stop there for the day. A third paragraph of price targets is how obituaries become bad trades.',
      },
      {
        heading: 'Where this sits in the product',
        body: 'Home → News for the Buffett card and the playbook card. Chips above the ask box: Buffett news, Buffett playbook. Longer pages: /warren-buffett-death, /berkshire-after-buffett, /brk-b-after-buffett-death.',
      },
    ],
    faqs: [
      {
        question: 'Where is the Buffett module?',
        answer:
          'On the dashboard home, open News. The Buffett death card is at the top. The playbook card is next to it. The same two jobs are chips above the ask box.',
      },
      {
        question: 'Is the playbook a trading system?',
        answer: 'No. It is an order of questions so a death headline does not skip the release and the filings.',
      },
    ],
    related: [
      { label: 'Warren Buffett death', href: '/warren-buffett-death' },
      { label: 'Berkshire after Buffett', href: '/berkshire-after-buffett' },
      { label: 'BRK.B research', href: '/brk-b-after-buffett-death' },
      { label: 'Open News', href: desk },
    ],
    ctaTitle: 'Run the playbook on the desk',
    ctaBody: 'Buffett news card, then the playbook chip. Plain-language masters. No buy button.',
    ctaHref: desk,
    ctaGuestHref: register,
  },
];

export function buffettNewsHub(slug: string): SeoHub | undefined {
  return BUFFETT_NEWS_HUBS.find((h) => h.slug === slug);
}
