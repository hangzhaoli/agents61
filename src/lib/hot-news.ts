/**
 * Hot finance news / discussion prompts for Home → Ideas → News.
 * Plain-language asks → conversational 3-master chat (not equity research templates).
 */

import { newsPromptFromHeadline } from '@/lib/desk-news-chat';

export type HotNewsItem = {
  id: string;
  title: string;
  blurb: string;
  tags: string[];
  /** Fills the ask box; desk runs a 3-master chat panel */
  prompt: string;
  source?: string;
};

export { newsPromptFromHeadline };

export const HOT_NEWS_FALLBACK: HotNewsItem[] = [
  {
    id: 'news-buffett-death',
    title: 'Warren Buffett has died — what did Berkshire actually say?',
    blurb: 'December 1, 2026 release. Age 96. No cause in the statement. Succession before any tape call.',
    tags: ['Buffett', 'Berkshire', 'BRK.B'],
    prompt: newsPromptFromHeadline(
      'Berkshire Hathaway says Warren Buffett, Chairman Emeritus, died on December 1, 2026 at 96',
      'What does the company release actually establish — and what must stay marked unknown (cause, portfolio changes)? Separate Greg Abel as CEO and Howard Buffett as Chairman from a buy or sell on BRK.B.'
    ),
    source: 'Berkshire release',
  },
  {
    id: 'news-buffett-playbook',
    title: 'Buffett headline playbook — release, then falsifiers',
    blurb: 'How to use this news: quote the release, split the man from the machine, write two kill-conditions. Not a trade ticket.',
    tags: ['Buffett', 'Playbook', 'News'],
    prompt: newsPromptFromHeadline(
      'Playbook for the Warren Buffett death headline',
      'Walk the order: (1) restate only the December 1, 2026 Berkshire facts, (2) what was already handed to Greg Abel before this week, (3) one kill-condition for “nothing changes” and one for “the franchise breaks.” No buy or sell.'
    ),
    source: 'Desk playbook',
  },
  {
    id: 'news-anthropic-outlook',
    title: 'Anthropic’s next chapter — what would falsify it?',
    blurb: 'Public signals only. Growth narrative vs competition and compute cost.',
    tags: ['Anthropic', 'AI labs', 'Outlook'],
    prompt: newsPromptFromHeadline(
      'Anthropic future outlook is back in the tape',
      'What would falsify the growth narrative over the next 24 months — and what can an ordinary investor actually underwrite from public news?'
    ),
    source: 'Desk curated',
  },
  {
    id: 'news-openai-outlook',
    title: 'OpenAI future — filings vs keynote',
    blurb: 'No cap table required. What public signals actually matter?',
    tags: ['OpenAI', 'AI labs', 'Outlook'],
    prompt: newsPromptFromHeadline(
      'OpenAI future outlook from public headlines',
      'If you never see the cap table, which signals matter — product velocity, partner concentration, or regulation — and what would make the story look wrong?'
    ),
    source: 'Desk curated',
  },
  {
    id: 'news-nvda-tape',
    title: 'NVIDIA news — scarcity or cycle?',
    blurb: 'Capex, ROIC, and kill-conditions before any size talk.',
    tags: ['NVIDIA', 'NVDA', 'AI'],
    prompt: newsPromptFromHeadline(
      'NVIDIA and AI infrastructure headlines',
      'Is this still scarcity priced as permanent — or a cycle? What kill-conditions belong on the page first?'
    ),
    source: 'Desk curated',
  },
  {
    id: 'news-fed-path',
    title: 'Fed path vs soft-landing narrative',
    blurb: 'Rates, cuts, and whether the soft-landing story still holds.',
    tags: ['Macro', 'Rates', 'Fed'],
    prompt: newsPromptFromHeadline(
      'Fed path versus the soft-landing narrative',
      'Markets are arguing about rate cuts and whether a soft landing is still priced as permanent.'
    ),
    source: 'Desk curated',
  },
  {
    id: 'news-ai-capex',
    title: 'AI capex hangover — who still earns ROIC?',
    blurb: 'Hyperscaler spend debate. Separate infrastructure from narrative.',
    tags: ['AI', 'Capex', 'ROIC'],
    prompt: newsPromptFromHeadline(
      'AI capex may be topping in the market’s imagination',
      'Who still earns a real return on power, cooling, and networking — not only chips?'
    ),
    source: 'Desk curated',
  },
  {
    id: 'news-china-adr',
    title: 'China ADR / delisting chatter',
    blurb: 'Structure and listing risk before any name.',
    tags: ['China', 'ADR', 'Policy'],
    prompt: newsPromptFromHeadline(
      'China ADR and delisting / audit chatter',
      'What should an ordinary investor actually worry about — structure, policy, or just noise?'
    ),
    source: 'Desk curated',
  },
  {
    id: 'news-oil-shock',
    title: 'Oil / geopolitics shock tape',
    blurb: 'Energy beta vs inflation pass-through.',
    tags: ['Energy', 'Geopolitics'],
    prompt: newsPromptFromHeadline(
      'Oil and geopolitics shock headlines',
      'Is this a lasting supply shock or just a headline spike?'
    ),
    source: 'Desk curated',
  },
  {
    id: 'news-btc-etf-flow',
    title: 'BTC ETF flows vs on-chain story',
    blurb: 'Flows are not owner earnings.',
    tags: ['Crypto', 'ETF', 'BTC'],
    prompt: newsPromptFromHeadline(
      'BTC ETF flows versus the on-chain / settlement story',
      'What would make “institutional forever” look wrong?'
    ),
    source: 'Desk curated',
  },
  {
    id: 'news-bank-credit',
    title: 'Regional bank / credit stress watch',
    blurb: 'Credit cracks vs equity beta.',
    tags: ['Banks', 'Credit'],
    prompt: newsPromptFromHeadline(
      'Regional bank and private-credit stress headlines',
      'When does this stop being noise and start being a real problem?'
    ),
    source: 'Desk curated',
  },
  {
    id: 'news-mega-cap-conc',
    title: 'Mega-cap concentration debate',
    blurb: 'Index concentration vs mean reversion.',
    tags: ['Indices', 'Concentration'],
    prompt: newsPromptFromHeadline(
      'US mega-cap concentration is back in the debate',
      'Is this healthy leadership or a crowded accident waiting for gravity?'
    ),
    source: 'Desk curated',
  },
  {
    id: 'news-ipo-window',
    title: 'IPO / secondary window chatter',
    blurb: 'When the window opens, quality filters still apply.',
    tags: ['IPO', 'Primary'],
    prompt: newsPromptFromHeadline(
      'IPO and secondary window talk is heating up',
      'How do you tell a real business from a “window narrative”?'
    ),
    source: 'Desk curated',
  },
];
