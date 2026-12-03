import { INDUSTRY_MORE } from '@/components/workspace/home-finance-report-more';
import { REPORT_PAGES } from '@/components/workspace/home-finance-reports';
import { deepseekChat, hasDeepseekKey } from '@/lib/llm/deepseek';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const cache = new Map<string, string>();

const SYSTEM = `You are Agents61's industry editor. You write one closer read that sits inside a demo research note.
The reader already has the short note. Your job is the internalized industry page: more mechanism, more of who pays, and what would show up in a filing.
Rules:
- Three paragraphs. Plain English. No headers, no bullets, no ticker cheer.
- Name the operating fact, the industry structure, and the sentence that would make this page wrong.
- Do not invent GAAP figures, prices, or ratings. Never say buy, sell, overweight, or target price.
- Do not mention models, prompts, or that you are an AI.
- Do not repeat the seed paragraph. Go one level deeper.`;

export async function POST(request: Request) {
  let body: { id?: string; title?: string; prompt?: string } = {};
  try {
    body = (await request.json()) as { id?: string; title?: string; prompt?: string };
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const id = (body.id ?? '').trim();
  const known = Boolean(REPORT_PAGES[id] || INDUSTRY_MORE[id]);
  if (!known) {
    return Response.json({ error: 'Unknown demo.' }, { status: 400 });
  }

  const seed = INDUSTRY_MORE[id] ?? '';
  const title = (body.title ?? id).trim().slice(0, 180);
  const prompt = (body.prompt ?? '').trim().slice(0, 600);
  const cached = cache.get(id);
  if (cached) {
    return Response.json({ content: cached, live: true, model: 'Agents61 AI' });
  }

  if (!hasDeepseekKey()) {
    return Response.json({
      content: seed,
      live: false,
      model: 'Agents61 AI · template',
    });
  }

  try {
    const live = await deepseekChat({
      lane: 'debate',
      thinking: false,
      timeoutMs: 45000,
      maxTokens: 900,
      temperature: 0.4,
      messages: [
        { role: 'system', content: SYSTEM },
        {
          role: 'user',
          content: [
            `NOTE: ${title}`,
            prompt ? `ASK: ${prompt}` : null,
            seed ? `THIN VERSION, DO NOT COPY:\n${seed}` : null,
            'Write the closer industry read now.',
          ]
            .filter(Boolean)
            .join('\n\n'),
        },
      ],
    });
    const content = live.content.trim();
    if (content) cache.set(id, content);
    return Response.json({ content, live: true, model: 'Agents61 AI' });
  } catch {
    return Response.json({
      content: seed,
      live: false,
      model: 'Agents61 AI · template',
    });
  }
}
