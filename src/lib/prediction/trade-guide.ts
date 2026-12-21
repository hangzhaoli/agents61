/**
 * Plain-language trade guidance for Prediction Desk.
 * Research simulation for self-directed execution — not investment advice.
 */

import type { GapRow } from './gaps';
import type { Confidence, PredictionMarket } from './types';
import { confidenceScore, daysUntilEnd, formatConfidencePlain, gapPlain } from './types';
import type { DeskSide } from './paper-desk';

export type GuideAction = 'lean_yes' | 'lean_no' | 'watch' | 'skip';

export type SizeBand = 'skip' | 'probe' | 'standard' | 'trim';

export type ChainCheck = {
  id: string;
  label: string;
  ok: boolean | null;
  hint: string;
};

export type TradeGuide = {
  action: GuideAction;
  side: DeskSide | null;
  headline: string;
  why: string;
  sizeBand: SizeBand;
  sizeHint: string;
  holdHint: string;
  confidenceLabel: string;
  marketOdds: number;
  ourOdds: number;
  gap: number;
  daysLeft: number | null;
  doList: string[];
  dontList: string[];
  chainChecks: ChainCheck[];
  canSuggestLive: boolean;
};

function sizeFor(confidence: Confidence, absGap: number): { band: SizeBand; hint: string } {
  if (absGap < 3) {
    return { band: 'skip', hint: 'The gap is too small to act on. Keep watching, or pick another market.' };
  }
  if (confidence === 'Low' || absGap < 6) {
    return { band: 'probe', hint: 'Probe size: about 2%–5% of capital (for example $25–$50).' };
  }
  if (confidence === 'High' && absGap >= 12) {
    return { band: 'standard', hint: 'Standard size: about 5%–10% of capital (for example $50–$100). You still set the cap.' };
  }
  return { band: 'trim', hint: 'Cautious standard size: about 3%–7% of capital (for example $30–$70).' };
}

