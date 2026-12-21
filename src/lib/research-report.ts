/**
 * WorkBuddy-style research report model for the run page artifact pane.
 * Research simulation only — never a buy ticket.
 */

import type { DeskNote } from '@/lib/research';
import type { Assembly, IndependentBrief, MetricRow } from '@/lib/research';

export type ReportTag = { label: string; tone: 'blue' | 'red' | 'green' };

export type ReportKpi = { label: string; value: string; note?: string };

export type ReportSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ResearchReport = {
  fileName: string;
  title: string;
  subtitle: string;
  verdict: string;
  tags: ReportTag[];
  lead: string[];
  kpis: ReportKpi[];
  sections: ReportSection[];
  agreements: string[];
  splits: string[];
  openQuestions: string[];
  disclaimer: string;
};

export type ChatReply = {
  opener: string;
  verdict: string;
  bullets: string[];
  closer: string;
};

export type ChoiceCard = {
  id: string;
  title: string;
  prompt: string;
};

function clip(text: string, max: number): string {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= max) return flat;
  return `${flat.slice(0, max - 1).trim()}…`;
}

function slugFile(title: string, ticker: string | null): string {
  const base = (ticker || title)
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  const day = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `${base || 'research'}-desk-${day}.htm`;
}

function firstSentence(text: string): string {
  const flat = text.replace(/\s+/g, ' ').trim();
  const m = flat.match(/^(.+?[.!?])(?:\s|$)/);
  return (m?.[1] || flat).slice(0, 220);
}

function underwriteTag(frame: Assembly['underwriteFrame']): ReportTag | null {
  if (!frame) return null;
  if (frame === 'worth_further_homework') return { label: 'Worth more homework', tone: 'blue' };
  if (frame === 'pass_for_now') return { label: 'Pass for now', tone: 'red' };
  if (frame === 'split_needs_user_judgment') return { label: 'Split — your call', tone: 'green' };
  if (frame === 'insufficient_facts') return { label: 'Facts thin', tone: 'red' };
  return { label: String(frame).replace(/_/g, ' '), tone: 'blue' };
}

function kpisFromValuation(rows: MetricRow[] | undefined): ReportKpi[] {
  return (rows ?? [])
    .filter((row) => row.value && row.value !== '—')
    .slice(0, 8)
    .map((row) => ({
      label: row.label,
      value: row.value,
      note: row.hint,
    }));
}

function sectionsFromNote(note: DeskNote | null): ReportSection[] {
  if (!note) return [];
  return note.sections.map((section) => ({
    heading: section.heading,
    paragraphs: section.paragraphs,
  }));
}

function sectionsFromBriefs(briefs: IndependentBrief[]): ReportSection[] {
  return briefs.slice(0, 6).map((brief) => ({
    heading: `${brief.nameEn} · ${brief.looksAt || brief.thesis || brief.group}`,
    paragraphs: [brief.finding, brief.why, brief.risks, brief.wouldChangeMind]
      .map((part) => part?.replace(/\s+/g, ' ').trim())
      .filter((part): part is string => Boolean(part && part.length > 24)),
  }));
}

export function buildResearchReport(input: {
  question: string;
  note: DeskNote | null;
  assembly: Assembly | null;
  briefs: IndependentBrief[];
  specialistLabel?: string | null;
  ticker?: string | null;
}): ResearchReport {
  const ticker = input.assembly?.ticker || input.ticker || null;
  const title =
    input.note?.title ||
    input.specialistLabel ||
    (ticker ? `${ticker} research note` : clip(input.question, 72));
  const summary =
    input.assembly?.executiveSummary?.trim() ||
    input.note?.sections[0]?.paragraphs[0] ||
    input.briefs[0]?.finding ||
    'Masters finished a research pass on this ask.';
  const verdict = firstSentence(summary);
  const tags: ReportTag[] = [{ label: 'Research simulation', tone: 'blue' }];
  const frameTag = underwriteTag(input.assembly?.underwriteFrame);
  if (frameTag) tags.push(frameTag);
  if (ticker) tags.push({ label: ticker, tone: 'green' });

  const lead = [
    summary,
    ...(input.assembly?.dataHighlights ?? []).slice(0, 3),
  ]
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .slice(0, 4);

  const noteSections = sectionsFromNote(input.note);
  const briefSections = noteSections.length >= 2 ? [] : sectionsFromBriefs(input.briefs);
  const sections: ReportSection[] = [...noteSections, ...briefSections].slice(0, 8);

  if (input.assembly?.agreements?.length) {
    sections.push({
      heading: 'Where unlocked seats overlap',
      paragraphs: [],
      bullets: input.assembly.agreements.slice(0, 6),
    });
  }
  if (input.assembly?.splits?.length) {
    sections.push({
      heading: 'Where they split',
      paragraphs: [],
      bullets: input.assembly.splits.slice(0, 6),
    });
  }

  const day = new Date().toISOString().slice(0, 10);
  return {
    fileName: slugFile(title, ticker),
    title,
    subtitle: `As of ${day} · Agents61 desk · research simulation — not a rating`,
    verdict,
    tags,
    lead,
    kpis: kpisFromValuation(input.assembly?.valuation),
    sections,
    agreements: input.assembly?.agreements ?? [],
    splits: input.assembly?.splits ?? [],
    openQuestions: input.assembly?.openQuestions ?? [],
    disclaimer:
      'Research simulation only. Not investment advice. Not a buy or sell order. Capital stays at your broker.',
  };
}

export function buildChatReply(report: ResearchReport): ChatReply {
  const lead = report.lead.map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const opener = lead[0] || report.verdict;
  const verdict = lead[1] && lead[1] !== opener ? lead[1] : '';
  const bullets = [...lead.slice(verdict ? 2 : 1, 4), ...report.agreements.slice(0, 2)]
    .map((line) => clip(line, 180))
    .filter((line) => line && line !== opener && line !== verdict)
    .slice(0, 3);

  return {
    opener,
    verdict,
    bullets,
    closer: 'Pick a card below, or write the next question. Research only — not an order.',
  };
}

/** Next questions the user can run. Open questions from the seats come first. */
export function buildChoiceCards(question: string, report: ResearchReport | null): ChoiceCard[] {
  const asked = question.replace(/\s+/g, ' ').trim();
  const fromSeats = (report?.openQuestions ?? [])
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line.length > 12);
  const cards: ChoiceCard[] = fromSeats.slice(0, 3).map((line, index) => ({
    id: `open-${index}`,
    title: clip(line, 84),
    prompt: line.endsWith('?') ? line : `${line} Stay with this ask: ${asked}`,
  }));
  const extras: ChoiceCard[] = [
    {
      id: 'falsify',
      title: 'What would falsify this',
      prompt: `What would falsify the stance just given? Name the evidence, not a price. Question: ${asked}`,
    },
    {
      id: 'split',
      title: 'Where a second seat splits',
      prompt: `Answer the same question from a second seat and say where you disagree. ${asked}`,
    },
    {
      id: 'next-fact',
      title: 'The next fact to check',
      prompt: `Name the single next fact that would change the answer, and why it matters. ${asked}`,
    },
  ];
  for (const extra of extras) {
    if (cards.length >= 3) break;
    if (cards.some((card) => card.title === extra.title)) continue;
    cards.push(extra);
  }
  return cards.slice(0, 3);
}
