import { FEATURE_HUBS } from '@/lib/seo/feature-hubs';
import { BOOK_HUBS } from '@/lib/seo/book-hubs';

export type GuideLink = { href: string; label: string; blurb: string };

export type GuideCluster = {
  id: string;
  title: string;
  intro: string;
  links: GuideLink[];
};

const bySlug = (slugs: string[]): GuideLink[] =>
  slugs
    .map((slug) => {
      const h = FEATURE_HUBS.find((x) => x.slug === slug) ?? BOOK_HUBS.find((x) => x.slug === slug);
      if (!h) return null;
      return {
        href: h.path,
        label: h.h1.length > 72 ? h.keyword : h.h1,
        blurb: h.description.slice(0, 140),
      };
    })
    .filter((x): x is GuideLink => Boolean(x));

/** Public crawl hub — groups keyword pages for humans + internal PageRank. */
export const GUIDE_CLUSTERS: GuideCluster[] = [
  {
    id: 'investing-basics',
    title: 'How to invest',
    intro: 'Process pages for stock investing — not tip sheets.',
    links: [
      ...bySlug([
        'how-to-invest-in-stocks',
        'stocks-to-invest-in',
        'how-to-use-ai-investing-bot',
        'ai-mandate-investing',
        'paper-trading-account',
      ]),
      {
        href: '/cases/priya-kindergarten-ai',
        label: 'Case: Priya · kindergarten deposit + AI',
        blurb: 'Life floor → Mandate → Ask → paper → broker. Hypothetical illustration.',
      },
    ],
  },
  {
    id: 'ai-stocks',
    title: 'AI stocks & AI trading',
    intro: 'Rising intent around AI equities and using AI on the desk.',
    links: bySlug([
      'how-to-invest-in-ai-stocks',
      'ai-stocks-to-invest-in',
      'using-ai-to-trade-stocks',
      'why-ai-stocks-are-down',
      'nvidia-stock-price',
      'anthropic-ai-outlook',
      'openai-future-outlook',
      'ai-investing-bot',
      'best-ai-investing-bot',
    ]),
  },
  {
    id: 'product-loop',
    title: 'Agents61 product loop',
    intro: 'Mandate · Always-on · Build · Proof — the investing loop modules.',
    links: bySlug([
      'ai-mandate-investing',
      'ai-always-on-investing',
      'ai-build-strategy',
      'ai-investing-proof',
      'agents61',
      'agents61-ai',
      'finance-ai-agent',
      'investment-ai-agent',
      'multi-agent-investing',
    ]),
  },
  {
    id: 'compare',
    title: 'Compare',
    intro: 'Research desk vs broker agents and trading bots.',
    links: bySlug([
      'agents61-vs-etrade',
      'agents61-vs-public-agents',
      'agents61-vs-robinhood-agents',
      'ai-investing-bot-vs-trading-bot',
    ]),
  },
  {
    id: 'learn-markets',
    title: 'Options · crypto · small caps',
    intro: 'Educational frames before leverage or narrative trades.',
    links: bySlug([
      'options-trading-basics',
      'covered-call-basics',
      'options-risk-basics',
      'blockchain-investing-basics',
      'bitcoin-price-usd',
      'bitcoin-research-desk',
      'crypto-on-chain-research',
      'small-cap-stocks',
      'how-to-trade-penny-stocks',
    ]),
  },
  {
    id: 'books',
    title: 'Book lists',
    intro: 'Investing, stocks, economics, and finance textbooks.',
    links: BOOK_HUBS.map((h) => ({
      href: h.path,
      label: h.h1.length > 72 ? h.keyword : h.h1,
      blurb: h.description.slice(0, 140),
    })),
  },
  {
    id: 'masters-pred',
    title: 'Masters & prediction',
    intro: 'Named seats and probability-gap research.',
    links: bySlug([
      '61-investing-masters',
      'warren-buffett-ai-agent',
      'value-investing-ai-masters',
      'growth-investing-ai-masters',
      'macro-investing-ai-masters',
      'what-is-a-probability-gap',
      'polymarket-odds-research',
      'prediction-market-research',
    ]),
  },
];
