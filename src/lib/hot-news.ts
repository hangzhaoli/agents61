/**
 * Hot finance news / discussion prompts for Home → Ideas → News.
 * Plain-language asks → conversational 3-master chat (not equity research templates).
 */

import { newsPromptFromHeadline } from '@/lib/desk-news-chat';

export type HotNewsItem = {
  id: string;
  title: string;
  /** One-line card teaser. */
  blurb: string;
  /** The news itself, shown when the card is opened. */
  detail: string;
  tags: string[];
  /** Fills the ask box only after the reader chooses Ask. */
  prompt: string;
  source?: string;
  when?: string;
};

export { newsPromptFromHeadline };

export const HOT_NEWS_FALLBACK: HotNewsItem[] = [
  {
    id: 'news-2026-gains-gone',
    title: 'Dow and Nasdaq give back their 2026 gains',
    blurb: 'US stocks closed lower on Dec 15 as AI and inflation worries returned.',
    detail:
      'On Tuesday, December 15, the Dow fell about 1.6% and turned negative for 2026. The S&P 500 dropped more than 1.2% and the Nasdaq fell about 0.8%.\nInvestors were weighing sticky wholesale inflation, a more hawkish Fed, and another down day for the AI trade. Oracle reported better-than-expected earnings and a strong revenue outlook, but the cash going into data centers stayed the worry, and that was not enough to hold the tape.',
    tags: ['US stocks', 'Dow', 'Nasdaq'],
    when: 'Dec 15, 2026',
    source: 'Dow Jones / Yahoo Finance',
    prompt: newsPromptFromHeadline(
      'Dow and Nasdaq erase their 2026 gains',
      'Dec 15 close: Dow about -1.6% and negative for the year, S&P 500 more than -1.2%, Nasdaq about -0.8%. Oracle beat and guided up, but data-center cash use is the remaining worry.'
    ),
  },
  {
    id: 'news-ppi-hike',
    title: 'Core wholesale prices jump, and a January hike is priced',
    blurb: 'November core PPI rose 0.4% on the month. Markets put a January hike near 80%.',
    detail:
      'US November producer prices fell 0.1% on the month only because energy dropped. Core PPI rose 0.4%, twice the forecast, and services prices rose 0.5%.\nAfter last week’s hike to a 4.00%–4.25% range, traders priced roughly an 80% chance of another quarter-point increase in January. New York Fed President John Williams said the underlying inflation trend is not yet moving the right way, and that further tightening will likely be appropriate next year.',
    tags: ['Fed', 'Inflation', 'PPI'],
    when: 'Dec 15, 2026',
    source: 'BLS via FXStreet / Reuters',
    prompt: newsPromptFromHeadline(
      'Core PPI surprise and January Fed hike odds near 80%',
      'November headline PPI -0.1% on energy, core PPI +0.4% month, services +0.5%. Williams said more tightening is likely appropriate next year. The Fed already hiked last week to 4.00%–4.25%.'
    ),
  },
  {
    id: 'news-btc-45k',
    title: 'Bitcoin slips under $45,000',
    blurb: 'BTC traded around $44,600 as the dollar firmed and rate-hike bets rose.',
    detail:
      'Bitcoin fell below $45,000 and was around $44,600 in early Asian trading on December 16, down about 1% on the session. Ether was near $1,390.\nThe move came with a stronger dollar and firmer bets on more Federal Reserve hikes. It is the second time this month the price has been at a low not seen in nearly three years. A lower price is a market fact. It is not, by itself, a reason to buy.',
    tags: ['Bitcoin', 'BTC', 'Rates'],
    when: 'Dec 16, 2026',
    source: 'Bloomberg',
    prompt: newsPromptFromHeadline(
      'Bitcoin trades under $45,000',
      'Around $44,600 on Dec 16, with ether near $1,390. Dollar firm, January hike odds high. Second visit this month to a low not seen in nearly three years.'
    ),
  },
  {
    id: 'news-asia-ai',
    title: 'Asia sells off on the AI trade and higher US rates',
    blurb: 'Nikkei and KOSPI fell more than 2%. Taiwan’s benchmark fell about 3%.',
    detail:
      'On Wednesday, December 16, MSCI’s Asia-Pacific index fell 1.9% to its lowest since April. Japan’s Nikkei and South Korea’s KOSPI each fell more than 2%, and Taiwan’s benchmark fell about 3%.\nThe selloff followed doubts that debt-funded AI infrastructure spending will earn its cost if US rates stay higher. Nasdaq futures were down about 0.7% and European futures more than 1%.',
    tags: ['Asia', 'AI', 'Rates'],
    when: 'Dec 16, 2026',
    source: 'Reuters',
    prompt: newsPromptFromHeadline(
      'Asian stocks fall on the AI trade and US rate-hike fears',
      'Dec 16: Asia-Pacific index -1.9%, Nikkei and KOSPI each worse than -2%, Taiwan about -3%. The worry is AI capex funded with debt if US rates keep rising.'
    ),
  },
  {
    id: 'news-nvda-slide',
    title: 'Nvidia falls again and is far below its October high',
    blurb: 'The stock dropped about 3.5% on Tuesday and is about half its Oct 6 record.',
    detail:
      'Nvidia closed Tuesday at its lowest since May 2025, down about 3.5% on the day and another 1% after hours. From the October 6 record of $239.24, the decline is about 50%.\nThe drop sat inside the broader AI-trade selloff and questions about whether the capex cycle has peaked. Chip-export rules for China remain a separate operating question. This note does not turn a price drop into a buy or a sell.',
    tags: ['Nvidia', 'NVDA', 'AI'],
    when: 'Dec 15, 2026',
    source: 'Bloomberg',
    prompt: newsPromptFromHeadline(
      'Nvidia is about 50% below its October record',
      'Down about 3.5% on Dec 15, lowest close since May 2025, about half the Oct 6 high of $239. The question is the AI capex cycle, not a one-day price.'
    ),
  },
  {
    id: 'news-gold-oil',
    title: 'Gold reclaims $3,700 while oil sits near a four-month low',
    blurb: 'Gold bid on the rate scare. US oil around $76 with Hormuz flows still moving.',
    detail:
      'Gold moved back above $3,700 as rate-hike odds rose and investors looked for a hedge. US oil traded around $76 a barrel, near a four-month low, with crude still moving through the Strait of Hormuz.\nThe 10-year Treasury yield was around 4.83%. The dollar index was near 105.8, around its highest since March 2025.',
    tags: ['Gold', 'Oil', 'Dollar'],
    when: 'Dec 16, 2026',
    source: 'Bloomberg / FXStreet',
    prompt: newsPromptFromHeadline(
      'Gold back above $3,700 and oil near a four-month low',
      'Gold above $3,700, US oil around $76, 10-year near 4.83%, dollar index near 105.8. Hormuz flows were still described as resilient.'
    ),
  },
];
