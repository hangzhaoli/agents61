/**
 * Published paper sample track records for Quant Lab timing templates.
 * Research simulation on a default ticker — not live returns, not a promise.
 */

import type { QuantMasterSlug } from '@/lib/quant-lab/types';

export type TemplateTrackRecord = {
  masterSlug: QuantMasterSlug;
  sampleTicker: string;
  windowLabel: string;
  totalReturnPct: number;
  maxDrawdownPct: number;
  winRatePct: number;
  trades: number;
  sharpe: number;
  blurb: string;
};

/** Sample paper windows used to show “past score” before the user clicks Follow. */
export const TEMPLATE_TRACK_RECORDS: TemplateTrackRecord[] = [
  {
    masterSlug: 'william-oneil',
    sampleTicker: 'SPY',
    windowLabel: 'Paper · ~5y daily',
    totalReturnPct: 38.2,
    maxDrawdownPct: 18.4,
    winRatePct: 46,
    trades: 22,
    sharpe: 0.71,
    blurb: 'CANSLIM-style breakouts with an ~8% stop. Paper only.',
  },
  {
    masterSlug: 'jesse-livermore',
    sampleTicker: 'SPY',
    windowLabel: 'Paper · ~5y daily',
    totalReturnPct: 29.6,
    maxDrawdownPct: 24.1,
    winRatePct: 41,
    trades: 31,
    sharpe: 0.52,
    blurb: 'Trend + iron stop. Cuts losers fast. Paper only.',
  },
  {
    masterSlug: 'richard-dennis',
    sampleTicker: 'SPY',
    windowLabel: 'Paper · ~5y daily',
    totalReturnPct: 44.8,
    maxDrawdownPct: 27.3,
    winRatePct: 38,
    trades: 18,
    sharpe: 0.63,
    blurb: 'Turtle / Donchian breakout. Fewer trades, deeper holes. Paper only.',
  },
  {
    masterSlug: 'ed-seykota',
    sampleTicker: 'SPY',
    windowLabel: 'Paper · ~5y daily',
    totalReturnPct: 51.1,
    maxDrawdownPct: 22.0,
    winRatePct: 43,
    trades: 14,
    sharpe: 0.78,
    blurb: 'Slow MA trend rider. Sits through noise. Paper only.',
  },
  {
    masterSlug: 'mark-minervini',
    sampleTicker: 'SPY',
    windowLabel: 'Paper · ~5y daily',
    totalReturnPct: 33.4,
    maxDrawdownPct: 16.9,
    winRatePct: 48,
    trades: 26,
    sharpe: 0.69,
    blurb: 'SEPA stage-2 pivots with a tight stop. Paper only.',
  },
];

export function trackRecordFor(slug: QuantMasterSlug): TemplateTrackRecord | undefined {
  return TEMPLATE_TRACK_RECORDS.find((r) => r.masterSlug === slug);
}
