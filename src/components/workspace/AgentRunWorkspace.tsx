'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ChevronDown,
  ChevronRight,
  FileSearch,
  Globe,
  Loader2,
  Search,
  Sparkles,
  Wand2,
  Wrench,
} from 'lucide-react';
import MasterAvatar from '@/components/masters/MasterAvatar';
import PaywallModal from '@/components/workspace/PaywallModal';
import ResearchReportPane from '@/components/workspace/ResearchReportPane';
import type { DeskResultPanel } from '@/components/workspace/DeskThread';
import { parseAgentTaskId } from '@/lib/agent-tasks';
import type { AgentStep } from '@/lib/agent/steps';
import { assignDeskTask } from '@/lib/desk-harness';
import { isNewsChatMessage } from '@/lib/desk-news-chat';
import {
  makeRunSeed,
  pushRunHistory,
  readRunHistory,
  readRunSeed,
  recallRunQuestion,
  rememberRunQuestion,
  writeRunSeed,
  type DeskRunHistoryItem,
  type DeskRunSeed,
} from '@/lib/desk-run-history';
import { isLifeTask, masterSlugFromText } from '@/lib/desk-skills';
import { noteFromProse, noteFromRun } from '@/lib/desk-note';
import { mirrorTrialCookie, persistTrialUsed, readTrialUsedFor, TRIAL_EVENT } from '@/lib/desk-trial';
import { readDeskSession, SESSION_EVENT } from '@/lib/demo-session';
import { getMasterBySlug } from '@/lib/masters';
import { readDeskModelTier } from '@/lib/llm/model-tier';
import { mastersLookAsk, type DirectAnswer } from '@/lib/desk-answer';
import type { Assembly, IndependentBrief } from '@/lib/research';
import {
  buildChatReply,
  buildChoiceCards,
  buildResearchReport,
  type ChatReply,
  type ChoiceCard,
  type ResearchReport,
} from '@/lib/research-report';
import { readSse } from '@/lib/sse';
import type { PlanId } from '@/lib/tiers';

function offerDeskReport(question: string, task: string | null | undefined, ticker: string | null): boolean {
  if (isLifeTask(task)) return false;
  if (ticker) return true;
  return /\b(earnings|valuation|falsif|compounder|compare|dossier|margin|comps|10-K|10-Q)\b/i.test(question);
}

type SpecialistDeliverable = {
  task: string;
  label: string;
  labelEn?: string;
  ticker: string | null;
  model: string;
  content: string;
  disclaimer: string;
};

function toolIcon(tool?: string) {
  const t = (tool ?? '').toLowerCase();
  if (t.includes('news') || t.includes('search') || t.includes('domain')) return Globe;
  if (t.includes('fundamental') || t.includes('file') || t.includes('valuation')) return FileSearch;
  if (t.includes('skill') || t.includes('load')) return Wand2;
  if (t.includes('prep') || t.includes('clerk') || t.includes('write')) return Sparkles;
  return Wrench;
}

function elapsedLabel(ms: number | null): string {
  if (ms == null) return '';
  const sec = Math.max(1, Math.round(ms / 1000));
  if (sec < 60) return `Completed ${sec}s`;
  const min = Math.round(sec / 60);
  return `Completed ${min}m`;
}

