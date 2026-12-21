'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { PAPER_ACCOUNT_EVENT, readPaperAccount } from '@/lib/paper-account/store';
import { snapshot } from '@/lib/paper-account/engine';
import type { PaperAccountSnapshot } from '@/lib/paper-account/types';
import { TEMPLATE_TRACK_RECORDS } from '@/lib/quant-lab/template-track-records';
import { readMandate, mandateSummary } from '@/lib/desk-mandate';
import { readAlwaysOnInbox } from '@/lib/desk-always-on';
import { readBuildDraft } from '@/lib/desk-build';

export default function ProofPanel() {
  const [snap, setSnap] = useState<PaperAccountSnapshot | null>(null);
  const [mandateLine, setMandateLine] = useState('');
  const [hasMandate, setHasMandate] = useState(false);
  const [alertCount, setAlertCount] = useState(0);
  const [hasDraft, setHasDraft] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSnap(snapshot(readPaperAccount()));
      const m = readMandate();
      setMandateLine(mandateSummary(m));
      setHasMandate(Boolean(m.updatedAt));
      setAlertCount(readAlwaysOnInbox().length);
      setHasDraft(Boolean(readBuildDraft()));
    };
    sync();
    window.addEventListener(PAPER_ACCOUNT_EVENT, sync);
    return () => window.removeEventListener(PAPER_ACCOUNT_EVENT, sync);
  }, []);

  const templates = useMemo(() => TEMPLATE_TRACK_RECORDS.slice(0, 6), []);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#0052d9]/20 bg-blue-50/40 p-6">
        <div className="flex items-start gap-3">
          <BadgeCheck className="h-5 w-5 text-[#0052d9] shrink-0 mt-0.5" strokeWidth={2.25} />
          <div>
            <div className="text-xs font-bold tracking-widest text-[#0052d9] mb-1">PROOF · H3</div>
            <h2 className="text-xl font-extrabold text-slate-900">Does it work? Show the tape</h2>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
              Skeptical searchers want evidence — not slogans. Here: your paper book, past template
              scores, and whether Mandate / Always-on / Build are armed. Paper P&amp;L is rehearsal,
              not income.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Stat
          label="Paper equity"
          value={snap ? `$${snap.equity.toLocaleString(undefined, { maximumFractionDigits: 0 })}` : '—'}
        />
        <Stat
          label="Total return"
          value={
            snap
              ? `${snap.totalReturnPct >= 0 ? '+' : ''}${snap.totalReturnPct.toFixed(1)}%`
              : '—'
          }
        />
        <Stat label="Open lots" value={snap ? String(snap.openCount) : '—'} />
        <Stat label="Fills logged" value={snap ? String(snap.account.fills.length) : '—'} />
      </div>

      <div className="card p-5">
        <h3 className="text-sm font-bold text-slate-900 mb-3">Loop checklist</h3>
        <ul className="space-y-2 text-sm text-slate-700">
          <Check ok={hasMandate} label={`Mandate — ${mandateLine}`} href="/dashboard?entry=mandate" />
          <Check ok={alertCount > 0} label={`Always-on inbox — ${alertCount} alerts`} href="/dashboard?entry=always-on" />
          <Check ok={hasDraft} label="Build draft saved" href="/dashboard?entry=build" />
          <Check
            ok={(snap?.openCount ?? 0) > 0 || (snap?.account.fills.length ?? 0) > 0}
            label="Paper book has activity"
            href="/dashboard?entry=paper"
          />
        </ul>
      </div>

      <div className="card p-5">
        <div className="flex items-end justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Template past scores</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Published rehearsal scores — not a promise. Follow on paper from Strategies / Quant Lab.
            </p>
          </div>
          <Link href="/dashboard?entry=us-quant" className="text-xs font-semibold text-[#0052d9] hover:underline shrink-0">
            Strategies →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {templates.map((t) => (
            <div
              key={t.masterSlug}
              className="rounded-xl border border-slate-100 px-3 py-2.5 bg-slate-50/50"
            >
              <div className="text-sm font-bold text-slate-900 capitalize">
                {t.masterSlug.replace(/-/g, ' ')} · {t.sampleTicker}
              </div>
              <div className="text-xs text-[#0052d9] font-semibold mt-0.5">
                {t.totalReturnPct >= 0 ? '+' : ''}
                {t.totalReturnPct}% · max DD {t.maxDrawdownPct}% · {t.windowLabel}
              </div>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{t.blurb}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard?entry=paper" className="btn-primary text-sm">
          Open Paper $100k
          <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
        </Link>
        <Link href="/dashboard?entry=build" className="btn-secondary text-sm">
          Build a strategy →
        </Link>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-3">
      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</div>
      <div className="text-lg font-extrabold text-slate-900 mt-1 tabular-nums">{value}</div>
    </div>
  );
}

function Check({ ok, label, href }: { ok: boolean; label: string; href: string }) {
  return (
    <li className="flex items-center justify-between gap-2">
      <span className="inline-flex items-center gap-2 min-w-0">
        <span
          className={`h-2 w-2 rounded-full shrink-0 ${ok ? 'bg-emerald-500' : 'bg-slate-300'}`}
          aria-hidden
        />
        <span className="truncate">{label}</span>
      </span>
      <Link href={href} className="text-xs font-semibold text-[#0052d9] hover:underline shrink-0">
        Open
      </Link>
    </li>
  );
}
