'use client';

import { useEffect, useMemo, useState } from 'react';

function frameOf(q: string) {
  if (/invert/i.test(q)) return 'Inversion. Name the kill-condition before the cheer.';
  if (/dcf|wacc|sensitiv/i.test(q)) return 'Valuation skeleton. Keep every assumption on the page.';
  if (/earn|print|quarter/i.test(q)) return 'Earnings split. Do not average the print into one sentence.';
  if (/comp|versus|\bvs\b|peer/i.test(q)) return 'Comps. Say why the set is one industry, or throw a name out.';
  if (/buffett|berkshire|brk/i.test(q)) return 'Berkshire release. Known versus unknown. Do not fill the blanks.';
  if (/fed|rate|oil|capex/i.test(q)) return 'News desk. Separate the headline from the industry that has to absorb it.';
  return 'Industry first, then where this company sits inside it.';
}

export function thinkingLines(raw: string, phase: 'draft' | 'sent') {
  const q = raw.trim();
  const tickers = [...new Set(q.match(/\b[A-Z]{1,5}(?:\.[A-Z])?\b/g) ?? [])].slice(0, 4);
  const lines = [
    'Reading the ask as a research job, not a trade.',
    tickers.length ? `Names on the page: ${tickers.join(', ')}.` : 'No ticker yet. Stay with the question.',
    frameOf(q),
    'Match a master whose method fits that frame. The note gets their sign-off.',
  ];
  if (phase === 'sent') {
    lines.push(q ? `Ask locked: ${q.slice(0, 110)}${q.length > 110 ? '…' : ''}` : 'Ask locked from the attached materials.');
    lines.push('Opening the desk. Masters write. This is not a rating.');
  } else {
    lines.push('Still with you. Send when this is the question you want written.');
  }
  return lines;
}

export default function AskThinkingHarness({
  draft,
  phase,
}: {
  draft: string;
  phase: 'draft' | 'sent';
}) {
  const joined = useMemo(() => thinkingLines(draft, phase).join('\n'), [draft, phase]);
  const lines = joined.split('\n');
  const [shown, setShown] = useState(1);

  useEffect(() => {
    setShown(1);
    const timer = window.setInterval(() => {
      setShown((n) => (n >= lines.length ? n : n + 1));
    }, phase === 'sent' ? 420 : 260);
    return () => window.clearInterval(timer);
  }, [joined, lines.length, phase]);

  return (
    <div className={`ask-harness ${phase === 'sent' ? 'ask-harness-sent' : ''}`} aria-live="polite">
      <div className="ask-harness-label">{phase === 'sent' ? 'Thinking · desk' : 'Thinking'}</div>
      {phase === 'draft' && draft.trim() ? <p className="ask-harness-live">{draft.trim()}</p> : null}
      {lines.slice(0, shown).map((line) => (
        <p key={line}>{line}</p>
      ))}
      {shown < lines.length ? <span className="ask-harness-caret" aria-hidden /> : null}
    </div>
  );
}
