'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import type { GapRow } from '@/lib/prediction/gaps';
import UrlImportBox from '@/components/prediction/UrlImportBox';
import TopGapsTable from '@/components/prediction/TopGapsTable';
import ScannerClient from '@/components/prediction/ScannerClient';
import PaperTradeDesk from '@/components/prediction/PaperTradeDesk';
import PredictionDisclaimer from '@/components/prediction/PredictionDisclaimer';
import WatchlistClient from '@/components/prediction/WatchlistClient';

export type PredictionsDeskView = 'pred-gaps' | 'pred-scanner' | 'pred-watchlist' | 'pred-desk';

const COPY: Record<
  PredictionsDeskView,
  { title: string; body: string }
> = {
  'pred-gaps': {
    title: 'Top gaps',
    body: 'Paste a Polymarket URL or open a gap — Agents61 probability vs crowd YES%. Research only.',
  },
  'pred-scanner': {
    title: 'Market scanner',
    body: 'Filter and sort live Polymarket rows by gap, volume, and horizon.',
  },
  'pred-watchlist': {
    title: 'Prediction watchlist',
    body: 'Markets you saved — tape vs Agents61 estimate.',
  },
  'pred-desk': {
    title: 'Prediction trade desk',
    body: 'Paper mid fills (or live CLOB when connected). Gap suggestions with rules — not custody.',
  },
};

export default function PredictionsWorkspacePane({ view }: { view: PredictionsDeskView }) {
  const [rows, setRows] = useState<GapRow[]>([]);
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(view !== 'pred-watchlist');
  const [error, setError] = useState('');
  const meta = COPY[view];

  useEffect(() => {
    if (view === 'pred-watchlist') {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError('');
    (async () => {
      try {
        const res = await fetch('/api/desk/prediction-rows', { cache: 'no-store' });
        const data = (await res.json()) as { rows?: GapRow[]; live?: boolean; error?: string };
        if (cancelled) return;
        if (!res.ok) {
          setError(data.error || 'Feed failed');
          setRows([]);
          return;
        }
        setRows(Array.isArray(data.rows) ? data.rows : []);
        setLive(Boolean(data.live));
      } catch {
        if (!cancelled) setError('The prediction feed is unavailable. Retry in a moment; cached items remain visible.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [view]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#0052d9]/20 bg-blue-50/40 p-6">
        <div className="text-xs font-bold tracking-widest text-[#0052d9] mb-1">PREDICTION MARKETS</div>
        <h2 className="text-xl font-extrabold text-slate-900">{meta.title}</h2>
        <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">{meta.body}</p>
        <p className="text-xs text-slate-500 mt-2">
          Feed: {loading ? '…' : live ? 'live Polymarket' : error ? 'offline' : 'cached / seeded'}
          {' · '}
          <Link href="/predictions" className="text-[#0052d9] font-semibold hover:underline">
            Public overview →
          </Link>
        </p>
      </div>

      {loading ? (
        <div className="card p-8 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading markets…
        </div>
      ) : null}

      {error && !loading ? (
        <p className="text-sm text-red-600">{error}</p>
      ) : null}

      {!loading && view === 'pred-gaps' ? (
        <div className="space-y-6">
          <UrlImportBox />
          <TopGapsTable rows={rows} />
        </div>
      ) : null}

      {!loading && view === 'pred-scanner' ? <ScannerClient rows={rows} /> : null}

      {view === 'pred-watchlist' ? <WatchlistClient embedded /> : null}

      {!loading && view === 'pred-desk' ? <PaperTradeDesk rows={rows} /> : null}

      <PredictionDisclaimer />
    </div>
  );
}
