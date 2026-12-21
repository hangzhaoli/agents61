'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Newspaper, Search, Users } from 'lucide-react';
import { filterIdeaPresets, type IdeaKindFilter, type IdeaPreset } from '@/lib/idea-presets';
import { HOT_NEWS_FALLBACK, type HotNewsItem } from '@/lib/hot-news';
import NewsBrief from '@/components/workspace/NewsBrief';
import Link from 'next/link';

export default function DiscoverPane() {
  const router = useRouter();
  const [tab, setTab] = useState<'ideas' | 'news'>('ideas');
  const [ideaQuery, setIdeaQuery] = useState('');
  const [ideaKind, setIdeaKind] = useState<IdeaKindFilter>('all');
  const [newsItems, setNewsItems] = useState<HotNewsItem[]>(HOT_NEWS_FALLBACK);
  const [newsQuery, setNewsQuery] = useState('');
  const [openNews, setOpenNews] = useState<HotNewsItem | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/desk/hot-news', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { items?: HotNewsItem[] };
        if (!cancelled && data.items?.length) setNewsItems(data.items);
      } catch {
        /* fallback */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const ideaPresets = useMemo(
    () => filterIdeaPresets(ideaQuery, ideaKind),
    [ideaQuery, ideaKind]
  );

  const filteredNews = useMemo(() => {
    const q = newsQuery.trim().toLowerCase();
    if (!q) return newsItems;
    return newsItems.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.blurb.toLowerCase().includes(q) ||
        (n.detail || '').toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [newsItems, newsQuery]);

  function openPrompt(prompt: string, panel?: 'chat' | 'report') {
    const q = new URLSearchParams();
    q.set('entry', 'analyze');
    q.set('q', prompt);
    if (panel === 'chat') q.set('panel', 'chat');
    router.push(`/dashboard?${q.toString()}`);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ideas'}
            onClick={() => setTab('ideas')}
            className={`workspace-home-tab ${tab === 'ideas' ? 'workspace-home-tab-on' : ''}`}
          >
            Themes & questions
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'news'}
            onClick={() => setTab('news')}
            className={`workspace-home-tab ${tab === 'news' ? 'workspace-home-tab-on' : ''}`}
          >
            <Newspaper className="inline h-3.5 w-3.5 mr-1 -mt-0.5" strokeWidth={2} />
            Headlines as questions
          </button>
        </div>

        <Link href="/dashboard?entry=lineup" className="btn-secondary text-xs">
          <Users className="h-3.5 w-3.5" strokeWidth={2} />
          Screen by master lineup →
        </Link>
      </div>

      {tab === 'ideas' ? (
        <div className="card p-5">
          <div className="workspace-idea-toolbar">
            <label className="workspace-idea-search">
              <Search className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
              <input
                value={ideaQuery}
                onChange={(e) => setIdeaQuery(e.target.value)}
                placeholder="Search themes or tickers…"
                aria-label="Search idea presets"
              />
            </label>
            <div className="workspace-idea-tracks" role="group" aria-label="Idea type">
              {(
                [
                  ['all', 'All'],
                  ['theme', 'Themes'],
                  ['question', 'Questions'],
                  ['scan', 'Scans'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setIdeaKind(id)}
                  className={`workspace-home-suggest-chip ${ideaKind === id ? 'workspace-home-suggest-chip-on' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="workspace-idea-grid mt-3">
            {ideaPresets.map((p: IdeaPreset) => (
              <button
                key={p.id}
                type="button"
                onClick={() => openPrompt(p.prompt, 'report')}
                className="workspace-idea-card"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 leading-snug text-left">
                    {p.title}
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-0.5 text-xs font-semibold text-[#0052d9]">
                    Solve
                    <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {p.kind}
                  </span>
                  {p.tags.slice(0, 4).map((t) => (
                    <span key={t} className="text-[11px] text-slate-500">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5 text-left">{p.blurb}</p>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="card p-5">
          <div className="workspace-idea-toolbar">
            <label className="workspace-idea-search">
              <Search className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
              <input
                value={newsQuery}
                onChange={(e) => setNewsQuery(e.target.value)}
                placeholder="Search Fed, Nvidia, Bitcoin…"
                aria-label="Search headlines"
              />
            </label>
          </div>
          {openNews ? (
            <div className="mt-3">
              <NewsBrief
                item={openNews}
                onAsk={() => openPrompt(openNews.prompt, 'chat')}
                onClose={() => setOpenNews(null)}
              />
            </div>
          ) : null}
          <div className="workspace-idea-grid mt-3">
            {filteredNews.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setOpenNews(n)}
                className="workspace-idea-card"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 leading-snug text-left">
                    {n.title}
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-0.5 text-xs font-semibold text-[#0052d9]">
                    Read
                    <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {n.when ? <span className="text-[11px] text-slate-400">{n.when}</span> : null}
                  {n.tags.slice(0, 4).map((t) => (
                    <span key={t} className="text-[11px] text-slate-500">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5 text-left">{n.blurb}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
