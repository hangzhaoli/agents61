import { cookies } from 'next/headers';
import {
  agentTaskById,
  formatFactsBlock,
  parseAgentTaskId,
  tickerForTask,
} from '@/lib/agent-tasks';
import { getFundamentals } from '@/lib/data/fundamentals';
import { burnTrialIfNeeded, consumeReportQuota, resolveDeskAccess } from '@/lib/billing/desk-access';
import { deepseekChat, hasLiveLlm } from '@/lib/llm/deepseek';

export const dynamic = 'force-dynamic';
export const maxDuration = 90;

export async function POST(request: Request) {
  let body: { task?: string; message?: string } = {};
  try {
    body = (await request.json()) as { task?: string; message?: string };
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const taskId = parseAgentTaskId(body.task);
  const task = taskId ? agentTaskById(taskId) : null;
  if (!task) {
    return Response.json({ error: 'Pick a finance agent task.' }, { status: 400 });
  }

  const message = (body.message ?? '').trim().slice(0, 4000) || task.defaultPrompt;
  if (message.length < 4) {
    return Response.json({ error: 'Add a short brief for the agent.' }, { status: 400 });
  }

  const jar = await cookies();
  const ent = await resolveDeskAccess(jar);
  if (!ent.canGenerate) {
    return Response.json(ent.forbid ?? { error: 'Desk locked.', code: 'forbidden' }, { status: 403 });
  }
  burnTrialIfNeeded(jar, ent);
  if (ent.skipPaywall) consumeReportQuota(jar, ent);

  const ticker = tickerForTask(task, message);
  let factsBlock = '';
  if (task.needsFundamentals && ticker) {
    try {
      const facts = await getFundamentals(ticker);
      factsBlock = formatFactsBlock(facts);
    } catch {
      factsBlock = `FACTS: could not load desk fundamentals for ${ticker}. Do not invent GAAP numbers.`;
    }
  }

  const userContent = [
    `TASK: ${task.label}`,
    ticker ? `PRIMARY_TICKER: ${ticker}` : null,
    factsBlock || null,
    `USER_BRIEF:\n${message}`,
    'Deliver the full agent work product now. Research simulation only.',
  ]
    .filter(Boolean)
    .join('\n\n');

  if (!hasLiveLlm()) {
    return Response.json({
      task: task.id,
      label: task.label,
      labelEn: task.labelEn,
      ticker,
      model: 'Agents61 AI · template',
      content: templateFallback(task.labelEn, ticker, message),
      disclaimer:
        'Live Agents61 AI is not configured. Methodology template only. Not investment advice.',
    });
  }

  try {
    const live = await deepseekChat({
      lane: 'debate',
      thinking: false,
      timeoutMs: 75000,
      maxTokens: 2800,
      temperature: 0.3,
      messages: [
        { role: 'system', content: task.system },
        { role: 'user', content: userContent },
      ],
    });
    return Response.json({
      task: task.id,
      label: task.label,
      labelEn: task.labelEn,
      ticker,
      model: 'Agents61 AI',
      content: live.content,
      disclaimer:
        'Agents61 finance agent · Agents61 AI. Research simulation. Not investment advice. No order routing.',
    });
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'agent failed';
    return Response.json(
      {
        error: `Agent task timed out or failed (${reason}). Try again with a shorter brief.`,
        task: task.id,
      },
      { status: 502 }
    );
  }
}

function templateFallback(labelEn: string, ticker: string | null, message: string): string {
  return [
    `## ${labelEn}`,
    ticker ? `Subject: **${ticker}**` : null,
    '',
    '_Live Agents61 AI is off on this server — methodology outline only._',
    '',
    '1. Restate the job and constraints from the brief.',
    '2. Separate filing/quote-backed facts from assumptions.',
    '3. Deliver the table / skeleton / checklist the task implies.',
    '4. List falsifiers and open questions — never a buy tip.',
    '',
    `Brief: ${message.slice(0, 400)}`,
  ]
    .filter((line) => line != null)
    .join('\n');
}
