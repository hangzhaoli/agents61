'use client';

import { useEffect, useState } from 'react';
import { INDUSTRY_MORE } from '@/components/workspace/home-finance-report-more';

export default function DemoCloserRead({
  id,
  title,
  prompt,
}: {
  id: string;
  title: string;
  prompt: string;
}) {
  const seed = INDUSTRY_MORE[id] ?? '';
  const [text, setText] = useState(seed);
  const [live, setLive] = useState(false);
  const [phase, setPhase] = useState<'writing' | 'ready'>('writing');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/desk/demo-closer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, title, prompt }),
        });
        const data = (await res.json()) as { content?: string; live?: boolean };
        if (cancelled || !data.content?.trim()) return;
        setText(data.content.trim());
        setLive(Boolean(data.live));
      } catch {
        /* keep the thin version */
      } finally {
        if (!cancelled) setPhase('ready');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, title, prompt]);

  if (!text && phase === 'ready') return null;

  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section className="home-doc-section home-doc-closer">
      <h3>Closer read</h3>
      <p className="home-doc-closer-kicker">
        {phase === 'writing'
          ? 'Reading this note’s industry page and writing the detail that was only sketched.'
          : live
            ? 'Written for this open · Agents61 AI. Research only. Not a rating.'
            : 'Industry aside from the note. Live write is off on this desk.'}
      </p>
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
    </section>
  );
}
