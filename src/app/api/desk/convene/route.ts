import { cookies } from 'next/headers';
import { emptyFundamentals, getFundamentals } from '@/lib/data/fundamentals';
import { getCryptoSnapshot } from '@/lib/data/crypto';
import { getPrivateFacts } from '@/lib/data/private-facts';
import { getPrivateCompany } from '@/lib/private-universe';
import { buildDeskPlan } from '@/lib/desk-plan';
import { burnTrialIfNeeded, consumeReportQuota, resolveDeskAccess } from '@/lib/billing/desk-access';
import { getMasterBySlug, GROUP_ORDER, type Master, type PipelineGroup } from '@/lib/masters';
import {
  assembleBriefs,
  attachHandoff,
  groupRank,
  writeIndependentBrief,
  type IndependentBrief,
} from '@/lib/research';
import { parseDeskMode } from '@/lib/desk-mode';
import { deskModelBanner, deepseekChat, hasDeepseekKey } from '@/lib/llm/deepseek';
import { concurrencyForPlan } from '@/lib/llm/write-brief';
import { enrichAssemblyWithClerk } from '@/lib/llm/write-clerk';
import { getNewsDigest, hasTavilyKey } from '@/lib/llm/news-scan';
import { mapPool } from '@/lib/llm/pool';
import { runResearchPrep } from '@/lib/desk/research-pipeline';
import { isNewsChatMessage } from '@/lib/desk-news-chat';
import {
  formatFactsBlock,
  parseAgentTaskId,
  tickerForTask,
  type AgentTask,
} from '@/lib/agent-tasks';
import { detectSpecialistTask } from '@/lib/desk-harness';
import { isLifeTask, masterSlugFromText } from '@/lib/desk-skills';
import { getPersona } from '@/lib/personas';
import { agentStep } from '@/lib/agent/steps';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

