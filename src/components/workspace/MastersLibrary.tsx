'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { canonFor, emphasize, type CanonBlock } from '@/lib/master-library';
import { MASTERS, type Master, type PipelineGroup } from '@/lib/masters';

function Terms({ text }: { text: string }) {
  return (
    <>
      {emphasize(text).map((part, i) =>
        part.strong ? <strong key={i}>{part.text}</strong> : <span key={i}>{part.text}</span>
      )}
    </>
  );
}

function Ink({ text, said }: { text: string; said?: boolean }) {
  if (said) {
    return (
      <em className="canon-said">
        <Terms text={text} />
      </em>
    );
  }
  const bits = text.split(/(\u201c.*?\u201d|".*?")/g);
  return (
    <>
      {bits.map((bit, i) =>
        /^[\u201c"]/.test(bit) ? (
          <em key={i} className="canon-said">
            <Terms text={bit} />
          </em>
        ) : (
          <Terms key={i} text={bit} />
        )
      )}
    </>
  );
}

function Block({ block }: { block: CanonBlock }) {
  return (
    <div className="canon-block">
      {block.kicker ? <p className="canon-kicker">{block.kicker}</p> : null}
      <p>
        {block.lead ? <strong className="canon-lead">{block.lead}. </strong> : null}
        <Ink text={block.text} said={block.said} />
      </p>
    </div>
  );
}

type GroupFilter = PipelineGroup | 'all';

const FILTERS: { id: GroupFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'value', label: 'Value' },
  { id: 'growth', label: 'Growth' },
  { id: 'trend', label: 'Trend' },
  { id: 'cycle', label: 'Cycle' },
  { id: 'debate', label: 'Debate' },
  { id: 'timing', label: 'Timing' },
  { id: 'exit', label: 'Exit' },
  { id: 'quant', label: 'Quant' },
];

export default function MastersLibrary({ onAsk }: { onAsk?: (master: Master) => void }) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<GroupFilter>('all');
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const readRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!openSlug) return;
    readRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [openSlug]);

  const masters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASTERS.filter((m) => {
      if (group !== 'all' && m.group !== group) return false;
      if (!q) return true;
      const canon = canonFor(m);
      return (
        m.nameEn.toLowerCase().includes(q) ||
        m.nameCn.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.groupLabel.toLowerCase().includes(q) ||
        canon.blurb.toLowerCase().includes(q) ||
        canon.sections.some((s) => s.blocks.some((b) => b.text.toLowerCase().includes(q)))
      );
    });
  }, [query, group]);

  const open = openSlug ? MASTERS.find((m) => m.slug === openSlug) : undefined;
  const canon = open ? canonFor(open) : null;

  return (
    <div className="workspace-idea-panel">
      <div className="workspace-idea-toolbar">
        <label className="workspace-idea-search">
          <Search className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a master, a principle, a quote…"
            aria-label="Search masters"
          />
        </label>
        <div className="workspace-idea-tracks" role="group" aria-label="School">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setGroup(f.id)}
              className={`workspace-home-suggest-chip ${group === f.id ? 'workspace-home-suggest-chip-on' : ''}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <p className="text-xs text-slate-400 mb-3">
        One shelf per master: thinking, principles, strategy, stories, quotes, and the documents they come from.
      </p>
      {open && canon ? (
        <article ref={readRef} className="canon-read">
          <p className="canon-dept">
            {open.groupLabel} · {open.era}
          </p>
          <h3>{open.nameEn}</h3>
          <p className="canon-role">{open.role}</p>
          <hr className="canon-rule" />
          {canon.sections.map((section) => (
            <section key={section.id} className="canon-section">
              <h4>{section.label}</h4>
              {section.blocks.map((block) => (
                <Block key={`${section.id}-${block.kicker ?? ''}-${block.lead ?? ''}-${block.text.slice(0, 48)}`} block={block} />
              ))}
            </section>
          ))}
          <div className="news-brief-actions">
            {onAsk ? (
              <button type="button" className="btn-primary text-xs" onClick={() => onAsk(open)}>
                Ask the desk
              </button>
            ) : null}
            <button type="button" className="btn-secondary text-xs" onClick={() => setOpenSlug(null)}>
              Close
            </button>
          </div>
        </article>
      ) : null}
      <div className="workspace-idea-grid">
        {masters.map((m) => (
            <button
              key={m.slug}
              type="button"
              onClick={() => setOpenSlug(m.slug)}
              className="workspace-idea-card"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-bold text-slate-900 leading-snug text-left">{m.nameEn}</span>
                <span className="shrink-0 inline-flex items-center gap-0.5 text-xs font-semibold text-[#0052d9]">
                  Read
                  <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {m.groupLabel}
                </span>
                <span className="text-[11px] text-slate-500">{m.role}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mt-1.5 text-left">{m.quote}</p>
            </button>
        ))}
        {masters.length === 0 ? (
          <p className="text-sm text-slate-500 col-span-full py-6 text-center">
            No master matches — try another name or school.
          </p>
        ) : null}
      </div>
    </div>
  );
}
