/**
 * Plain-language investing mandate (IPS) — user constitution for the desk.
 * Client-local until a server sync exists. Not investment advice.
 */

export type DeskMandate = {
  version: 1;
  /** Free text the user wrote */
  plain: string;
  /** Parsed / edited structured limits */
  maxPositionPct: number;
  maxSectorPct: number;
  cashFloorPct: number;
  /** Comma or newline separated — never buy these */
  forbidden: string;
  /** Comma or newline — preferred universe / themes */
  prefer: string;
  horizon: 'weeks' | 'months' | 'years';
  style: 'growth' | 'value' | 'balanced' | 'income' | 'tactical';
  updatedAt: string | null;
};

export const MANDATE_EVENT = 'agents61-mandate';
const STORAGE_KEY = 'agents61_mandate_v1';

export function emptyMandate(): DeskMandate {
  return {
    version: 1,
    plain: '',
    maxPositionPct: 10,
    maxSectorPct: 25,
    cashFloorPct: 5,
    forbidden: 'leveraged ETFs, meme pumps, penny stocks',
    prefer: 'US large/mid caps, liquid ETFs',
    horizon: 'years',
    style: 'balanced',
    updatedAt: null,
  };
}

export function readMandate(): DeskMandate {
  if (typeof window === 'undefined') return emptyMandate();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyMandate();
    const parsed = JSON.parse(raw) as Partial<DeskMandate>;
    return { ...emptyMandate(), ...parsed, version: 1 };
  } catch {
    return emptyMandate();
  }
}

export function writeMandate(mandate: DeskMandate): void {
  if (typeof window === 'undefined') return;
  try {
    const next = { ...mandate, version: 1 as const, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(MANDATE_EVENT));
  } catch {
    /* private mode */
  }
}

/** Light heuristic parse from plain English → structured fields (no LLM required). */
export function parseMandatePlain(plain: string, base = emptyMandate()): DeskMandate {
  const text = plain.toLowerCase();
  const next = { ...base, plain };

  const pctMatch = text.match(/(?:single|one|per|max(?:imum)?)\s*(?:position|name|stock|ticker)[^\d%]{0,24}(\d{1,2})\s*%/);
  if (pctMatch) next.maxPositionPct = clamp(Number(pctMatch[1]), 1, 40);

  const cashMatch = text.match(/(?:cash|liquidity)[^\d%]{0,20}(?:at least|≥|>=|min(?:imum)?)\s*(\d{1,2})\s*%/);
  const cashMatch2 = text.match(/(?:keep|hold)\s*(\d{1,2})\s*%\s*cash/);
  if (cashMatch) next.cashFloorPct = clamp(Number(cashMatch[1]), 0, 50);
  else if (cashMatch2) next.cashFloorPct = clamp(Number(cashMatch2[1]), 0, 50);

  const sectorMatch = text.match(/(?:sector|theme)[^\d%]{0,24}(\d{1,2})\s*%/);
  if (sectorMatch) next.maxSectorPct = clamp(Number(sectorMatch[1]), 5, 60);

  if (/\b(week|swing|tactical)\b/.test(text)) next.horizon = 'weeks';
  else if (/\b(month|quarter)\b/.test(text)) next.horizon = 'months';
  else if (/\b(year|decade|long[- ]?term|compound)\b/.test(text)) next.horizon = 'years';

  if (/\b(value|margin of safety|buffett)\b/.test(text)) next.style = 'value';
  else if (/\b(growth|momentum|breakout)\b/.test(text)) next.style = 'growth';
  else if (/\b(dividend|income|yield)\b/.test(text)) next.style = 'income';
  else if (/\b(tactical|trade|short)\b/.test(text)) next.style = 'tactical';

  const forbidBits: string[] = [];
  if (/\bno\s+leverage|no\s+leveraged|avoid\s+leverage\b/.test(text)) forbidBits.push('leveraged ETFs');
  if (/\bno\s+options|avoid\s+options\b/.test(text)) forbidBits.push('options');
  if (/\bno\s+crypto|avoid\s+crypto\b/.test(text)) forbidBits.push('crypto');
  if (/\bno\s+penny|avoid\s+penny\b/.test(text)) forbidBits.push('penny stocks');
  if (/\bno\s+meme|avoid\s+meme\b/.test(text)) forbidBits.push('meme pumps');
  if (forbidBits.length) next.forbidden = [...new Set(forbidBits)].join(', ');

  return next;
}

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}

export function mandateSummary(m: DeskMandate): string {
  if (!m.plain.trim() && !m.updatedAt) return 'No mandate yet — write how you invest.';
  return `Max ${m.maxPositionPct}%/name · cash ≥${m.cashFloorPct}% · ${m.horizon} · ${m.style}`;
}
