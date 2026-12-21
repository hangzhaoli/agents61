/**
 * H4 — idea → runnable strategy draft (client + optional LLM).
 */

export type StrategyDraft = {
  idea: string;
  name: string;
  universe: string;
  entryRules: string[];
  exitRules: string[];
  positionSizing: string;
  forbidden: string[];
  falsifier: string;
  createdAt: string;
};

export const BUILD_DRAFT_EVENT = 'agents61-build-draft';
const STORAGE_KEY = 'agents61_build_draft_v1';

export function readBuildDraft(): StrategyDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StrategyDraft;
  } catch {
    return null;
  }
}

export function writeBuildDraft(draft: StrategyDraft): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    window.dispatchEvent(new Event(BUILD_DRAFT_EVENT));
  } catch {
    /* private mode */
  }
}

/** Deterministic scaffold when LLM is off — still a usable draft. */
export function scaffoldStrategy(idea: string): StrategyDraft {
  const trimmed = idea.trim() || 'Untitled strategy';
  const upper = trimmed.toUpperCase();
  const tickers = [...upper.matchAll(/\b([A-Z]{1,5})\b/g)]
    .map((m) => m[1])
    .filter((t) => !['A', 'I', 'THE', 'AND', 'FOR', 'WITH', 'FROM', 'INTO', 'ETF', 'US'].includes(t))
    .slice(0, 6);
  const universe = tickers.length ? tickers.join(', ') : 'Liquid US equities / ETFs you name';

  return {
    idea: trimmed,
    name: trimmed.slice(0, 48),
    universe,
    entryRules: [
      'Thesis must be written in one sentence before size.',
      'Enter only when price/volume confirms your setup (or valuation gap for value).',
      'Skip if the name is on the mandate forbidden list.',
    ],
    exitRules: [
      'Exit or halve if the falsifier fires.',
      'Trim if position exceeds mandate max %.',
      'Rehearse the drawdown on paper before live size.',
    ],
    positionSizing: 'Equal-weight slots within mandate max position %; cash floor respected.',
    forbidden: ['No order routing from this desk', 'No leverage unless mandate allows'],
    falsifier: 'Write the fact that would make you sell — before you buy.',
    createdAt: new Date().toISOString(),
  };
}
