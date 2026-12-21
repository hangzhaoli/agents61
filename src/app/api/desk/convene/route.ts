import {runWorkspace} from '@/lib/agent/run';
import {priorTurns} from '@/lib/agent/work';
import {isUnlocked} from '@/lib/tiers';
import { cookies } from 'next/headers';
import { emptyFundamentals, getFundamentals } from '@/lib/data/fundamentals';
import { getCryptoSnapshot } from '@/lib/data/crypto';
import { getPrivateFacts } from '@/lib/data/private-facts';
import { getPrivateCompany } from '@/lib/private-universe';
import { buildDeskPlan } from '@/lib/desk-plan';
import {
  burnRunCredits,
  burnTrialIfNeeded,
  consumeReportQuota,
  resolveDeskAccess,
} from '@/lib/billing/desk-access';
import { estimateConveneCredits } from '@/lib/billing/desk-credits';
import { getMasterBySlug, GROUP_ORDER, type Master, type PipelineGroup } from '@/lib/masters';
import {
  assembleBriefs,
  attachHandoff,
  groupRank,
  writeIndependentBrief,
  type IndependentBrief,
} from '@/lib/research';
import { parseDeskMode } from '@/lib/desk-mode';
import { deskModelBanner, deepseekChat, hasLiveLlm } from '@/lib/llm/deepseek';
import { parseDeskModelTier } from '@/lib/llm/model-tier';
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
import {
  DIRECT_ANSWER_SYSTEM,
  MASTERS_LOOK_SYSTEM,
  isMastersLook,
  parseDirectAnswer,
  wantsDeskDocument,
} from '@/lib/desk-answer';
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
    workspace?: boolean; prior?: unknown; materials?: string;
    message?: string;
    plan?: string;
    mode?: string;
    groups?: string[];
    seatCap?: number;
    replyStyle?: 'research' | 'news-chat';
    modelTier?: string;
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
      modelTier?: string;
      organic?: boolean;
      task?: string;
      master?: string;
      forceMasters?: boolean;
    };
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const workspace = body?.workspace === true;
  const materials = typeof body?.materials === 'string' ? body.materials : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (materials.length > 28000) return Response.json({error:'Attached text exceeds the limit.'},{status:400});
  const modelTier = parseDeskModelTier(body.modelTier);
  if (!message || message.length > 12000) {
    return Response.json({ error: 'Ask the desk in 1–12000 characters (incl. attachments).' }, { status: 400 });
  }

  const jar = await cookies();
  const ent = await resolveDeskAccess(jar);
  if (!ent.canGenerate) {
    return Response.json(ent.forbid ?? { error: 'Desk locked.', code: 'forbidden' }, { status: 403 });
  }

  const plan = ent.skipPaywall ? ent.runPlan : 'analyst';
  const newsChat = body.replyStyle === 'news-chat' || isNewsChatMessage(message);
  const explicitTask = parseAgentTaskId(body.task);
  const documentAsk = wantsDeskDocument(message);
  const detectedTask =
    documentAsk && !newsChat && !body.groups?.length
      ? detectSpecialistTask(message, explicitTask)
      : null;
  const committee = workspace && !body.master && !materials &&
    /^(?:\/committee\b)|investment committee|committee report|投资委员会|多位大师|多大师|联合研究/i.test(message);
  const direct = workspace ? !committee : !documentAsk && !detectedTask;

  const seatCapEarly = direct
    ? 1
    : typeof body.seatCap === 'number' && body.seatCap > 0
      ? Math.min(16, Math.floor(body.seatCap))
      : newsChat
        ? 3
        : 5;
  const creditEstimate = estimateConveneCredits({
    seatCount: detectedTask && !committee ? 1 : seatCapEarly,
    newsChat: Boolean(newsChat && !detectedTask),
    forcePro: plan === 'partners',
  });
  if (ent.creditsMode) {
    const need = creditEstimate.credits;
    const have = ent.creditBalance ?? 0;
    // Unpaid desks hard-gate on credits. Paid desks keep the monthly report quota
    // as the hard cap and debit credits when the wallet has enough.
    if (!ent.skipPaywall && have < need) {
      return Response.json(
        {
          error: `This run needs about ${need} credits (≈$${creditEstimate.listUsd.toFixed(2)}). Top up to continue.`,
          code: 'credits_exhausted',
          need,
          balance: have,
        },
        { status: 403 }
      );
    }
  }
  // Burn only after a finished run. A provider 400 must not spend the free task.
  let charged = false;
  let debit: Promise<boolean> | undefined;
  const settleRunCharge = () => {
    if (charged) return;
    charged = true;
    if (ent.skipPaywall) consumeReportQuota(jar, ent);
    if (ent.creditsMode && (ent.creditBalance ?? 0) >= creditEstimate.credits) {
      debit = burnRunCredits({
        email: ent.email,
        credits: creditEstimate.credits,
        meta: {
          route: 'convene',
          estimated: true,
          seats: creditEstimate.seats,
          listUsd: creditEstimate.listUsd,
          newsChat: Boolean(newsChat),
          specialist: Boolean(detectedTask && !committee),
        },
      });
      return;
    }
    if (!ent.skipPaywall) burnTrialIfNeeded(jar, ent);
  };

  // Cookie changes must happen before response headers are sent. Wallet-only
  // requests can stream immediately. Await the debit before finishing the stream.
  async function workspaceResponse(response: Response) {
    if (!response.body) return response;
    if (ent.skipPaywall || !ent.creditsMode) {
      const events = await response.arrayBuffer();
      await debit;
      return new Response(events, { headers: response.headers, status: response.status });
    }
    const body = response.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
      async transform(chunk, controller) {
        if (debit) await debit;
        controller.enqueue(chunk);
      },
      async flush() { await debit; }
    }));
    return new Response(body, {headers: response.headers, status: response.status});
  }
  if(workspace&&direct){
    const master=typeof body.master==='string'?getMasterBySlug(body.master):undefined;
    if(body.master&&(!master||!isUnlocked(plan,master.slug)))return Response.json({error:'This perspective is not available on this plan.',code:'seat_locked'},{status:403});
    return workspaceResponse(runWorkspace({question:message,files:materials,prior:priorTurns(body.prior),master,task:explicitTask??undefined,modelTier},request.signal,settleRunCharge));
  }
  if (direct) {
    return streamDirectAnswer(message, modelTier, settleRunCharge);
  }

  if (detectedTask && !workspace) {
    return streamSpecialistTask(detectedTask, message, plan, body.master, modelTier, settleRunCharge);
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
  const past = workspace ? priorTurns(body.prior) : [];
  const questionWithHistory = past.length ? message+'\nPrevious conversation for context only: '+JSON.stringify(past).slice(-4200) : message;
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
            question: questionWithHistory,
            kind,
            crypto: cryptoSnap,
            privateFacts: privateSnap,
            plan,
            handoffNotes: mode === 'handoff' && !newsChat ? handoffDigest(upstream) : undefined,
            news,
            researchPrepBlock: researchPrep?.contextBlock,
            replyStyle: newsChat ? 'news-chat' : 'research',
            modelTier,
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
        if (briefs.length > 0) settleRunCharge();
        controller.enqueue(sse('done', { seatCount: briefs.length, liveModel: banner.live }));
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Convening failed';
        controller.enqueue(sse('error', { error: msg }));
      } finally {
        controller.close();
      }
    },
  });

  const response = new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
    },
  });
  return workspace ? workspaceResponse(response) : response;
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

