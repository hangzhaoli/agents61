'use client';

import type { HotNewsItem } from '@/lib/hot-news';

/** Opened news card: the story, then an optional ask. */
export default function NewsBrief({
  item,
  onAsk,
  onClose,
}: {
  item: HotNewsItem;
  onAsk: () => void;
  onClose: () => void;
}) {
  const paragraphs = (item.detail || item.blurb)
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean)
    .filter((p, i) => !(i === 0 && p === item.title));
  const kicker = [item.when, item.source].filter(Boolean).join(' · ');

  return (
    <article className="news-brief">
      <p className="news-brief-kicker">{kicker || 'News'}</p>
      <h3>{item.title}</h3>
      {paragraphs.map((p) => (
        <p key={p.slice(0, 48)}>{p}</p>
      ))}
      <div className="news-brief-tags">
        {item.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="news-brief-actions">
        <button type="button" className="btn-primary text-xs" onClick={onAsk}>
          Ask the desk
        </button>
        <button type="button" className="btn-secondary text-xs" onClick={onClose}>
          Close
        </button>
      </div>
    </article>
  );
}
