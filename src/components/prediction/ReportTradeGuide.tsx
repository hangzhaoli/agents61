'use client';

import TradeGuidePanel from '@/components/prediction/TradeGuidePanel';
import { buildTradeGuide, marketToGuideRow } from '@/lib/prediction/trade-guide';
import type { PredictionMarket, StrategyReport } from '@/lib/prediction/types';

/** Client island: blockchain trade guidance from a finished strategy report. */
export default function ReportTradeGuide({
  market,
  report,
}: {
  market: PredictionMarket;
  report: StrategyReport;
}) {
  const row = marketToGuideRow(
    market,
    report.agents61Probability,
    report.probabilityGap,
    report.confidence
  );
  const guide = buildTradeGuide({ row, stakeUsd: 100 });

  return (
    <div className="mt-6">
      <TradeGuidePanel guide={guide} title="On-chain trade guide" question={report.marketQuestion} />
      <p className="text-xs text-slate-500 mt-2">
        Open the{' '}
        <a href="/predictions/desk" className="text-[#0052d9] font-semibold hover:underline">
          desk
        </a>{' '}
        to connect a Polygon wallet and run this on paper or Live.
      </p>
    </div>
  );
}
