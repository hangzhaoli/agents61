'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BellRing, Loader2, Trash2 } from 'lucide-react';
import {
  ALWAYS_ON_EVENT,
  clearAlwaysOnInbox,
  emptyAlwaysOnPrefs,
  pushAlwaysOnAlerts,
  readAlwaysOnInbox,
  readAlwaysOnPrefs,
  writeAlwaysOnPrefs,
  type AlwaysOnAlert,
  type AlwaysOnPrefs,
} from '@/lib/desk-always-on';
import { readMandate, mandateSummary } from '@/lib/desk-mandate';
import { readWatchlist } from '@/lib/watchlist';
import { readPaperAccount } from '@/lib/paper-account/store';
import { snapshot } from '@/lib/paper-account/engine';

export default function AlwaysOnPanel() {
  const [prefs, setPrefs] = useState<AlwaysOnPrefs>(emptyAlwaysOnPrefs);
  const [inbox, setInbox] = useState<AlwaysOnAlert[]>([]);
  const [scanning, setScanning] = useState(false);
  const [mandateLine, setMandateLine] = useState('');

  const sync = useCallback(() => {
    setPrefs(readAlwaysOnPrefs());
    setInbox(readAlwaysOnInbox());
    setMandateLine(mandateSummary(readMandate()));
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener(ALWAYS_ON_EVENT, sync);
    return () => window.removeEventListener(ALWAYS_ON_EVENT, sync);
  }, [sync]);

  function savePrefs(next: AlwaysOnPrefs) {
    writeAlwaysOnPrefs(next);
    setPrefs(next);
  }

  async function scanNow() {
    setScanning(true);
    try {
      const alerts: AlwaysOnAlert[] = [];
      const now = new Date().toISOString();
      const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

      if (prefs.watchMandate) {
        const m = readMandate();
        if (!m.updatedAt || !m.plain.trim()) {
          alerts.push({
            id: uid(),
            at: now,
            kind: 'mandate',
            title: 'Mandate missing',
            body: 'Write a Mandate first — Always-on needs your constitution.',
          });
        } else {
          const snap = snapshot(readPaperAccount());
          const cashPct = snap.equity > 0 ? (snap.account.cash / snap.equity) * 100 : 100;
          if (cashPct + 0.01 < m.cashFloorPct) {
            alerts.push({
              id: uid(),
              at: now,
              kind: 'mandate',
              title: 'Cash below floor',
              body: `Paper cash ${cashPct.toFixed(1)}% < mandate floor ${m.cashFloorPct}%. Trim or add cash on Paper.`,
            });
          }
          for (const lot of snap.account.positions) {
            const mv = lot.shares * lot.lastPrice;
            const pct = snap.equity > 0 ? (mv / snap.equity) * 100 : 0;
            if (pct > m.maxPositionPct + 0.5) {
              alerts.push({
                id: uid(),
                at: now,
                kind: 'mandate',
                title: `${lot.ticker} over max size`,
                body: `${pct.toFixed(1)}% of paper equity > mandate max ${m.maxPositionPct}%.`,
                symbol: lot.ticker,
              });
            }
          }
        }
      }

      if (prefs.watchPaperStops) {
        const account = readPaperAccount();
        for (const lot of account.positions) {
          if (lot.stopPrice != null && lot.lastPrice > 0 && lot.lastPrice <= lot.stopPrice) {
            alerts.push({
              id: uid(),
              at: now,
              kind: 'stop',
              title: `${lot.ticker} at/under stop`,
              body: `Last ${lot.lastPrice.toFixed(2)} ≤ stop ${lot.stopPrice.toFixed(2)}. Review on Paper — no auto sell yet.`,
              symbol: lot.ticker,
            });
          }
        }
      }

      if (prefs.watchPrices) {
        const watch = readWatchlist();
        const paper = readPaperAccount();
        const symbols = [
          ...new Set([
            ...watch.map((w) => w.symbol),
            ...paper.positions.map((p) => p.ticker),
          ]),
        ].slice(0, 24);
        if (symbols.length) {
          const res = await fetch('/api/paper-account/quotes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ symbols }),
          });
          const data = (await res.json()) as { prices?: Record<string, number> };
          const prices = data.prices ?? {};
          for (const lot of paper.positions) {
            const px = prices[lot.ticker];
            if (px == null || lot.avgCost <= 0) continue;
            const move = ((px - lot.avgCost) / lot.avgCost) * 100;
            if (Math.abs(move) >= prefs.movePct) {
              alerts.push({
                id: uid(),
                at: now,
                kind: 'price',
                title: `${lot.ticker} moved ${move >= 0 ? '+' : ''}${move.toFixed(1)}% vs cost`,
                body: `Mark ${px.toFixed(2)} vs avg ${lot.avgCost.toFixed(2)}. Threshold ±${prefs.movePct}%.`,
                symbol: lot.ticker,
              });
            }
          }
          for (const w of watch) {
            if (!w.alerts.movePct) continue;
            const px = prices[w.symbol];
            if (px == null) continue;
            alerts.push({
              id: uid(),
              at: now,
              kind: 'price',
              title: `${w.symbol} on watch`,
              body: `Cached mark ${px.toFixed(2)}. Watch move alert set at ${w.alerts.movePct}%. Re-check on next scan.`,
              symbol: w.symbol,
            });
          }
        }
      }

      if (prefs.watchNews) {
        alerts.push({
          id: uid(),
          at: now,
          kind: 'news',
          title: 'News watch armed',
          body: 'Open Home → News to hunt opportunities. Push delivery comes next — scan logs the reminder here.',
        });
      }

      if (alerts.length === 0) {
        alerts.push({
          id: uid(),
          at: now,
          kind: 'scan',
          title: 'Scan clear',
          body: 'No mandate breach, stop hit, or threshold move on this pass.',
        });
      }

      setInbox(pushAlwaysOnAlerts(alerts));
    } finally {
      setScanning(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#0052d9]/20 bg-blue-50/40 p-6">
        <div className="flex items-start gap-3">
          <BellRing className="h-5 w-5 text-[#0052d9] shrink-0 mt-0.5" strokeWidth={2.25} />
          <div>
            <div className="text-xs font-bold tracking-widest text-[#0052d9] mb-1">ALWAYS-ON · H2</div>
            <h2 className="text-xl font-extrabold text-slate-900">Watch news, prices, and your rules</h2>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
              <strong className="font-semibold text-slate-800">Manual Scan</strong> checks Mandate + Paper +
              Watchlist. Alerts stay in this browser inbox — not a background daemon, not push/email yet, not
              auto-trading. Not live quotes. Not a buy button.
            </p>
            <p className="text-xs text-slate-500 mt-2">Mandate: {mandateLine}</p>
          </div>
        </div>
      </div>

      <div className="card p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {(
          [
            ['watchMandate', 'Mandate breaches'],
            ['watchPaperStops', 'Paper stop hits'],
            ['watchPrices', 'Price / cost moves'],
            ['watchNews', 'News reminder'],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={prefs[key]}
              onChange={(e) => savePrefs({ ...prefs, [key]: e.target.checked })}
            />
            {label}
          </label>
        ))}
        <label className="sm:col-span-2 block">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Move threshold %
          </span>
          <input
            type="number"
            min={1}
            max={50}
            value={prefs.movePct}
            onChange={(e) => savePrefs({ ...prefs, movePct: Number(e.target.value) || 5 })}
            className="mt-1 w-28 rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="sm:col-span-2 block">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Notify email (hint only — push wiring later)
          </span>
          <input
            value={prefs.emailHint}
            onChange={(e) => savePrefs({ ...prefs, emailHint: e.target.value })}
            placeholder="you@email.com"
            className="mt-1 w-full max-w-md rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-primary text-sm" onClick={() => void scanNow()} disabled={scanning}>
          {scanning ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {scanning ? 'Scanning…' : 'Scan now'}
        </button>
        <Link href="/dashboard?entry=mandate" className="btn-secondary text-sm">
          Edit Mandate →
        </Link>
        <Link href="/dashboard?entry=watchlist" className="btn-secondary text-sm">
          Watchlist →
        </Link>
        <Link href="/dashboard?entry=paper" className="btn-secondary text-sm">
          Paper $100k →
        </Link>
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h3 className="text-sm font-bold text-slate-900">Alert inbox</h3>
          <button
            type="button"
            className="text-xs font-semibold text-slate-500 hover:text-red-600 inline-flex items-center gap-1"
            onClick={() => {
              clearAlwaysOnInbox();
              setInbox([]);
            }}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
        {inbox.length === 0 ? (
          <p className="text-sm text-slate-500">No alerts yet — run Scan now.</p>
        ) : (
          <ul className="space-y-2">
            {inbox.map((a) => (
              <li key={a.id} className="rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{a.title}</span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400">{a.kind}</span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{a.body}</p>
                <p className="text-[10px] text-slate-400 mt-1">{new Date(a.at).toLocaleString()}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="text-xs text-slate-400 flex items-center gap-1">
        Next: scheduled scans + push.
        <Link href="/dashboard?entry=proof" className="text-[#0052d9] font-semibold inline-flex items-center gap-0.5">
          Proof
          <ArrowRight className="h-3 w-3" />
        </Link>
      </p>
    </div>
  );
}