function sse(event: string, data: unknown): Uint8Array {
  return new TextEncoder().encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

function pushStep(
  controller: ReadableStreamDefaultController<Uint8Array>,
  step: Parameters<typeof agentStep>[0]
) {
  controller.enqueue(sse('agent_step', agentStep(step)));
}

function handoffDigest(upstream: IndependentBrief[]): string {
  if (!upstream.length) return '';
  return upstream
    .slice(-8)
    .map((b) => `${b.nameEn} (${b.group}, ${b.stance}): ${b.finding || b.thesis}`)
    .join('\n');
}

function parseGroups(raw: unknown): PipelineGroup[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const allow = new Set(GROUP_ORDER);
  const out = raw.filter((g): g is PipelineGroup => typeof g === 'string' && allow.has(g as PipelineGroup));
  return out.length ? out : null;
}

export async function POST(request: Request) {
  let body: {
    message?: string;
    plan?: string;
    mode?: string;
    groups?: string[];
    seatCap?: number;
    replyStyle?: 'research' | 'news-chat';
    organic?: boolean;
    task?: string;
    master?: string;
    forceMasters?: boolean;
  } = {};
  try {
    body = (await request.json()) as {
      message?: string;
      plan?: string;
      mode?: string;
      groups?: string[];
      seatCap?: number;
      replyStyle?: 'research' | 'news-chat';
      organic?: boolean;
      task?: string;
      master?: string;
      forceMasters?: boolean;
    };
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const message = (body.message ?? '').trim();
  if (!message || message.length > 12000) {
    return Response.json({ error: 'Ask the desk in 1–12000 characters (incl. attachments).' }, { status: 400 });
  }

  const jar = await cookies();
  const ent = await resolveDeskAccess(jar);
  if (!ent.canGenerate) {
    return Response.json(ent.forbid ?? { error: 'Desk locked.', code: 'forbidden' }, { status: 403 });
  }

  const plan = ent.skipPaywall ? ent.runPlan : 'analyst';
  burnTrialIfNeeded(jar, ent);
  if (ent.skipPaywall) consumeReportQuota(jar, ent);

  const newsChat = body.replyStyle === 'news-chat' || isNewsChatMessage(message);
  const explicitTask = parseAgentTaskId(body.task);
  const detectedTask =
    !newsChat && !body.forceMasters && !body.groups?.length
      ? detectSpecialistTask(message, explicitTask)
      : null;

  if (detectedTask) {
    return streamSpecialistTask(detectedTask, message, plan, body.master);
  }

  const seatCap =
    typeof body.seatCap === 'number' && body.seatCap > 0 ? Math.min(61, Math.floor(body.seatCap)) : null;
  const organic = body.organic !== false;
  const desk = buildDeskPlan(message, plan, {
    groups: parseGroups(body.groups),
    seatCap: seatCap ?? (newsChat ? 3 : null),
    organic,
    newsChat,
  });
  const mode = parseDeskMode(body.mode);
  const seats = desk.seats
    .map((s) => getMasterBySlug(s.slug))
    .filter((m): m is NonNullable<typeof m> => Boolean(m))
    .sort((a, b) => groupRank(a.group) - groupRank(b.group) || a.nameEn.localeCompare(b.nameEn));
  const kind = desk.domain;
  const board = !desk.ticker;
  const privateSlug =
    kind === 'private' && desk.ticker ? getPrivateCompany(desk.ticker.toLowerCase())?.slug ?? desk.ticker.toLowerCase() : null;
  const privateSnap = privateSlug ? getPrivateFacts(privateSlug) : null;
  const subject = newsChat
    ? 'NEWS'
    : desk.ticker ??
      (kind === 'crypto' ? 'CRYPTO' : kind === 'emerging' ? 'EM' : kind === 'private' ? 'PRIVATE' : 'BOARD');
  const banner = deskModelBanner();
  const limit = concurrencyForPlan(plan);

  const stream = new ReadableStream({
    async start(controller) {
      const briefs: IndependentBrief[] = [];
      try {
        pushStep(controller, {
          id: 'plan',
          kind: 'think',
          label: newsChat
            ? 'Reading this as a news question — split the headline from what can be underwritten.'
            : desk.ticker
              ? `I'll research ${desk.ticker} with the unlocked masters. Tools first, then notes.`
              : 'No single ticker — staffing a board pass on the question itself.',
          status: 'done',
        });

        controller.enqueue(
          sse('start', {
            plan,
            ticker: desk.ticker,
            question: message,
            intent: desk.intent,
            intentLabel: desk.intentLabel,
            domain: kind,
            mode,
            seatCount: seats.length,
            deferredCount: desk.deferredCount,
            lockedCount: desk.lockedCount,
            agenda: desk,
            liveModel: banner.live,
            modelNote: banner.modelNote,
            replyStyle: newsChat ? 'news-chat' : 'research',
          })
        );

        let facts =
          newsChat || kind === 'private'
            ? emptyFundamentals(privateSlug ?? (newsChat ? 'NEWS' : 'PRIVATE'))
            : board || kind === 'crypto'
              ? emptyFundamentals(
                  desk.ticker ?? (kind === 'crypto' ? 'CRYPTO' : kind === 'emerging' ? 'EM' : 'BOARD')
                )
              : emptyFundamentals(desk.ticker as string);

        if (kind === 'private' && privateSnap && !privateSnap.error) {
          facts.entityName = privateSnap.name;
          facts.ratiosNote = privateSnap.disclaimer;
        }
        if (newsChat) {
          facts.entityName = 'Headline chat';
          facts.ratiosNote = 'News chat — no single-stock FACTS file.';
        }

        if (!newsChat && kind === 'ticker' && desk.ticker) {
          pushStep(controller, {
            id: 'tool-fundamentals',
            kind: 'tool',
            tool: 'lookup_fundamentals',
            label: `lookup_fundamentals · ${desk.ticker}`,
            status: 'running',
          });
          try {
            facts = await getFundamentals(desk.ticker);
            pushStep(controller, {
              id: 'tool-fundamentals',
              kind: 'tool',
              tool: 'lookup_fundamentals',
              label: `lookup_fundamentals · ${desk.ticker}`,
              status: 'done',
              detail: facts.entityName
                ? `${facts.entityName}${facts.error ? ` · gap: ${facts.error}` : ''}`
                : facts.error || 'Filing facts loaded',
            });
          } catch {
            pushStep(controller, {
              id: 'tool-fundamentals',
              kind: 'tool',
              tool: 'lookup_fundamentals',
              label: `lookup_fundamentals · ${desk.ticker}`,
              status: 'error',
              detail: 'Could not load desk fundamentals — seats must not invent GAAP numbers.',
            });
          }
        }

        const cryptoSnap =
          !newsChat && kind === 'crypto' && desk.ticker ? await getCryptoSnapshot(desk.ticker) : null;
        if (cryptoSnap && desk.ticker) {
          pushStep(controller, {
            id: 'tool-crypto',
            kind: 'tool',
            tool: 'crypto_snapshot',
            label: `crypto_snapshot · ${desk.ticker}`,
            status: 'done',
            detail: 'On-chain / market snapshot attached for crypto seats.',
          });
        }

        let news = null as Awaited<ReturnType<typeof getNewsDigest>>;
        if (!newsChat && hasTavilyKey() && desk.ticker) {
          pushStep(controller, {
            id: 'tool-news',
            kind: 'tool',
            tool: 'search_news',
            label: `search_news · ${desk.ticker}`,
            status: 'running',
          });
          news = await getNewsDigest(desk.ticker, facts.entityName ?? privateSnap?.name ?? null);
          pushStep(controller, {
            id: 'tool-news',
            kind: 'tool',
            tool: 'search_news',
            label: `search_news · ${desk.ticker}`,
            status: news ? 'done' : 'error',
            detail: news
              ? `${news.bullets.length} headline bullets (unverified news layer)`
              : 'No fresh news layer this run',
          });
        }

        const researchPrep =
          !newsChat && kind === 'ticker' && desk.ticker
            ? runResearchPrep({ fundamentals: facts, news })
            : null;
        if (researchPrep) {
          pushStep(controller, {
            id: 'tool-prep',
            kind: 'tool',
            tool: 'research_prep',
            label: 'research_prep · fundamentals / sentiment / valuation',
            status: 'done',
            detail: researchPrep.fundamentals.summary,
          });
        }

        pushStep(controller, {
          id: 'staff',
          kind: 'think',
          label:
            seats.length > 0
              ? `Staffing ${seats.length} unlocked master${seats.length === 1 ? '' : 's'} — each writes alone.`
              : 'No unlocked seats for this plan — upgrade to staff more masters.',
          status: 'done',
        });

        const writeSeat = async (master: Master, upstream: IndependentBrief[]) => {
          let brief = await writeIndependentBrief({
            master,
            subject,
            facts,
            question: message,
            kind,
            crypto: cryptoSnap,
            privateFacts: privateSnap,
            plan,
            handoffNotes: mode === 'handoff' && !newsChat ? handoffDigest(upstream) : undefined,
            news,
            researchPrepBlock: researchPrep?.contextBlock,
            replyStyle: newsChat ? 'news-chat' : 'research',
          });
          if (mode === 'handoff' && !newsChat) {
            brief = attachHandoff(brief, upstream);
          }
          briefs.push(brief);
          controller.enqueue(sse('brief', brief));
        };

        if (mode === 'handoff' && !newsChat) {
          const ranks = [...new Set(seats.map((s) => groupRank(s.group)))].sort((a, b) => a - b);
          for (const rank of ranks) {
            const batch = seats.filter((s) => groupRank(s.group) === rank);
            const upstream = briefs.filter((b) => groupRank(b.group) < rank);
            await mapPool(batch, limit, (master) => writeSeat(master, upstream));
          }
        } else {
          await mapPool(seats, limit, (master) => writeSeat(master, []));
        }

        pushStep(controller, {
          id: 'clerk',
          kind: 'write',
          tool: 'clerk_stack',
          label: newsChat ? 'Stacking the news takeaway' : 'Clerk stacking agreements and splits',
          status: 'running',
        });

        let assembly = assembleBriefs(briefs, plan, subject, message, desk.intent, {
          facts,
          crypto: cryptoSnap,
          privateFacts: privateSnap,
          domain: kind,
          mode,
        });
        if (banner.live && !newsChat) {
          assembly = await enrichAssemblyWithClerk(assembly, briefs, facts, news);
        } else if (newsChat) {
          assembly = {
            ...assembly,
            executiveSummary: briefs
              .map((b) => `${b.nameEn}: ${b.thesis || b.finding.slice(0, 160)}`)
              .join(' · '),
            clerkNote: 'News chat takeaway — plain opinions, not a filing memo.',
            underwriteFrame: 'worth_further_homework',
          };
        }
        controller.enqueue(sse('clerk', assembly));
        pushStep(controller, {
          id: 'clerk',
          kind: 'write',
          tool: 'clerk_stack',
          label: newsChat ? 'News takeaway ready' : 'Research note ready',
          status: 'done',
        });
        controller.enqueue(sse('done', { seatCount: briefs.length, liveModel: banner.live }));
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Convening failed';
        controller.enqueue(sse('error', { error: msg }));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
    },
  });
}

function masterVoice(taskId: string, hint: string | undefined, message: string): string {
  if (!isLifeTask(taskId)) return '';
  const slug =
    masterSlugFromText(message) ||
    (hint ? masterSlugFromText(`Master: ${hint}`) || getMasterBySlug(hint)?.slug : null) ||
    'warren-buffett';
  const master = getMasterBySlug(slug);
  if (!master) return '';
  const persona = getPersona(master.slug);
  const voice = persona?.voice ?? master.methodology;
  return `

NAMED MASTER
Answer only as the public research persona of ${master.nameEn} (${master.nameCn}).
Role: ${master.role}.
Method: ${master.methodology}.
A sentence they are known for: ${master.quote}
Voice: ${voice}
This is that person speaking, not a stock committee and not an interview. Do not turn it into a buy memo, a questionnaire, or a fixed outline.
If the user named a different person, the Master line wins.
Sign the note with this name.`;
}

function streamSpecialistTask(
  task: AgentTask,
  rawMessage: string,
  plan: string,
  masterHint?: string
): Response {
  const banner = deskModelBanner();
  const message = rawMessage.slice(0, 4000) || task.defaultPrompt;
  const ticker = tickerForTask(task, message);

  const stream = new ReadableStream({
    async start(controller) {
      try {
        pushStep(controller, {
          id: 'plan',
          kind: 'think',
          label: `Running specialist task · ${task.labelEn}. Tools first, then the deliverable.`,
          status: 'done',
        });
        if (task.id) {
          pushStep(controller, {
            id: 'skill',
            kind: 'tool',
            tool: 'load_skill',
            label: `load_skill · ${task.id}`,
            status: 'done',
            detail: task.label,
          });
        }

        controller.enqueue(
          sse('start', {
            plan,
            ticker,
            question: message,
            intent: 'general',
            intentLabel: task.label,
            domain: 'ticker',
            mode: 'isolated',
            seatCount: 1,
            liveModel: banner.live,
            modelNote: banner.modelNote,
            replyStyle: 'specialist',
            task: task.id,
            taskLabel: task.label,
          })
        );

        let factsBlock = '';
        if (task.needsFundamentals && ticker) {
          pushStep(controller, {
            id: 'tool-fundamentals',
            kind: 'tool',
            tool: 'lookup_fundamentals',
            label: `lookup_fundamentals · ${ticker}`,
            status: 'running',
          });
          try {
            const facts = await getFundamentals(ticker);
            factsBlock = formatFactsBlock(facts);
            pushStep(controller, {
              id: 'tool-fundamentals',
              kind: 'tool',
              tool: 'lookup_fundamentals',
              label: `lookup_fundamentals · ${ticker}`,
              status: 'done',
              detail: facts.entityName || 'Filing facts loaded',
            });
          } catch {
            factsBlock = `FACTS: could not load desk fundamentals for ${ticker}. Do not invent GAAP numbers.`;
            pushStep(controller, {
              id: 'tool-fundamentals',
              kind: 'tool',
              tool: 'lookup_fundamentals',
              label: `lookup_fundamentals · ${ticker}`,
              status: 'error',
              detail: 'Fundamentals unavailable',
            });
          }
        }

        const userContent = [
          `TASK: ${task.label}`,
          ticker ? `PRIMARY_TICKER: ${ticker}` : null,
          factsBlock || null,
          `USER_BRIEF:\n${message}`,
          isLifeTask(task.id)
            ? 'Continue in this master’s public voice. Prose. Not a questionnaire, and not a fixed outline.'
            : 'Deliver the full agent work product now. Research simulation only.',
        ]
          .filter(Boolean)
          .join('\n\n');

        let content: string;
        let modelLabel = 'Agents61 AI';
        let disclaimer =
          'Agents61 specialist deliverable · Agents61 AI. Research simulation. Not investment advice. No order routing.';

        pushStep(controller, {
          id: 'write',
          kind: 'write',
          tool: 'write_deliverable',
          label: 'Writing the specialist note',
          status: 'running',
        });

        if (!hasDeepseekKey()) {
          modelLabel = 'Agents61 AI · template';
          disclaimer =
            'Live Agents61 AI is not configured. Methodology template only. Not investment advice.';
          content = [
            `## ${task.labelEn}`,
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
        } else {
          const live = await deepseekChat({
            lane: 'debate',
            thinking: false,
            timeoutMs: 75000,
            maxTokens: 2800,
            temperature: 0.3,
            messages: [
              { role: 'system', content: `${task.system}${masterVoice(task.id, masterHint, message)}` },
              { role: 'user', content: userContent },
            ],
          });
          content = live.content;
        }

        controller.enqueue(
          sse('specialist', {
            task: task.id,
            label: task.label,
            labelEn: task.labelEn,
            ticker,
            model: modelLabel,
            content,
            disclaimer,
          })
        );
        pushStep(controller, {
          id: 'write',
          kind: 'write',
          tool: 'write_deliverable',
          label: 'Specialist note ready',
          status: 'done',
        });
        controller.enqueue(sse('done', { seatCount: 1, liveModel: banner.live }));
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Specialist task failed';
        controller.enqueue(sse('error', { error: msg }));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
