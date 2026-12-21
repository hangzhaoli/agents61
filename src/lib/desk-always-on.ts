/**
 * Always-on watch prefs + local alert inbox.
 * Scan is pull-on-demand or future cron — not a live broker daemon.
 */

export type AlwaysOnPrefs = {
  version: 1;
  watchNews: boolean;
  watchPrices: boolean;
  watchPaperStops: boolean;
  watchMandate: boolean;
  /** Notify when move vs last mark exceeds this % */
  movePct: number;
  emailHint: string;
  updatedAt: string | null;
};

export type AlwaysOnAlert = {
  id: string;
  at: string;
  kind: 'news' | 'price' | 'stop' | 'mandate' | 'scan';
  title: string;
  body: string;
  symbol?: string;
};

export const ALWAYS_ON_EVENT = 'agents61-always-on';
const PREFS_KEY = 'agents61_always_on_prefs_v1';
const INBOX_KEY = 'agents61_always_on_inbox_v1';

export function emptyAlwaysOnPrefs(): AlwaysOnPrefs {
  return {
    version: 1,
    watchNews: true,
    watchPrices: true,
    watchPaperStops: true,
    watchMandate: true,
    movePct: 5,
    emailHint: '',
    updatedAt: null,
  };
}

export function readAlwaysOnPrefs(): AlwaysOnPrefs {
  if (typeof window === 'undefined') return emptyAlwaysOnPrefs();
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return emptyAlwaysOnPrefs();
    return { ...emptyAlwaysOnPrefs(), ...(JSON.parse(raw) as Partial<AlwaysOnPrefs>), version: 1 };
  } catch {
    return emptyAlwaysOnPrefs();
  }
}

export function writeAlwaysOnPrefs(prefs: AlwaysOnPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    const next = { ...prefs, version: 1 as const, updatedAt: new Date().toISOString() };
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(ALWAYS_ON_EVENT));
  } catch {
    /* private mode */
  }
}

export function readAlwaysOnInbox(): AlwaysOnAlert[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(INBOX_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as AlwaysOnAlert[];
    return Array.isArray(parsed) ? parsed.slice(0, 40) : [];
  } catch {
    return [];
  }
}

export function writeAlwaysOnInbox(alerts: AlwaysOnAlert[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(INBOX_KEY, JSON.stringify(alerts.slice(0, 40)));
    window.dispatchEvent(new Event(ALWAYS_ON_EVENT));
  } catch {
    /* private mode */
  }
}

export function pushAlwaysOnAlerts(incoming: AlwaysOnAlert[]): AlwaysOnAlert[] {
  const next = [...incoming, ...readAlwaysOnInbox()].slice(0, 40);
  writeAlwaysOnInbox(next);
  return next;
}

export function clearAlwaysOnInbox(): void {
  writeAlwaysOnInbox([]);
}
