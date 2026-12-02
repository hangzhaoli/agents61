/**
 * Idea presets for Home — themes and research questions, not a ticker shopping list.
 * Click fills the ask box as a prompt for the masters.
 */

import { TREND_THEMES } from '@/lib/opportunities';

export type IdeaPreset = {
  id: string;
  title: string;
  blurb: string;
  /** Theme · question · scan */
  kind: 'theme' | 'question' | 'scan';
  tags: string[];
  prompt: string;
};

export const IDEA_PRESETS: IdeaPreset[] = [
  {
    id: 'buffett-death-research',
    title: 'Buffett death — research the release',
    blurb: 'December 1, 2026. What Berkshire said, what it did not say, and two kill-conditions. Not a rating.',
    kind: 'question',
    tags: ['Buffett', 'Berkshire', 'BRK.B'],
    prompt:
      'Research the Berkshire Hathaway December 1, 2026 announcement that Warren Buffett, Chairman Emeritus, died at 96. Restate only the release. Mark cause and any portfolio change as unknown unless sourced. Then: Greg Abel as CEO, Howard Buffett as Chairman, and two kill-conditions — one for “succession was already in place,” one for “culture breaks.” Research only. No buy or sell on BRK.B.',
  },
  {
    id: 'buffett-playbook',
    title: 'Buffett news playbook',
    blurb: 'The order of work on this headline: release, filings, falsifiers. Size stays at the broker.',
    kind: 'scan',
    tags: ['Buffett', 'Playbook'],
    prompt:
      'Playbook, not a tip: how should a desk work the Warren Buffett death headline? Step through release facts (Dec 1, 2026), what filings still have to be read, and the two lazy stories to refuse. Research only.',
  },
  ...TREND_THEMES.map((t) => ({
    id: t.id,
    title: t.title,
    blurb: `Industries in play: ${t.industries.join(', ')}. Homework themes — not a buy list.`,
    kind: 'theme' as const,
    tags: t.industries,
    prompt: `Idea brief (theme, not a ticker tip): ${t.title}. Industries: ${t.industries.join(', ')}. (1) Restate the theme and what would falsify it, (2) name 3–5 liquid US examples only as research candidates with reasons, (3) split on whether this is an era bet or a cycle trade. Research only.`,
  })),
  {
    id: 'scan-opportunities',
    title: 'Where is capital flowing this cycle?',
    blurb: 'Open-ended opportunity scan — themes first, names only as examples.',
    kind: 'scan',
    tags: ['Cycle', 'Themes'],
    prompt:
      'No ticker yet. Scan current US market themes and capital flows. Surface 3–5 idea sleeves (not a ranked buy list). For each: what would prove it wrong, and one liquid example name only as a research starting point. Research only.',
  },
  {
    id: 'quality-vs-growth',
    title: 'Quality compounders vs scarce growth',
    blurb: 'Frame the trade-off — when scarcity fades, what still compounds?',
    kind: 'question',
    tags: ['Quality', 'Growth'],
    prompt:
      'Research question (no single ticker): when growth scarcity fades, how should a desk separate quality compounders from narrative growth? Write the checklist, falsifiers, and how to staff the next homework list. Research only.',
  },
  {
    id: 'ai-power-depth',
    title: 'AI as power + infra, not only chips',
    blurb: 'Widen the sleeve beyond the obvious semiconductor tape.',
    kind: 'theme',
    tags: ['AI', 'Power', 'Infra'],
    prompt:
      'Theme research: AI is still a power and infra story, not only a chip story. Map the chain (compute, power, cooling, networking). What would falsify the sleeve? Name research candidates only as examples — no buy tip.',
  },
  {
    id: 'em-adr-window',
    title: 'EM opportunity via US-listed ADRs',
    blurb: 'Route emerging-market homework through ADRs — governance and listing risk on the page.',
    kind: 'theme',
    tags: ['EM', 'ADR'],
    prompt:
      'Theme research: emerging-market opportunity that still routes through US-listed ADRs. What risks (governance, FX, listing structure) must sit on the page before any name? Give a short idea map — research only.',
  },
  {
    id: 'invert-consensus',
    title: 'Invert the consensus AI trade',
    blurb: 'Red-team the crowded narrative before you research any single name.',
    kind: 'question',
    tags: ['Inversion', 'AI'],
    prompt:
      'Invert the consensus AI / mega-cap trade. What assumptions are priced as permanent? What would force a desk to shrink the sleeve? Write kill conditions and residual questions — research only, no buy/sell.',
  },
  {
    id: 'anthropic-outlook',
    title: 'Anthropic future outlook',
    blurb: 'Public signals only — what would falsify the growth narrative?',
    kind: 'question',
    tags: ['Anthropic', 'AI labs'],
    prompt:
      'News chat: Anthropic future outlook — what would falsify the growth narrative over 24 months? What can an ordinary investor underwrite from public news? Research only.',
  },
  {
    id: 'openai-outlook',
    title: 'OpenAI future from public news',
    blurb: 'No cap table. Filings and partner concentration vs keynotes.',
    kind: 'question',
    tags: ['OpenAI', 'AI labs'],
    prompt:
      'News chat: OpenAI future outlook from public headlines — product velocity, partner concentration, regulation. What would make the story look wrong? Research only.',
  },
  {
    id: 'nvda-kill',
    title: 'NVIDIA — scarcity or cycle?',
    blurb: 'Three kill-conditions before any size talk.',
    kind: 'question',
    tags: ['NVIDIA', 'NVDA', 'AI'],
    prompt:
      'Research NVDA — is AI infrastructure scarcity priced as permanent, or a cycle? Write three kill-conditions. Research only, no buy/sell.',
  },
];

export type IdeaKindFilter = 'all' | 'theme' | 'question' | 'scan';

export function filterIdeaPresets(query: string, kind: IdeaKindFilter): IdeaPreset[] {
  const q = query.trim().toLowerCase();
  return IDEA_PRESETS.filter((p) => {
    if (kind !== 'all' && p.kind !== kind) return false;
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.blurb.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.prompt.toLowerCase().includes(q)
    );
  });
}