export default function AgentRunWorkspace({
  plan,
  skipPaywall = false,
  trialUsed = false,
}: {
  plan: PlanId;
  skipPaywall?: boolean;
  trialUsed?: boolean;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const rid = params.get('rid');

  const [history, setHistory] = useState<DeskRunHistoryItem[]>([]);
  const [seed, setSeed] = useState<DeskRunSeed | null>(null);
  const [steps, setSteps] = useState<AgentStep[]>([]);
  const [briefs, setBriefs] = useState<IndependentBrief[]>([]);
  const [assembly, setAssembly] = useState<Assembly | null>(null);
  const [specialist, setSpecialist] = useState<SpecialistDeliverable | null>(null);
  const [direct, setDirect] = useState<DirectAnswer | null>(null);
  const [phase, setPhase] = useState<'boot' | 'running' | 'done' | 'idle'>('boot');
  const [error, setError] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [draft, setDraft] = useState('');
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [accountTrialUsed, setAccountTrialUsed] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [stepsOpen, setStepsOpen] = useState(true);
  const [reportOpen, setReportOpen] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef<string | null>(null);

  useEffect(() => {
    setHistory(readRunHistory());
  }, []);

  useEffect(() => {
    const sync = () => {
      if (skipPaywall) {
        setAccountTrialUsed(false);
        return;
      }
      const email = readDeskSession()?.email;
      if (email?.includes('@')) {
        setAccountTrialUsed(readTrialUsedFor(email));
        return;
      }
      setAccountTrialUsed(trialUsed && readTrialUsedFor(null));
    };
    sync();
    window.addEventListener(SESSION_EVENT, sync);
    window.addEventListener(TRIAL_EVENT, sync);
    return () => {
      window.removeEventListener(SESSION_EVENT, sync);
      window.removeEventListener(TRIAL_EVENT, sync);
    };
  }, [skipPaywall, trialUsed]);

  useEffect(() => {
    const pending = readRunSeed();
    if (pending && (!rid || pending.id === rid)) {
      setSeed(pending);
      rememberRunQuestion(pending.id, pending.question);
      setHistory(pushRunHistory(pending));
      if (!rid) {
        router.replace(`/dashboard?entry=run&rid=${pending.id}`);
      }
      return;
    }
    if (rid) {
      const q = recallRunQuestion(rid);
      const fromHist = readRunHistory().find((h) => h.id === rid);
      if (q) {
        setSeed({
          id: rid,
          question: q,
          task: fromHist?.task ?? null,
          master: null,
          panel: 'report',
          createdAt: fromHist?.createdAt ?? new Date().toISOString(),
          title: fromHist?.title ?? q.slice(0, 56),
          fresh: false,
        });
        setPhase('idle');
        return;
      }
    }
    setPhase('idle');
    setSeed(null);
  }, [rid, router]);

  const upsertStep = useCallback((incoming: AgentStep) => {
    setSteps((prev) => {
      const idx = prev.findIndex((s) => s.id === incoming.id);
      if (idx < 0) return [...prev, incoming];
      const next = [...prev];
      next[idx] = { ...next[idx], ...incoming };
      return next;
    });
  }, []);

  const runConvene = useCallback(
    async (active: DeskRunSeed) => {
      if (!skipPaywall && (accountTrialUsed || readTrialUsedFor(readDeskSession()?.email))) {
        setPaywallOpen(true);
        setPhase('idle');
        return;
      }
      setPhase('running');
      setError('');
      setSteps([]);
      setBriefs([]);
      setAssembly(null);
      setSpecialist(null);
      setDirect(null);
      setStepsOpen(true);
      setReportOpen(false);
      setStartedAt(Date.now());
      setFinishedAt(null);

      try {
        const res = await fetch('/api/desk/convene', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: active.prompt || active.question,
            plan,
            organic: true,
            task: active.task ?? undefined,
            master: active.master ?? undefined,
            forceMasters: !active.task,
            replyStyle: active.panel === 'chat' ? 'news-chat' : 'research',
            seatCap: active.panel === 'chat' ? 3 : undefined,
            modelTier: readDeskModelTier(),
          }),
        });
        if (!res.ok || !res.body) {
          const fail = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
          if (
            res.status === 403 ||
            fail.code === 'trial_used' ||
            fail.code === 'credits_exhausted'
          ) {
            persistTrialUsed();
            setAccountTrialUsed(true);
            setPaywallOpen(true);
            setPhase('idle');
            return;
          }
          setError(fail.error || 'The desk could not start this run.');
          setPhase('idle');
          return;
        }
        let failed = false;
        await readSse(res, (event, payload) => {
          if (event === 'agent_step') {
            upsertStep(payload as AgentStep);
          }
          if (event === 'brief') {
            setBriefs((prev) => [...prev, payload as IndependentBrief]);
          }
          if (event === 'clerk') {
            setAssembly(payload as Assembly);
          }
          if (event === 'specialist') {
            setSpecialist(payload as SpecialistDeliverable);
          }
          if (event === 'reply') {
            setDirect(payload as DirectAnswer);
          }
          if (event === 'error') {
            failed = true;
            const err = payload as { error?: string };
            setError(err.error || 'Run failed.');
          }
        });
        if (failed) {
          setPhase('idle');
          return;
        }
        setFinishedAt(Date.now());
        setPhase('done');
        setStepsOpen(false);
        if (!skipPaywall) mirrorTrialCookie();
      } catch {
        setError('The request did not reach the desk. Retry once, then narrow the question if it keeps failing.');
        setPhase('idle');
      }
    },
    [accountTrialUsed, plan, skipPaywall, upsertStep]
  );

  useEffect(() => {
    if (!seed?.id || !seed.question || !seed.fresh) return;
    if (startedRef.current === seed.id) return;
    startedRef.current = seed.id;
    writeRunSeed({ ...seed, fresh: false });
    void runConvene(seed);
  }, [seed, runConvene]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [steps, briefs, assembly, specialist, phase]);

  const liveNote = useMemo(() => {
    if (phase !== 'done') return null;
    if (specialist?.content) {
      return noteFromProse(specialist.label || seed?.question || 'Note', specialist.content);
    }
    if (assembly) return noteFromRun(assembly, briefs);
    return null;
  }, [phase, specialist, assembly, briefs, seed?.question]);

  const report: ResearchReport | null = useMemo(() => {
    if (phase !== 'done' || (!liveNote && !assembly && !specialist)) return null;
    return buildResearchReport({
      question: seed?.question || '',
      note: liveNote,
      assembly,
      briefs,
      specialistLabel: specialist?.label ?? null,
      ticker: assembly?.ticker || specialist?.ticker || null,
    });
  }, [phase, liveNote, assembly, briefs, specialist, seed?.question]);

  const chatReply: ChatReply | null = useMemo(
    () => (report ? buildChatReply(report) : null),
    [report]
  );

  const choiceCards: ChoiceCard[] = useMemo(() => {
    if (phase !== 'done') return [];
    const masters = direct ? mastersLookAsk(seed?.question || '', direct.answer) : null;
    const mastersCard: ChoiceCard | null = masters
      ? { id: 'masters-look', title: masters.title.startsWith('大师') ? '大师怎么看' : 'How the masters see it', prompt: masters.prompt }
      : null;
    const rest = direct?.next.length
      ? direct.next.map((line, index) => ({
          id: `next-${index}`,
          title: line.length > 84 ? `${line.slice(0, 83).trim()}…` : line,
          prompt: line,
        }))
      : buildChoiceCards(seed?.question || '', report);
    return mastersCard ? [mastersCard, ...rest] : rest;
  }, [phase, seed?.question, report, direct]);

  const reportChoiceRef = useRef<string | null>(null);
  useEffect(() => {
    if (phase !== 'done' || !seed?.id) return;
    if (reportChoiceRef.current === seed.id) return;
    reportChoiceRef.current = seed.id;
    const ticker = assembly?.ticker || specialist?.ticker || null;
    setReportOpen(offerDeskReport(seed.question, seed.task, ticker));
  }, [phase, seed, assembly, specialist]);

  const durationMs =
    startedAt != null ? (finishedAt ?? (phase === 'running' ? Date.now() : startedAt)) - startedAt : null;

  function launchSeed(next: DeskRunSeed) {
    writeRunSeed(next);
    rememberRunQuestion(next.id, next.prompt || next.question);
    setHistory(pushRunHistory(next));
    startedRef.current = null;
    setDraft('');
    router.push(`/dashboard?entry=run&rid=${next.id}`);
  }

  function launchQuestion(raw: string) {
    const q = raw.trim();
    if (!q) return;
    if (!skipPaywall && (accountTrialUsed || readTrialUsedFor(readDeskSession()?.email))) {
      setPaywallOpen(true);
      return;
    }
    const assigned = assignDeskTask(q, parseAgentTaskId(seed?.task ?? null));
    const panel: DeskResultPanel = isNewsChatMessage(q) ? 'chat' : 'report';
    launchSeed(
      makeRunSeed({
        question: q,
        task: assigned?.id ?? null,
        master: isLifeTask(assigned?.id) ? masterSlugFromText(q) : null,
        panel,
      }),
    );
  }

  function launchCard(card: ChoiceCard) {
    if (!skipPaywall && (accountTrialUsed || readTrialUsedFor(readDeskSession()?.email))) {
      setPaywallOpen(true);
      return;
    }
    if (card.id !== 'masters-look') {
      launchQuestion(card.prompt);
      return;
    }
    const title = card.prompt.split('\n')[0]?.trim() || card.title;
    launchSeed(
      makeRunSeed({
        question: title,
        prompt: card.prompt,
        task: null,
        master: null,
        panel: 'report',
      }),
    );
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    launchQuestion(draft);
  }

  function openHistoryItem(item: DeskRunHistoryItem) {
    const q = recallRunQuestion(item.id);
    if (!q) {
      setDraft(item.preview);
      return;
    }
    startedRef.current = null;
    writeRunSeed({
      id: item.id,
      question: q,
      task: item.task,
      master: null,
      panel: 'report',
      createdAt: item.createdAt,
      title: item.title,
      fresh: false,
    });
    setSteps([]);
    setBriefs([]);
    setAssembly(null);
    setSpecialist(null);
    setPhase('idle');
    setSeed({
      id: item.id,
      question: q,
      task: item.task,
      master: null,
      panel: 'report',
      createdAt: item.createdAt,
      title: item.title,
      fresh: false,
    });
    router.push(`/dashboard?entry=run&rid=${item.id}`);
  }

  const title = seed?.title || 'Research run';
  const canReport = offerDeskReport(
    seed?.question || '',
    seed?.task,
    assembly?.ticker || specialist?.ticker || null,
  );
  const showReport = Boolean(report && reportOpen && canReport);

  return (
    <div className={`agent-run ${showReport ? 'agent-run-with-report' : ''}`}>
      <aside className={`agent-run-history ${historyOpen ? 'agent-run-history-open' : ''}`}>
        <div className="agent-run-history-head">
          <span>Ask history</span>
          <Link href="/dashboard" className="agent-run-history-home">
            Home
          </Link>
        </div>
        <ul className="agent-run-history-list">
          {history.length === 0 ? (
            <li className="agent-run-history-empty">Sends from Home show up here.</li>
          ) : (
            history.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`agent-run-history-item ${item.id === seed?.id ? 'is-on' : ''}`}
                  onClick={() => openHistoryItem(item)}
                >
                  <span className="agent-run-history-title">{item.title}</span>
                  <span className="agent-run-history-preview">{item.preview}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </aside>

      <div className="agent-run-stage">
        <div className="agent-run-main">
          <header className="agent-run-top">
            <button
              type="button"
              className="agent-run-history-toggle"
              onClick={() => setHistoryOpen((v) => !v)}
            >
              History
            </button>
            <h1>{title}</h1>
            {report && canReport ? (
              <button
                type="button"
                className="agent-run-report-toggle"
                onClick={() => setReportOpen((v) => !v)}
              >
                {reportOpen ? 'Hide report' : 'Show report'}
              </button>
            ) : (
              <Search className="agent-run-top-search" strokeWidth={2} aria-hidden />
            )}
          </header>

          <div className="agent-run-scroll" ref={scrollRef}>
            {!seed ? (
              <div className="agent-run-empty">
                <p>No run yet. Ask from Home, or type below.</p>
                <Link href="/dashboard" className="text-[#0052d9] font-semibold hover:underline">
                  Back to Home ask box
                </Link>
              </div>
            ) : (
              <>
                <div className="agent-run-user">
                  <div className="agent-run-user-bubble">{seed.question}</div>
                </div>

                <div className="agent-run-agent">
                  <div className="agent-run-agent-head">
                    <span className="agent-run-agent-mark" aria-hidden>
                      61
                    </span>
                    <div>
                      <div className="agent-run-agent-name">Agents61</div>
                      <button
                        type="button"
                        className="agent-run-agent-meta"
                        onClick={() => setStepsOpen((v) => !v)}
                      >
                        {phase === 'running'
                          ? 'Continuing the task…'
                          : phase === 'done'
                            ? elapsedLabel(durationMs)
                            : 'Starting…'}
                        {phase === 'running' ? (
                          <span className="agent-run-agent-live"> · live tools</span>
                        ) : null}
                        {phase === 'done' || steps.length > 0 ? (
                          stepsOpen ? (
                            <ChevronDown className="h-3.5 w-3.5 inline-block ml-1" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 inline-block ml-1" />
                          )
                        ) : null}
                      </button>
                    </div>
                  </div>

                  {stepsOpen ? (
                    <div className="agent-run-steps" aria-live="polite">
                      {steps.map((step) => {
                        if (step.kind === 'think' || step.kind === 'status') {
                          return (
                            <p key={`${step.id}-${step.status ?? 'x'}`} className="agent-run-think">
                              {step.label}
                            </p>
                          );
                        }
                        const Icon = toolIcon(step.tool);
                        return (
                          <div
                            key={`${step.id}-${step.status ?? 'x'}`}
                            className={`agent-run-tool agent-run-tool-${step.status ?? 'done'}`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} />
                            <div className="min-w-0">
                              <div className="agent-run-tool-label">
                                {step.status === 'running' ? (
                                  <Loader2 className="h-3 w-3 animate-spin inline-block mr-1" />
                                ) : null}
                                {step.label}
                              </div>
                              {step.detail ? (
                                <div className="agent-run-tool-detail">{step.detail}</div>
                              ) : null}
                            </div>
                          </div>
                        );
                      })}

                      {briefs.length > 0 ? (
                        <div className="agent-run-seats">
                          {briefs.map((b) => {
                            const m = getMasterBySlug(b.slug);
                            return m ? (
                              <span key={b.slug} title={b.nameEn} className="inline-flex">
                                <MasterAvatar master={m} size="xxs" />
                              </span>
                            ) : null;
                          })}
                          <span>
                            {phase === 'running'
                              ? `Masters writing · ${briefs.length}`
                              : `Masters signed · ${briefs.length}`}
                          </span>
                        </div>
                      ) : null}

                      {phase === 'running' && steps.length === 0 ? (
                        <p className="agent-run-think text-slate-400">Opening the desk…</p>
                      ) : null}
                    </div>
                  ) : null}

                  {error ? <p className="agent-run-error">{error}</p> : null}

                  {phase === 'idle' && seed ? (
                    <div className="agent-run-rerun">
                      <p className="agent-run-think text-slate-500">
                        This ask is in your history. Run it again to write a fresh answer.
                      </p>
                      <button type="button" onClick={() => void runConvene({ ...seed, fresh: true })}>
                        Run again
                      </button>
                    </div>
                  ) : null}

                  {direct ? (
                    <article className="brief-sheet">
                      <p className="brief-kicker">Brief</p>
                      <h3>{seed?.question}</h3>
                      {direct.thinking.length ? (
                        <ol className="agent-run-chain">
                          {direct.thinking.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ol>
                      ) : null}
                      <section className="brief-block">
                        <h4>Judgment</h4>
                        {direct.answer.split(/\n{2,}/).map((paragraph) => (
                          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                        ))}
                      </section>
                      {direct.basis ? (
                        <section className="brief-block">
                          <h4>What it rests on</h4>
                          <p>{direct.basis}</p>
                        </section>
                      ) : null}
                      {direct.limit ? (
                        <section className="brief-block">
                          <h4>What would change it</h4>
                          <p>{direct.limit}</p>
                        </section>
                      ) : null}
                      {choiceCards.length ? (
                        <div className="agent-run-choices" style={{ padding: '0.75rem 0.95rem 0.95rem' }}>
                          <p className="agent-run-choices-label">Continue</p>
                          <div className="agent-run-choice-row">
                            {choiceCards.map((card) => (
                              <button
                                key={card.id}
                                type="button"
                                className={
                                  card.id === 'masters-look'
                                    ? 'agent-run-choice agent-run-choice-masters'
                                    : 'agent-run-choice'
                                }
                                onClick={() => launchCard(card)}
                              >
                                {card.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </article>
                  ) : null}

                  {chatReply && !direct ? (
                    <div className="agent-run-reply">
                      <p>{chatReply.opener}</p>
                      {chatReply.verdict ? <p>{chatReply.verdict}</p> : null}
                      {chatReply.bullets.length ? (
                        <ul>
                          {chatReply.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      ) : null}
                      {canReport && !reportOpen ? (
                        <button
                          type="button"
                          className="agent-run-open-report"
                          onClick={() => setReportOpen(true)}
                        >
                          Open the longer note
                        </button>
                      ) : null}
                      {choiceCards.length ? (
                        <div className="agent-run-choices">
                          <p className="agent-run-choices-label">Continue with a card</p>
                          <div className="agent-run-choice-row">
                            {choiceCards.map((card) => (
                              <button
                                key={card.id}
                                type="button"
                                className="agent-run-choice"
                                onClick={() => launchQuestion(card.prompt)}
                              >
                                {card.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : null}
                      <p className="agent-run-reply-closer">{chatReply.closer}</p>
                    </div>
                  ) : null}
                </div>
              </>
            )}
          </div>

          <form className="agent-run-float" onSubmit={onSubmit}>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  onSubmit(e as unknown as FormEvent);
                }
              }}
              rows={2}
              placeholder="Ask a follow-up · @ masters · / skills"
              aria-label="Ask a follow-up"
              disabled={phase === 'running'}
            />
            <div className="agent-run-float-bar">
              <span className="agent-run-float-hint">
                {phase === 'running' ? 'Desk is working…' : 'A card continues. Send writes your own question.'}
              </span>
              <button type="submit" disabled={phase === 'running' || !draft.trim()}>
                Send
              </button>
            </div>
          </form>
        </div>

        {showReport && report ? (
          <ResearchReportPane report={report} onClose={() => setReportOpen(false)} />
        ) : null}
      </div>

      <PaywallModal open={paywallOpen} remainingCount={0} onClose={() => setPaywallOpen(false)} />
    </div>
  );
}
