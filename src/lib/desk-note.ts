import type { Assembly, DeskNote, IndependentBrief } from '@/lib/research';

function chunks(text: string): string[] {
  const blocks = text
    .split(/\n{2,}/)
    .map((part) => part.replace(/\s+/g, ' ').trim())
    .filter((part) => part.length >= 40);
  if (blocks.length) return blocks;
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length < 40) return [];
  const out: string[] = [];
  let rest = flat;
  while (rest.length > 520) {
    const cut = rest.lastIndexOf('. ', 520);
    const at = cut > 80 ? cut + 1 : 520;
    out.push(rest.slice(0, at).trim());
    rest = rest.slice(at).trim();
  }
  if (rest.length >= 40) out.push(rest);
  return out;
}

function titleFrom(question: string): string {
  const flat = question.replace(/\s+/g, ' ').trim();
  if (!flat) return 'Research note';
  return flat.length > 96 ? `${flat.slice(0, 95).trim()}…` : flat;
}

/** Prefer the clerk's free-form note. Otherwise stack the seat prose — never the agree/split grid. */
export function noteFromRun(assembly: Assembly, briefs: IndependentBrief[]): DeskNote | null {
  if (assembly.note && assembly.note.sections.length >= 3) return assembly.note;

  const sections = briefs
    .map((brief) => {
      const paragraphs = [
        ...chunks(brief.finding),
        ...chunks(brief.why),
        ...chunks([brief.risks, brief.wouldChangeMind].filter(Boolean).join('\n\n')),
      ].slice(0, 4);
      const heading = (brief.looksAt || brief.thesis || brief.nameEn).replace(/\s+/g, ' ').trim().slice(0, 120);
      if (!heading || paragraphs.length === 0) return null;
      return { heading, paragraphs };
    })
    .filter((section): section is DeskNote['sections'][number] => Boolean(section))
    .slice(0, 6);

  const lead = chunks(assembly.executiveSummary ?? '');
  if (lead.length) {
    sections.unshift({
      heading: titleFrom(assembly.question),
      paragraphs: lead.slice(0, 4),
    });
  }
  if (!sections.length) return null;
  return {
    title: titleFrom(assembly.question),
    kicker: 'Written for this ask. Research only. Not a rating.',
    sections: sections.slice(0, 7),
  };
}

/** Turn a specialist write-up into the same paper, splitting on markdown headings when they exist. */
export function noteFromProse(title: string, content: string): DeskNote | null {
  const text = content.trim();
  if (text.length < 40) return null;
  const parts = text.split(/\n(?=#{1,3}\s+)/);
  const sections = parts
    .map((part) => {
      const lines = part.trim().split('\n');
      const first = lines[0] ?? '';
      const headed = /^#{1,3}\s+/.test(first);
      const heading = (headed ? first.replace(/^#{1,3}\s+/, '').trim() : titleFrom(title)).slice(0, 140);
      const body = (headed ? lines.slice(1) : lines).join('\n');
      const paragraphs = chunks(body);
      if (!heading || paragraphs.length === 0) return null;
      return { heading, paragraphs: paragraphs.slice(0, 4) };
    })
    .filter((section): section is DeskNote['sections'][number] => Boolean(section));
  if (!sections.length) {
    const paragraphs = chunks(text);
    if (!paragraphs.length) return null;
    sections.push({ heading: titleFrom(title), paragraphs: paragraphs.slice(0, 4) });
  }
  return {
    title: titleFrom(title),
    kicker: 'Written for this ask. Research only. Not a rating.',
    sections: sections.slice(0, 7),
  };
}
