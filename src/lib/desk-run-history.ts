/**
 * Client-side ask-run history for the WorkBuddy-style execution page.
 * Full question text lives in sessionStorage for the active seed; history keeps titles.
 */

export const RUN_HISTORY_KEY = 'agents61_run_history_v1';
export const RUN_SEED_KEY = 'agents61_run_seed_v1';

export type DeskRunSeed = {
  id: string;
  question: string;
  task: string | null;
  master: string | null;
  panel: 'auto' | 'report' | 'chat';
  createdAt: string;
  title: string;
  /** Full text sent to the model when the visible question is only the card title. */
  prompt?: string;
  /** When true, the run page should start convene immediately. */
  fresh?: boolean;
};

export type DeskRunHistoryItem = {
  id: string;
  title: string;
  preview: string;
  createdAt: string;
  task: string | null;
};

function clipTitle(question: string): string {
  const flat = question.replace(/\s+/g, ' ').trim();
  if (!flat) return 'Untitled research';
  if (flat.length <= 56) return flat;
  return `${flat.slice(0, 55).trim()}…`;
}

function clipPreview(question: string): string {
  const flat = question.replace(/\s+/g, ' ').trim();
  if (flat.length <= 90) return flat;
  return `${flat.slice(0, 89).trim()}…`;
}

export function newRunId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID().replace(/-/g, '').slice(0, 16);
  }
  return `r${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export function makeRunSeed(input: {
  question: string;
  prompt?: string | null;
  task?: string | null;
  master?: string | null;
  panel?: 'auto' | 'report' | 'chat';
}): DeskRunSeed {
  const question = input.question.trim();
  const prompt = input.prompt?.trim();
  return {
    id: newRunId(),
    question,
    task: input.task ?? null,
    master: input.master ?? null,
    panel: input.panel ?? 'report',
    createdAt: new Date().toISOString(),
    title: clipTitle(question),
    prompt: prompt && prompt !== question ? prompt : undefined,
    fresh: true,
  };
}

export function writeRunSeed(seed: DeskRunSeed): void {
  try {
    sessionStorage.setItem(RUN_SEED_KEY, JSON.stringify(seed));
  } catch {
    /* ignore */
  }
}

export function readRunSeed(): DeskRunSeed | null {
  try {
    const raw = sessionStorage.getItem(RUN_SEED_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DeskRunSeed;
    if (!parsed?.id || !parsed.question) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function readRunHistory(): DeskRunHistoryItem[] {
  try {
    const raw = localStorage.getItem(RUN_HISTORY_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw) as DeskRunHistoryItem[];
    return Array.isArray(list) ? list.slice(0, 40) : [];
  } catch {
    return [];
  }
}

export function pushRunHistory(seed: DeskRunSeed): DeskRunHistoryItem[] {
  const item: DeskRunHistoryItem = {
    id: seed.id,
    title: seed.title,
    preview: clipPreview(seed.question),
    createdAt: seed.createdAt,
    task: seed.task,
  };
  const prev = readRunHistory().filter((row) => row.id !== item.id);
  const next = [item, ...prev].slice(0, 40);
  try {
    localStorage.setItem(RUN_HISTORY_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  return next;
}

export function rememberRunQuestion(id: string, question: string): void {
  try {
    sessionStorage.setItem(`agents61_run_q_${id}`, question);
  } catch {
    /* ignore */
  }
}

export function recallRunQuestion(id: string): string | null {
  try {
    return sessionStorage.getItem(`agents61_run_q_${id}`);
  } catch {
    return null;
  }
}
