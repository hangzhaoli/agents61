/**
 * One shelf for a master's published method: thinking, principles,
 * strategy, stories, quotes, and the documents those come from.
 * Drawn from the persona card and the source pack. No invented biography.
 */

import { getMasterDossier } from '@/lib/master-dossier';
import { GROUP_META, type Master } from '@/lib/masters';
import { getPersona } from '@/lib/personas';
import { getSourcePack } from '@/lib/personas/source-pack';

export type CanonBlock = {
  kicker?: string;
  text: string;
  /** Their own words, set in italic. */
  said?: boolean;
  /** Opening term, set in bold, then the sentence. */
  lead?: string;
};

const METHOD_TERMS = [
  'circle of competence',
  'owner earnings',
  'margin of safety',
  'capital allocation',
  'pricing power',
  'competitive advantage',
  'story stock',
  'greater fool',
  'multiple re-rate',
  'S-curve',
  'kill-shots',
  'kill-shot',
  'ten-bagger',
  'cigar butt',
  'cigar-butt',
  'second-level',
  'variant perception',
  'reflexivity',
  'inversion',
  'CANSLIM',
  'Kelly criterion',
  'Kelly',
  'moat',
  'ROIC',
  'ROE',
  'compounding',
  'liquidity',
  'penetration',
  'category-defining',
  'early-stage',
  '12-month target',
  'permanent capital loss',
].sort((a, b) => b.length - a.length);

export type InkPart = { text: string; strong: boolean };

/** Bold the method's characteristic words. Their own sentences stay intact for italics. */
export function emphasize(text: string): InkPart[] {
  const pattern = new RegExp(
    `(${METHOD_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
    'gi'
  );
  const parts: InkPart[] = [];
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    const word = match[0];
    const before = start > 0 ? text[start - 1] : '';
    const after = text[start + word.length] ?? '';
    const boundary = (c: string) => !c || /[\s,.;:()—–\-/]/.test(c);
    if (!boundary(before) || !boundary(after)) continue;
    if (start > last) parts.push({ text: text.slice(last, start), strong: false });
    parts.push({ text: word, strong: true });
    last = start + word.length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), strong: false });
  return parts.length ? parts : [{ text, strong: false }];
}

export type CanonSection = {
  id: 'thinking' | 'principles' | 'strategy' | 'stories' | 'quotes' | 'documents';
  label: string;
  blocks: CanonBlock[];
};

export type MasterCanon = {
  blurb: string;
  sections: CanonSection[];
};

function uniq(items: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of items) {
    const text = raw.replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(text);
  }
  return out;
}

export function canonFor(master: Master): MasterCanon {
  const pack = getSourcePack(master.slug);
  const persona = getPersona(master.slug);
  const dossier = getMasterDossier(master);
  const school = GROUP_META[master.group].label;

  const thinking: CanonBlock[] = [
    { text: pack?.summary || master.methodology },
    { kicker: 'Signature', text: master.signature },
  ];
  const voice = persona?.voice ?? '';
  if (voice && !voice.includes('Speaks through this published method')) {
    thinking.push({ kicker: 'Voice', text: voice });
  }

  const principleBlocks: CanonBlock[] = pack
    ? [
        ...pack.screeningChecklist.map((item) => ({ lead: item.label, text: item.howToJudge })),
        ...pack.positionRisk.map((r) => ({ kicker: 'Risk', text: r })),
      ]
    : (persona?.hardRules ?? [])
        .filter((rule) => rule !== master.methodology)
        .map((text) => ({ text }));

  const kills = (persona?.killsThesisIf ?? []).filter((k) => !/^the method \(/.test(k));
  const principles: CanonBlock[] = [
    ...principleBlocks,
    ...kills.map((k) => ({
      text: `The method fails if ${k.replace(/\.$/, '').replace(/^./, (c) => c.toLowerCase())}.`,
    })),
  ];

  const looks = (persona?.looksAt ?? []).filter((x) => x !== master.role && x !== master.signature);
  const strategy: CanonBlock[] = [
    {
      text: `${dossier.school}. The clock is ${dossier.horizon.replace(/\.$/, '')}. ${dossier.turnover.replace(/\.$/, '')}. ${dossier.concentration.replace(/\.$/, '')}.`,
    },
    { text: dossier.riskPosture },
    ...(pack?.exitRules.map((r) => ({ kicker: 'Exit', text: r })) ?? []),
    ...(looks.length ? [{ kicker: 'Watches', text: looks.join('; ') }] : []),
    ...dossier.avoids.slice(0, 3).map((a) => ({ kicker: 'Avoids', text: a })),
  ];

  const stories: CanonBlock[] = (pack?.cases ?? []).map((c) => ({
    kicker: [String(c.year), c.title, c.source].filter(Boolean).join(' · '),
    text: c.lesson,
  }));

  const quotes: CanonBlock[] = uniq([master.quote]).map((text) => ({
    kicker: master.nameEn,
    text,
    said: true,
  }));
  for (const excerpt of pack?.excerpts ?? []) {
    if (quotes.length >= 5) break;
    const text = excerpt.quote.trim();
    if (quotes.some((q) => q.text === text)) continue;
    quotes.push({
      kicker: [excerpt.work, excerpt.locator].filter(Boolean).join(' · '),
      text,
      said: true,
    });
  }

  const documents = uniq([...(pack?.citedWorks ?? []), ...(pack ? [] : persona?.sources ?? [])])
    .filter((text) => !text.startsWith('Public methodology card'))
    .map((text) => ({ text }));

  const sections = (
    [
      { id: 'thinking', label: 'Thinking', blocks: thinking },
      { id: 'principles', label: 'Principles', blocks: principles },
      { id: 'strategy', label: 'Strategy', blocks: strategy },
      { id: 'stories', label: 'Stories', blocks: stories },
      { id: 'quotes', label: 'Quotes', blocks: quotes },
      { id: 'documents', label: 'Documents', blocks: documents },
    ] as const
  ).filter((s) => s.blocks.length > 0);

  return {
    blurb: master.quote || pack?.summary || `${school} · ${master.role}`,
    sections,
  };
}
