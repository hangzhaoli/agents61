import { NextResponse } from 'next/server';
import { deepseekChat, hasLiveLlm } from '@/lib/llm/deepseek';
import { scaffoldStrategy, type StrategyDraft } from '@/lib/desk-build';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

type Body = { idea?: string };

export async function POST(request: Request) {
  let body: Body = {};
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const idea = (body.idea ?? '').trim().slice(0, 4000);
  if (!idea) {
    return NextResponse.json({ error: 'idea required' }, { status: 400 });
  }

  const fallback = scaffoldStrategy(idea);

  if (!hasLiveLlm()) {
    return NextResponse.json({ draft: fallback, engine: 'template' });
  }

  try {
    const live = await deepseekChat({
      lane: 'card',
      thinking: false,
      timeoutMs: 45000,
      maxTokens: 1200,
      temperature: 0.35,
      messages: [
        {
          role: 'system',
          content: `You turn a plain-language investing idea into a structured strategy draft for Agents61.
Return ONLY valid JSON with keys:
name (string), universe (string), entryRules (string[] 2-5), exitRules (string[] 2-5),
positionSizing (string), forbidden (string[]), falsifier (string).
Never say buy/sell as advice. Research simulation rules only. No markdown.`,
        },
        { role: 'user', content: idea },
      ],
    });

    const parsed = extractJson(live.content);
    if (!parsed) {
      return NextResponse.json({ draft: fallback, engine: 'template-fallback' });
    }

    const draft: StrategyDraft = {
      idea,
      name: String(parsed.name ?? fallback.name).slice(0, 80),
      universe: String(parsed.universe ?? fallback.universe).slice(0, 200),
      entryRules: asStringArray(parsed.entryRules, fallback.entryRules),
      exitRules: asStringArray(parsed.exitRules, fallback.exitRules),
      positionSizing: String(parsed.positionSizing ?? fallback.positionSizing).slice(0, 240),
      forbidden: asStringArray(parsed.forbidden, fallback.forbidden),
      falsifier: String(parsed.falsifier ?? fallback.falsifier).slice(0, 240),
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({ draft, engine: 'Agents61 AI' });
  } catch {
    return NextResponse.json({ draft: fallback, engine: 'template-fallback' });
  }
}

function extractJson(text: string): Record<string, unknown> | null {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function asStringArray(raw: unknown, fallback: string[]): string[] {
  if (!Array.isArray(raw)) return fallback;
  const out = raw.map((x) => String(x).trim()).filter(Boolean).slice(0, 8);
  return out.length ? out : fallback;
}
