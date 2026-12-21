import JSZip from 'jszip';
import * as XLSX from 'xlsx';
import { extractText, getDocumentProxy } from 'unpdf';
import {
  assertAttachable,
  clipAttachText,
  kindOf,
  type AttachKind,
  type ParsedAttachment,
} from '@/lib/desk-attachment';

async function parseExcel(buf: ArrayBuffer): Promise<string> {
  const wb = XLSX.read(buf, { type: 'array', cellDates: true });
  const parts: string[] = [];
  let clipped = wb.SheetNames.length > 6;
  for (const name of wb.SheetNames.slice(0, 6)) {
    const sheet = wb.Sheets[name];
    if (!sheet) continue;
    const csv = XLSX.utils.sheet_to_csv(sheet, { blankrows: false });
    const trimmed = csv.trim();
    if (!trimmed) continue;
    if (trimmed.length > 4000) clipped = true;
    parts.push(`## Sheet: ${name}\n${trimmed.slice(0, 4000)}`);
  }
  if (clipped && parts.length) parts.push('[…truncated spreadsheet]');
  return parts.join('\n\n');
}

async function parsePdf(buf: ArrayBuffer): Promise<string> {
  const pdf = await getDocumentProxy(new Uint8Array(buf));
  const result = await extractText(pdf, { mergePages: true });
  const raw = result.text as string | string[] | undefined;
  if (Array.isArray(raw)) return raw.join('\n');
  return typeof raw === 'string' ? raw : '';
}

async function parsePptx(buf: ArrayBuffer): Promise<string> {
  const zip = await JSZip.loadAsync(buf);
  const slideNames = Object.keys(zip.files)
    .filter((n) => /^ppt\/slides\/slide\d+\.xml$/i.test(n))
    .sort((a, b) => {
      const na = Number(a.match(/slide(\d+)/i)?.[1] ?? 0);
      const nb = Number(b.match(/slide(\d+)/i)?.[1] ?? 0);
      return na - nb;
    });
  const parts: string[] = [];
  for (const name of slideNames.slice(0, 40)) {
    const xml = await zip.files[name].async('string');
    const bits = [...xml.matchAll(/<a:t[^>]*>([^<]*)<\/a:t>/g)].map((m) => m[1].trim()).filter(Boolean);
    if (!bits.length) continue;
    const n = name.match(/slide(\d+)/i)?.[1] ?? '?';
    parts.push(`## Slide ${n}\n${bits.join(' ')}`);
  }
  if (slideNames.length > 40 && parts.length) parts.push('[…truncated slide deck]');
  return parts.join('\n\n');
}

export async function parseDeskFile(file: File): Promise<ParsedAttachment> {
  const bad = assertAttachable(file);
  if (bad) throw new Error(bad);
  const kind = kindOf(file.name) as AttachKind;
  const buf = await file.arrayBuffer();

  let raw = '';
  if (kind === 'excel' || kind === 'csv') {
    raw = await parseExcel(buf);
  } else if (kind === 'pdf') {
    raw = await parsePdf(buf);
  } else if (kind === 'pptx') {
    raw = await parsePptx(buf);
  }

  if (!raw.trim()) {
    throw new Error('No readable text in this file.');
  }

  const { text, truncated } = clipAttachText(raw);
  return {
    name: file.name.slice(0, 120),
    kind,
    chars: text.length,
    text,
    truncated: truncated || raw.includes('[…truncated'),
  };
}
