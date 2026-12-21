/**
 * Desk ask-box attachments — Excel / PDF / PPT materials for master analysis.
 */

export const ATTACH_MAX_BYTES = 8 * 1024 * 1024;
export const ATTACH_MAX_FILES = 3;
export const ATTACH_MAX_CHARS = 9000;

export const ATTACH_ACCEPT =
  '.xlsx,.xls,.csv,.pdf,.pptx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation';

const EXT_OK = new Set(['xlsx', 'xls', 'csv', 'pdf', 'pptx']);

export type AttachKind = 'excel' | 'pdf' | 'pptx' | 'csv';

export type ParsedAttachment = {
  name: string;
  kind: AttachKind;
  chars: number;
  text: string;
  truncated: boolean;
};

export function extOf(name: string): string {
  const i = name.lastIndexOf('.');
  return i >= 0 ? name.slice(i + 1).toLowerCase() : '';
}

export function kindOf(name: string): AttachKind | null {
  const ext = extOf(name);
  if (ext === 'xlsx' || ext === 'xls') return 'excel';
  if (ext === 'csv') return 'csv';
  if (ext === 'pdf') return 'pdf';
  if (ext === 'pptx') return 'pptx';
  return null;
}

export function assertAttachable(file: { name: string; size: number }): string | null {
  if (file.size <= 0) return 'Empty file.';
  if (file.size > ATTACH_MAX_BYTES) return 'File too large (max 8MB).';
  const ext = extOf(file.name);
  if (ext === 'ppt') return 'Legacy .ppt not supported — save as .pptx and retry.';
  if (!EXT_OK.has(ext)) return 'Use Excel (.xlsx/.xls/.csv), PDF, or PowerPoint (.pptx).';
  return null;
}

export function clipAttachText(raw: string, max = ATTACH_MAX_CHARS): { text: string; truncated: boolean } {
  const cleaned = raw.replace(/\u0000/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (cleaned.length <= max) return { text: cleaned, truncated: false };
  return { text: `${cleaned.slice(0, max)}\n\n[…truncated for desk length]`, truncated: true };
}

/** Build the block appended to the user ask so masters see the material. */
export function formatAttachmentBrief(
  question: string,
  files: { name: string; kind: AttachKind; text: string }[]
): string {
  const q = question.trim() || 'Analyze the attached materials. Research only — no buy/sell advice.';
  if (!files.length) return q;
  return `${q}\n\nUse the attached materials as primary FACTS when they conflict with vague memory. Cite the file name when you lean on a figure.\n\n${attachmentBlocks(files)}`;
}

export function attachmentBlocks(files: Pick<ParsedAttachment, 'name' | 'kind' | 'text'>[]): string {
  const blocks = files.map((f, i) => {
    const label = f.kind === 'excel' || f.kind === 'csv' ? 'spreadsheet' : f.kind === 'pdf' ? 'PDF' : 'deck';
    return `--- ATTACHMENT ${i + 1}: ${f.name} (${label}) ---\n${f.text}`;
  });
  return blocks.join('\n\n');
}