export function buildTradeGuide(opts: {
  row: GapRow;
  stakeUsd?: number;
  /** Live wallet readiness (optional) */
  chain?: {
    connected: boolean;
    onPolygon: boolean;
    usdc: number | null;
    clobBal: number | null;
    clobAllow: number | null;
  };
}): TradeGuide {
  const { row, stakeUsd = 100, chain } = opts;
  const market = row.market;
  const gap = row.gap;
  const absGap = Math.abs(gap);
  const conf = formatConfidencePlain(row.confidence);
  const daysLeft = daysUntilEnd(market.endDate);
  const hasClob = Boolean(market.clobTokenIds?.[0] && market.clobTokenIds?.[1]);
  const { band, hint: sizeHint } = sizeFor(row.confidence, absGap);

  let action: GuideAction = 'watch';
  let side: DeskSide | null = null;
  if (absGap >= 3 && row.confidence !== 'Low') {
    action = gap > 0 ? 'lean_yes' : 'lean_no';
    side = gap > 0 ? 'YES' : 'NO';
  } else if (absGap >= 6) {
    action = gap > 0 ? 'lean_yes' : 'lean_no';
    side = gap > 0 ? 'YES' : 'NO';
  } else if (absGap < 3) {
    action = 'skip';
  }

  // Extreme mid → skip guidance for new risk
  if (market.marketProbability < 10 || market.marketProbability > 90) {
    action = 'skip';
    side = null;
  }

  const headline =
    action === 'lean_yes'
      ? `Lean YES: our odds ${row.agents61Probability}% are above the market ${market.marketProbability}%`
      : action === 'lean_no'
        ? `Lean NO: our odds ${row.agents61Probability}% are below the market ${market.marketProbability}%`
        : action === 'skip'
          ? 'Stand aside: the signal is thin, or the price is too extreme'
          : 'Read first: wait until confidence or the gap is clearer';

  const why = `${gapPlain(gap)}。${conf.detail}`;

  const holdHint =
    daysLeft == null
      ? 'No end date, so the hold is hard to size. Check the resolution rules first.'
      : daysLeft <= 0
        ? 'The resolution window has arrived or passed. Do not open a new position; only check settlement.'
        : daysLeft <= 3
          ? `Expect to hold about ${daysLeft} day(s) into resolution (short window).`
          : daysLeft <= 7
            ? `Expect to hold about ${daysLeft} days. Longer than the 1–3 day window, so size smaller.`
            : `About ${daysLeft} days to resolution. That is a longer hold; a short-horizon desk should not lead with it.`;

  const doList: string[] = [
    'Check that the resolution text matches the question (Polymarket rules).',
    `Log it on paper before Live. Notional reference about $${stakeUsd}.`,
    side
      ? `If you act: buy ${side} (CLOB BUY ${side} token).`
      : 'Do not force a side when the gap is too small.',
  ];
  if (daysLeft != null && daysLeft >= 1 && daysLeft <= 3) {
    doList.push('This sits in the 1–3 day window, which matches this desk’s default short hold.');
  }

  const dontList: string[] = [
    'Do not treat a probability as a promise of profit today.',
    'Do not size up when confidence is low.',
    'Do not skip the Polygon, USDC, and allowance checks and go straight to Live.',
  ];
  if (!hasClob) dontList.push('This market has no CLOB token. Live cannot route; use paper or the Polymarket site.');
  if (market.volumeUsd < 50_000) dontList.push('Volume is thin, so slippage can be large.');

  const chainChecks: ChainCheck[] = [
    {
      id: 'wallet',
      label: 'Wallet connected',
      ok: chain ? chain.connected : null,
      hint: 'An EOA such as MetaMask, used to sign the order.',
    },
    {
      id: 'polygon',
      label: 'Network = Polygon (137)',
      ok: chain ? chain.onPolygon : null,
      hint: 'The Polymarket CLOB settles on Polygon.',
    },
    {
      id: 'usdc',
      label: 'Wallet holds USDC.e',
      ok: chain?.usdc != null ? chain.usdc >= Math.min(stakeUsd, 10) : null,
      hint: 'Collateral is bridged USDC.e, not USDT on some other chain.',
    },
    {
      id: 'clob',
      label: 'CLOB balance and allowance are enough',
      ok:
        chain?.clobBal != null && chain?.clobAllow != null
          ? chain.clobBal >= Math.min(stakeUsd, 10) && chain.clobAllow > 0
          : null,
      hint: 'If not, deposit and approve on polymarket.com first.',
    },
    {
      id: 'tokens',
      label: 'This market has CLOB tokens',
      ok: hasClob,
      hint: hasClob ? 'A Live FAK buy can be routed.' : 'Gamma did not provide a token id.',
    },
  ];

  const canSuggestLive =
    action !== 'skip' &&
    action !== 'watch' &&
    hasClob &&
    band !== 'skip' &&
    (chain
      ? chain.connected &&
        chain.onPolygon &&
        (chain.usdc == null || chain.usdc >= 1) &&
        (chain.clobBal == null || chain.clobBal >= 1)
      : true);

  return {
    action,
    side,
    headline,
    why,
    sizeBand: action === 'skip' ? 'skip' : band,
    sizeHint: action === 'skip' ? 'No new position on this pass.' : sizeHint,
    holdHint,
    confidenceLabel: conf.short,
    marketOdds: market.marketProbability,
    ourOdds: row.agents61Probability,
    gap,
    daysLeft,
    doList,
    dontList,
    chainChecks,
    canSuggestLive,
  };
}

export function topGuideRows(rows: GapRow[], limit = 3): GapRow[] {
  return [...rows]
    .filter((r) => Math.abs(r.gap) >= 3)
    .filter((r) => r.market.marketProbability >= 10 && r.market.marketProbability <= 90)
    .sort((a, b) => {
      const score = (r: GapRow) =>
        Math.abs(r.gap) * 2 + confidenceScore(r.confidence) / 20;
      return score(b) - score(a);
    })
    .slice(0, limit);
}

export function marketToGuideRow(
  market: PredictionMarket,
  agents61: number,
  gap: number,
  confidence: Confidence
): GapRow {
  return {
    market,
    agents61Probability: agents61,
    gap,
    confidence,
    volumeUsd: market.volumeUsd,
    endDate: market.endDate,
  };
}
