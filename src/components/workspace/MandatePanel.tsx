'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ScrollText } from 'lucide-react';
import {
  emptyMandate,
  MANDATE_EVENT,
  mandateSummary,
  parseMandatePlain,
  readMandate,
  writeMandate,
  type DeskMandate,
} from '@/lib/desk-mandate';

const EXAMPLES = [
  'Long-term US compounding. Max 10% per name, keep 15% cash. No leveraged ETFs, no meme pumps, no options.',
  'Value bias, years horizon. Single name ≤8%. Avoid crypto and penny stocks. Prefer cash-flow businesses.',
  'Tactical growth, months. Max 12% per position, sector ≤30%. No shorting. Kill if thesis falsifies.',
];

export default function MandatePanel() {
  const [m, setM] = useState<DeskMandate>(emptyMandate);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => setM(readMandate());
    sync();
    window.addEventListener(MANDATE_EVENT, sync);
    return () => window.removeEventListener(MANDATE_EVENT, sync);
  }, []);

  function save(next: DeskMandate) {
    writeMandate(next);
    setM(next);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  }

  function applyPlain() {
    save(parseMandatePlain(m.plain, m));
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#0052d9]/20 bg-blue-50/40 p-6">
        <div className="flex items-start gap-3">
          <ScrollText className="h-5 w-5 text-[#0052d9] shrink-0 mt-0.5" strokeWidth={2.25} />
          <div>
            <div className="text-xs font-bold tracking-widest text-[#0052d9] mb-1">MANDATE · H2</div>
            <h2 className="text-xl font-extrabold text-slate-900">How you invest — in plain language</h2>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
              Your constitution for Always-on, Build, and Paper Follow. Masters research; this is{' '}
              <em>your</em> rule. Not advice. Not a buy button. Saved in this browser until cloud sync ships.
            </p>
            <p className="text-xs text-slate-500 mt-2">{mandateSummary(m)}</p>
          </div>
        </div>
      </div>

      <div className="card p-5 md:p-6 space-y-4">
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Write the mandate</span>
          <textarea
            value={m.plain}
            onChange={(e) => setM({ ...m, plain: e.target.value })}
            rows={5}
            className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0052d9]/25"
            placeholder="e.g. Long-term US compounding. Max 10% per name, keep 15% cash. No leveraged ETFs…"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex.slice(0, 24)}
              type="button"
              className="text-xs font-semibold text-slate-600 hover:text-[#0052d9] px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200"
              onClick={() => setM({ ...m, plain: ex })}
            >
              Use example
            </button>
          ))}
        </div>
        <button type="button" className="btn-primary text-sm" onClick={applyPlain}>
          Parse & save
          <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
        </button>
        {saved ? <p className="text-xs font-semibold text-emerald-600">Saved on this device.</p> : null}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field
          label="Max % per name"
          value={String(m.maxPositionPct)}
          onChange={(v) => setM({ ...m, maxPositionPct: num(v, m.maxPositionPct) })}
        />
        <Field
          label="Max % per sector"
          value={String(m.maxSectorPct)}
          onChange={(v) => setM({ ...m, maxSectorPct: num(v, m.maxSectorPct) })}
        />
        <Field
          label="Cash floor %"
          value={String(m.cashFloorPct)}
          onChange={(v) => setM({ ...m, cashFloorPct: num(v, m.cashFloorPct) })}
        />
        <label className="block card p-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Horizon</span>
          <select
            value={m.horizon}
            onChange={(e) => setM({ ...m, horizon: e.target.value as DeskMandate['horizon'] })}
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="weeks">Weeks</option>
            <option value="months">Months</option>
            <option value="years">Years</option>
          </select>
        </label>
        <label className="block card p-4 md:col-span-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Forbidden</span>
          <input
            value={m.forbidden}
            onChange={(e) => setM({ ...m, forbidden: e.target.value })}
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="block card p-4 md:col-span-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Prefer</span>
          <input
            value={m.prefer}
            onChange={(e) => setM({ ...m, prefer: e.target.value })}
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-primary text-sm" onClick={() => save(m)}>
          Save mandate
        </button>
        <Link href="/dashboard?entry=always-on" className="btn-secondary text-sm">
          Open Always-on →
        </Link>
        <Link href="/dashboard?entry=build" className="btn-secondary text-sm">
          Build a strategy →
        </Link>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block card p-4">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
        inputMode="numeric"
      />
    </label>
  );
}

function num(raw: string, fallback: number) {
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
}