function streamDirectAnswer(
  message: string,
  modelTier: ReturnType<typeof parseDeskModelTier>,
  onDone: () => void,
): Response {
  const stream = new ReadableStream({
    async start(controller) {
      try {
        pushStep(controller, {
          id: 'read',
          kind: 'think',
          label: 'Reading what you asked',
          status: 'running',
        });
        if (!hasLiveLlm()) {
          pushStep(controller, {
            id: 'read',
            kind: 'think',
            label: 'Reading what you asked',
            status: 'done',
          });
          controller.enqueue(
            sse('reply', {
              thinking: ['The live model is off, so this cannot be a generated answer.'],
              answer: 'The desk model is not configured, so I cannot answer this in prose yet.',
              next: [],
            }),
          );
          controller.enqueue(sse('done', { seatCount: 0, liveModel: false }));
          return;
        }
        const mastersLook = isMastersLook(message);
        const live = await deepseekChat({
          lane: 'card',
          thinking: false,
          tier: modelTier,
          timeoutMs: 75000,
          maxTokens: mastersLook ? 900 : 2200,
          temperature: mastersLook ? 0.5 : 0.6,
          messages: [
            {
              role: 'system',
              content: mastersLook ? `${DIRECT_ANSWER_SYSTEM}\n\n${MASTERS_LOOK_SYSTEM}` : DIRECT_ANSWER_SYSTEM,
            },
            { role: 'user', content: message },
          ],
        });
        const parsed = parseDirectAnswer(live.content);
        pushStep(controller, {
          id: 'read',
          kind: 'think',
          label: 'Reading what you asked',
          status: 'done',
        });
        parsed.thinking.forEach((line, i) => {
          pushStep(controller, {
            id: `think-${i}`,
            kind: 'think',
            label: line,
            status: 'done',
          });
        });
        controller.enqueue(sse('reply', parsed));
        if (parsed.answer.trim()) onDone();
        controller.enqueue(sse('done', { seatCount: 1, liveModel: true }));
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'The answer failed.';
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

function streamSpecialistTask(
  task: AgentTask,
  rawMessage: string,
  plan: string,
  masterHint: string | undefined,
  modelTier: ReturnType<typeof parseDeskModelTier>,
  onDone: () => void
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
        let modelLabel: string = modelTier;
        let disclaimer =
          'Agents61 specialist deliverable · Agents61 AI. Research simulation. Not investment advice. No order routing.';

        pushStep(controller, {
          id: 'write',
          kind: 'write',
          tool: 'write_deliverable',
          label: 'Writing the specialist note',
          status: 'running',
        });

        if (!hasLiveLlm()) {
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
            tier: modelTier,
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
        if (content.trim()) onDone();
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
