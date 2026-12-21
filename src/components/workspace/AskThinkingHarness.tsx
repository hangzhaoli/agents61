'use client';

import { useEffect, useMemo, useState } from 'react';

function clip(text: string, max = 120) {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= max) return flat;
  return `${flat.slice(0, max - 1).trim()}…`;
}

function jobFrom(q: string) {
  if (/invert|kill-condition|falsif/i.test(q)) {
    return 'This is an inversion. The first thing written is the fact that breaks the story, not the upside.';
  }
  if (/dcf|wacc|valuation|multiple|price/i.test(q)) {
    return 'This is a valuation ask. Each driver stays labeled as a fact or an assumption. No single target.';
  }
  if (/comp|versus|\bvs\b|peer/i.test(q)) {
    return 'This is a comparison. The set has to be one industry, or a name comes off the page.';
  }
  if (/news chat|headline|anthropic|openai|fed|capex/i.test(q)) {
    return 'This is a news question. Split what the headline says from what an investor can actually underwrite.';
  }
  if (/ten-year|10-year|hold|compound/i.test(q)) {
    return 'This is a long-hold ask. The note has to say what must stay true for that many years.';
  }
  if (/earn|quarter|print/i.test(q)) {
    return 'This is an earnings ask. Keep the print in pieces. Do not average it into one sentence.';
  }
  return 'Reading it as research: what has to be true, and what would make that note wrong.';
}

export function thinkingLines(raw: string, phase: 'draft' | 'sent') {
  const q = raw.trim().replace(/\s+/g, ' ');
  if (!q) return ['No sentence yet. The desk waits for the ask.'];
  const notTickers = new Set([
    'AI', 'US', 'USA', 'ETF', 'CEO', 'CFO', 'IPO', 'DCF', 'WACC', 'EM', 'ADR', 'SEC', 'GDP',
    'FCF', 'EPS', 'PE', 'EV', 'IRA', 'FED', 'USD', 'THE', 'AND', 'FOR',
  ]);
  const tickers = [
    ...new Set(
      (q.match(/\b[A-Z]{1,5}(?:\.[A-Z])?\b/g) ?? []).filter((token) => !notTickers.has(token))
    ),
  ].slice(0, 4);
  const withoutNames = q.replace(/\b[A-Z]{1,5}(?:\.[A-Z])?\b/g, '').replace(/\s+/g, ' ').trim();
  const lines = [
    `Read the sentence: ${clip(q, 140)}`,
    tickers.length
      ? `Names pulled out of it: ${tickers.join(', ')}. Those are the subjects, not a buy list.`
      : 'No ticker in the sentence. The question itself is the subject.',
    jobFrom(q),
  ];
  if (withoutNames.length > 18 && withoutNames.length + 8 < q.length) {
    lines.push(`The part that still has to be answered in prose: ${clip(withoutNames, 110)}`);
  }
  lines.push('A master whose method fits that job writes the note, and signs it. Not a rating.');
  lines.push(
    phase === 'sent'
      ? 'Ask is locked on that wording. The desk is writing now.'
      : 'Still editing. Send when this is the question you want written.'
  );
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
