'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { AGENT_TASKS, type AgentTaskId } from '@/lib/agent-tasks';

export type SuggestSelection = 'home' | AgentTaskId;

const SHORT: Record<AgentTaskId, string> = {
  comps: 'Comps',
  dcf: 'DCF',
  earnings: 'Earnings',
  'meta-earnings': 'Meta',
  'ma-sellside': 'M&A',
  'personal-finance': 'Household',
  invert: 'Invert',
  headline: 'Headline',
  sizing: 'Sizing',
  'ten-year': 'Ten-year',
  'filing-gap': 'Filing',
  philosophy: 'Philosophy',
  habits: 'Habits',
  values: 'Values',
  'buffett-news': 'Buffett',
  'buffett-playbook': 'Playbook',
};

/**
 * Single-row horizontal filter — WorkBuddy-style scroll rail for agent jobs.
 */
export default function DeskModuleSuggest({
  active,
  onSelect,
}: {
  active: SuggestSelection | null;
  onSelect: (next: SuggestSelection) => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  function syncEdges() {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }

  useEffect(() => {
    syncEdges();
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => syncEdges();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncEdges);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncEdges);
    };
  }, []);

  function nudge(dir: -1 | 1) {
    scrollerRef.current?.scrollBy({ left: dir * 180, behavior: 'smooth' });
  }

  return (
    <div className="workspace-home-filter-rail" aria-label="Finance agent jobs">
      <button
        type="button"
        className="workspace-home-filter-nudge"
        aria-label="Scroll left"
        disabled={!canLeft}
        onClick={() => nudge(-1)}
      >
        <ChevronLeft className="h-4 w-4" strokeWidth={2.25} />
      </button>
      <div ref={scrollerRef} className="workspace-home-filter-scroll">
        <button
          type="button"
          onClick={() => onSelect('home')}
          className={`workspace-home-filter-chip ${active === 'home' ? 'workspace-home-filter-chip-on' : ''}`}
        >
          <Home className="h-3.5 w-3.5" strokeWidth={2.25} />
          <span>Home</span>
        </button>
        {AGENT_TASKS.map((task) => {
          const on = active === task.id;
          return (
            <button
              key={task.id}
              type="button"
              title={task.labelEn}
              onClick={() => onSelect(task.id)}
              className={`workspace-home-filter-chip ${on ? 'workspace-home-filter-chip-on' : ''}`}
            >
              <span>{SHORT[task.id]}</span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className="workspace-home-filter-nudge"
        aria-label="Scroll right"
        disabled={!canRight}
        onClick={() => nudge(1)}
      >
        <ChevronRight className="h-4 w-4" strokeWidth={2.25} />
      </button>
    </div>
  );
}
