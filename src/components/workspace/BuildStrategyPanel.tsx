'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Hammer, Loader2 } from 'lucide-react';
import {
  BUILD_DRAFT_EVENT,
  readBuildDraft,
  scaffoldStrategy,
  writeBuildDraft,
  type StrategyDraft,
} from '@/lib/desk-build';
import { parseMandatePlain, readMandate, writeMandate } from '@/lib/desk-mandate';

export default function BuildStrategyPanel() {
  const [idea, setIdea] = useState('');
  const [draft, setDraft] = useState<StrategyDraft | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    const sync = () => setDraft(readBuildDraft());
    sync();
    const d = readBuildDraft();
    if (d) setIdea(d.idea);
    window.addEventListener(BUILD_DRAFT_EVENT, sync);
    return () => window.removeEventListener(BUILD_DRAFT_EVENT, sync);
  }, []);

  async function build() {
    const raw = idea.trim();
    if (!raw) return;
    setBusy(true);
    setNote('');
    try {
      const res = await fetch('/api/desk/build-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea: raw }),
      });
      if (res.ok) {
        const data = (await res.json()) as { draft?: StrategyDraft };
        if (data.draft) {
          writeBuildDraft(data.draft);
          setDraft(data.draft);
          setNote(data.draft ? 'Agents61 AI draft ready.' : '');
          return;
        }
      }
      const local = scaffoldStrategy(raw);
      writeBuildDraft(local);
      setDraft(local);
      setNote('Local scaffold — Agents61 AI unavailable; refine in Quant Lab.');
    } catch {
      const local = scaffoldStrategy(raw);
      writeBuildDraft(local);
      setDraft(local);
      setNote('Local scaffold — network error.');
    } finally {
      setBusy(false);
    }
  }

  function pushIntoMandate() {
    if (!draft) return;
    const base = readMandate();
    const plain = [
      base.plain.trim(),
      `Strategy: ${draft.name}.`,
      `Universe: ${draft.universe}.`,
      `Size: ${draft.positionSizing}.`,
      draft.forbidden.length ? `Avoid: ${draft.forbidden.join(', ')}.` : '',
      draft.falsifier ? `Falsifier: ${draft.falsifier}` : '',
    ]
      .filter(Boolean)
      .join(' ');
    writeMandate(parseMandatePlain(plain, base));
    setNote('Merged into Mandate.');
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#0052d9]/20 bg-blue-50/40 p-6">
        <div className="flex items-start gap-3">
          <Hammer className="h-5 w-5 text-[#0052d9] shrink-0 mt-0.5" strokeWidth={2.25} />
          <div>
            <div className="text-xs font-bold tracking-widest text-[#0052d9] mb-1">BUILD · H4</div>
            <h2 className="text-xl font-extrabold text-slate-900">Idea → rules → paper</h2>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
              Describe a strategy in plain language. Get entry/exit/size/falsifier. Then rehearse in
              Quant Lab or Follow on Paper. Not a live order.
            </p>
          </div>
        </div>
      </div>

      <div className="card p-5 space-y-3">
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Your idea</span>
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            rows={4}
            className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052d9]/25"
            placeholder="e.g. Buy liquid US quality names after a 10% drawdown from 52w high; max 8% per name; exit if thesis on margins breaks."
          />
        </label>
        <button type="button" className="btn-primary text-sm" onClick={() => void build()} disabled={busy || !idea.trim()}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {busy ? 'Building…' : 'Build draft'}
          <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
        </button>
        {note ? <p className="text-xs text-slate-500">{note}</p> : null}
      </div>

      {draft ? (
        <div className="card p-5 space-y-4">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Draft</div>
            <h3 className="text-lg font-extrabold text-slate-900 mt-1">{draft.name}</h3>
            <p className="text-xs text-slate-500 mt-1">Universe: {draft.universe}</p>
          </div>
          <Block title="Entry" items={draft.entryRules} />
          <Block title="Exit" items={draft.exitRules} />
          <p className="text-sm text-slate-700">
            <span className="font-semibold">Sizing:</span> {draft.positionSizing}
          </p>
          <p className="text-sm text-slate-700">
            <span className="font-semibold">Falsifier:</span> {draft.falsifier}
          </p>
          {draft.forbidden.length ? (
            <p className="text-sm text-slate-700">
              <span className="font-semibold">Forbidden:</span> {draft.forbidden.join(' · ')}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="button" className="btn-secondary text-sm" onClick={pushIntoMandate}>
              Push into Mandate
            </button>
            <Link href="/dashboard?entry=quant" className="btn-primary text-sm">
              Open Quant Lab
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
            <Link href="/dashboard?entry=paper" className="btn-secondary text-sm">
              Paper $100k →
            </Link>
            <Link href="/dashboard?entry=proof" className="btn-secondary text-sm">
              Proof →
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">{title}</div>
      <ul className="space-y-1">
        {items.map((line) => (
          <li key={line} className="text-sm text-slate-700 leading-relaxed pl-3 border-l-2 border-[#0052d9]/30">
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}
