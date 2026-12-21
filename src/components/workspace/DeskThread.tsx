'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Briefcase, Lock, Pencil, X } from 'lucide-react';
import { noteFromProse, noteFromRun } from '@/lib/desk-note';
import { agentTaskById } from '@/lib/agent-tasks';
import MasterAvatar from '@/components/masters/MasterAvatar';
import PaywallModal from '@/components/workspace/PaywallModal';
import { getMasterBySlug } from '@/lib/masters';
import { OPPORTUNITY_PROMPT, type DeskPlan } from '@/lib/desk-plan';
import type { Assembly, BriefStance, IndependentBrief } from '@/lib/research';
import { readSse } from '@/lib/sse';
import {
  mirrorTrialCookie,
  persistTrialUsed,
  TEASER_BRIEF_COUNT,
  TRIAL_FORBIDDEN,
} from '@/lib/desk-trial';
import { PLANS, type PlanId } from '@/lib/tiers';
import type { DeskMode } from '@/lib/desk-mode';
import ReportDownloadButton from '@/components/report/ReportDownloadButton';
import DataWorkbook from '@/components/report/DataWorkbook';
import PackEvidenceBlock from '@/components/report/PackEvidenceBlock';
import SeatContrastPanel from '@/components/report/SeatContrastPanel';
import { PRIVATE_HOOKS } from '@/lib/private-hooks';
import { privateDeskPrompt } from '@/lib/private-universe';

const STANCE_STYLE: Record<BriefStance, string> = {
  constructive: 'bg-emerald-50 text-emerald-700',
  cautious: 'bg-amber-50 text-amber-800',
  skeptical: 'bg-red-50 text-red-700',
  inconclusive: 'bg-slate-100 text-slate-600',
};

const SUGGESTIONS: { label: string; prompt: string }[] = [
  { label: 'No ticker — scan opportunities', prompt: OPPORTUNITY_PROMPT },
  { label: 'Research AAPL (10-year hold)', prompt: 'Research AAPL as a ten-year hold' },
  { label: 'Invert MSFT', prompt: 'Invert MSFT before anyone cheers it' },
  { label: 'Bitcoin on-chain', prompt: 'Research BTC as a crypto settlement asset — not a cash-flow equity' },
  { label: 'Research SPCX (SpaceX)', prompt: 'Research SPCX (SpaceX) as a listed US equity — Starlink, launch, Starship. EDGAR when available.' },
  {
    label: 'OpenAI — toll road or race to zero?',
    prompt:
      PRIVATE_HOOKS.find((h) => h.slug === 'openai')?.prompt ??
      'Research OpenAI as a private company — compute moat vs open-weight commoditization. No EDGAR.',
  },
  {
    label: 'Anthropic — trust premium?',
    prompt:
      PRIVATE_HOOKS.find((h) => h.slug === 'anthropic')?.prompt ??
      'Research Anthropic as a private company — enterprise trust vs compute bill. No EDGAR.',
  },
  { label: 'Research Anduril (private)', prompt: 'Research Anduril as a private company — secondary valuation and defense contracts. No EDGAR.' },
  { label: 'Emerging-market board', prompt: 'What emerging-market opportunities fit a US-listed ADR window?' },
];

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden>
      <span className="typing-dot" />
      <span className="typing-dot" />
      <span className="typing-dot" />
    </span>
  );
}

type SpecialistDeliverable = {
  task: string;
  label: string;
  labelEn: string;
  ticker: string | null;
  model: string;
  content: string;
  disclaimer: string;
};

export type DeskResultPanel = 'auto' | 'chat' | 'report';

export default function DeskThread({
  plan,
  skipPaywall = false,
  trialUsed = false,
  mode = 'isolated',
  initialQuestion,
  embedded = false,
  groups = null,
  seatCap = null,
  panel = 'auto',
  task = null,
  master = null,
}: {
  plan: PlanId;
  skipPaywall?: boolean;
  trialUsed?: boolean;
  mode?: DeskMode;
  /** When set (e.g. from Home), start the run on this page — no navigation. */
  initialQuestion?: string;
  /** Compact chrome when nested under Home ask box. */
  embedded?: boolean;
  /** Optional pipeline groups to staff (unlocked seats only). */
  groups?: string[] | null;
  /** Cap writing seats (e.g. 3 for news chat). */
  seatCap?: number | null;
  /** chat = 3-master bubbles; report = clerk-led memo; auto = infer from seat count */
  panel?: DeskResultPanel;
  /** Specialist job id (comps, dcf, …) when the question should produce a work product first. */
  task?: string | null;
  /** Named master for an open life question. */
  master?: string | null;
}) {
  const params = useSearchParams();
  const qFromUrl = (params.get('q') ?? '').trim();
  const taskFromUrl = (params.get('task') ?? '').trim();
  const [draft, setDraft] = useState(() =>
    (initialQuestion ?? qFromUrl).trim().slice(0, 12000)
  );
  const [question, setQuestion] = useState('');
  const [agenda, setAgenda] = useState<DeskPlan | null>(null);
  const [briefs, setBriefs] = useState<IndependentBrief[]>([]);
  const [assembly, setAssembly] = useState<Assembly | null>(null);
  const [specialist, setSpecialist] = useState<SpecialistDeliverable | null>(null);
  const [organicRun, setOrganicRun] = useState(true);
  const [ticker, setTicker] = useState<string | null>(null);
  const [seatTotal, setSeatTotal] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'planning' | 'planned' | 'streaming' | 'done'>('idle');
  const [error, setError] = useState('');
  const [hardLock, setHardLock] = useState(() => trialUsed && !skipPaywall);
  const [teaserOn, setTeaserOn] = useState(false);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [revealed, setRevealed] = useState(skipPaywall);
  const [modelNote, setModelNote] = useState('');
  const [liveModel, setLiveModel] = useState<boolean | null>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const meta = PLANS[plan];

  const autoScan = useRef(false);
  const autoInitial = useRef(false);
  const autoConfirmed = useRef(false);
  const busy = phase === 'planning' || phase === 'streaming';
  const blocked = hardLock && !revealed;
  const hideRemainder = teaserOn && !revealed && !skipPaywall;
  const openBriefs = hideRemainder ? briefs.slice(0, TEASER_BRIEF_COUNT) : briefs;
  const lockedBriefs = hideRemainder ? briefs.slice(TEASER_BRIEF_COUNT) : [];
  const hideComposer = embedded && Boolean(initialQuestion);
  const running = phase === 'planning' || phase === 'streaming' || phase === 'planned';
  const effectivePanel: 'chat' | 'report' =
    panel === 'chat'
      ? 'chat'
      : panel === 'report'
        ? 'report'
        : seatCap != null && seatCap > 0 && seatCap <= 4
          ? 'chat'
          : agenda && agenda.seats.length <= 4
            ? 'chat'
            : 'report';
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: 'smooth' });
  }, [briefs.length, assembly, agenda, phase, question]);

  useEffect(() => {
    if (initialQuestion || phase !== 'idle' || draft) return;
    const fromClerk = params.get('q')?.trim();
    if (fromClerk) {
      setDraft(fromClerk.slice(0, 500));
      return;
    }
    const slug = params.get('private');
    if (!slug) return;
    const co = slug.toLowerCase();
    if (co === 'spacex') {
      setDraft(
        'Research SPCX (SpaceX) as a listed US equity — Starlink, launch, Starship. EDGAR when available.'
      );
      return;
    }
    const hook = PRIVATE_HOOKS.find((h) => h.slug === co);
    setDraft(hook?.prompt ?? privateDeskPrompt(co));
  }, [params, phase, draft, initialQuestion]);

  function resetRun() {
    setAgenda(null);
    setBriefs([]);
    setAssembly(null);
    setSpecialist(null);
    setTicker(null);
    setSeatTotal(0);
    setError('');
    setModelNote('');
    setLiveModel(null);
    autoConfirmed.current = false;
  }

  function lockTrial(message = TRIAL_FORBIDDEN.error) {
    persistTrialUsed();
    setHardLock(true);
    setError(message);
  }

  async function proposeFrom(
    message: string,
    opts?: { organic?: boolean; forceMasters?: boolean; explicitTask?: string | null }
  ) {
    if (!message) return;
    if (blocked) {
      setPaywallOpen(true);
      return;
    }
    const useOrganic = opts?.organic !== false;
    resetRun();
    setOrganicRun(useOrganic);
    setQuestion(message);
    setDraft('');
    autoConfirmed.current = true;
    setPhase('streaming');
    setNotesOpen(false);
    setNoteOpen(false);
    try {
      const run = await fetch('/api/desk/convene', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          plan,
          mode,
          groups: groups ?? undefined,
          seatCap: seatCap ?? undefined,
          organic: useOrganic,
          task: opts?.explicitTask ?? task ?? (taskFromUrl || undefined),
          master: master || undefined,
          forceMasters: opts?.forceMasters ?? undefined,
          replyStyle: panel === 'chat' ? 'news-chat' : 'research',
        }),
      });
      if (!run.ok || !run.body) {
        const fail = (await run.json().catch(() => ({}))) as { error?: string; code?: string };
        if (run.status === 403 || fail.code === 'trial_used') {
          lockTrial(fail.error || TRIAL_FORBIDDEN.error);
          setPhase('idle');
          return;
        }
        setError(fail.error || 'The desk could not convene.');
        setPhase('idle');
        return;
      }
      await readSse(run, (event, payload) => {
        if (event === 'start') {
          const start = payload as {
            ticker: string | null;
            seatCount: number;
            modelNote?: string;
            liveModel?: boolean;
            agenda?: DeskPlan;
          };
          setTicker(start.ticker);
          setSeatTotal(start.seatCount);
          if (start.agenda) setAgenda(start.agenda);
          if (start.modelNote) setModelNote(start.modelNote);
          if (typeof start.liveModel === 'boolean') setLiveModel(start.liveModel);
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
        if (event === 'error') {
          const err = payload as { error?: string };
          setError(err.error || 'Convening failed.');
        }
      });
      setPhase('done');
    } catch {
      setError('The request did not reach the desk. Retry once, then narrow the question if it keeps failing.');
      setPhase('idle');
    }
  }

  useEffect(() => {
    if (autoScan.current) return;
    if (blocked) return;
    if (params.get('scan') !== 'opportunity') return;
    autoScan.current = true;
    void proposeFrom(OPPORTUNITY_PROMPT);
  }, [params, plan, blocked]);

  useEffect(() => {
    const q = (initialQuestion ?? qFromUrl).trim();
    if (!q || autoInitial.current || blocked) return;
    autoInitial.current = true;
    void proposeFrom(q);
  }, [initialQuestion, qFromUrl, blocked]);

  async function propose(e: FormEvent, preset?: string) {
    e.preventDefault();
    const message = (preset ?? draft).trim();
    if (!message || busy || blocked) return;
    await proposeFrom(message);
  }

  const closePaywall = useCallback(() => {
    persistTrialUsed();
    setHardLock(true);
    setPaywallOpen(false);
  }, []);

  function editQuestion() {
    if (!question) return;
    setDraft(question);
    setPhase('idle');
    resetRun();
    setQuestion('');
  }

  useEffect(() => {
    if (skipPaywall || phase !== 'done' || !question) return;
    mirrorTrialCookie();
  }, [phase, skipPaywall, question]);

  const liveNote = useMemo(() => {
    if (phase !== 'done') return null;
    if (specialist?.content) {
      return noteFromProse(specialist.label || question, specialist.content);
    }
    if (assembly) return noteFromRun(assembly, briefs);
    return null;
  }, [phase, specialist, assembly, briefs, question]);

  useEffect(() => {
    if (!noteOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNoteOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [noteOpen]);

  if (embedded) {
    return (
      <>
        <div className="home-ask-run">
          {question ? (
            <div className="home-ask-trace" aria-live="polite">
              <p>
                {liveNote
                  ? 'Masters finished this brief. The note is in this box — research only, not an order.'
                  : 'Masters are taking the rest of this brief. Thinking first, then the note.'}
              </p>
              {task ? (
                <p>
                  Assigned task: {agentTaskById(task)?.label ?? task}
                  {master ? ` · ${getMasterBySlug(master)?.nameEn ?? master}` : ''}.
                </p>
              ) : null}
              {running && openBriefs.length > 0 ? (
                <div className="home-ask-seats">
                  {openBriefs.map((b) => {
                    const m = getMasterBySlug(b.slug);
                    return m ? (
                      <span key={b.slug} title={b.nameEn} className="inline-flex">
                        <MasterAvatar master={m} size="xxs" />
                      </span>
                    ) : null;
                  })}
                  <span>
                    Writing the note
                    {seatTotal > 0 ? ` · ${openBriefs.length} / ${seatTotal}` : ''}
                  </span>
                </div>
              ) : null}
              {error ? <p className="home-ask-run-error">{error}</p> : null}
              {blocked && !liveNote ? (
                <p className="home-ask-run-error">
                  Credits are low. Top up or unlock Analyst to Send again.
                </p>
              ) : null}
            </div>
          ) : null}
          {liveNote ? (
            <article className="home-ask-note">
              <header>
                <p className="home-ask-doc-kicker">Result</p>
                <h3>{liveNote.title}</h3>
                <p className="home-ask-note-kicker">{liveNote.kicker}</p>
              </header>
              {liveNote.sections.map((section, index) => (
                <section key={`${section.heading}-${index}`}>
                  <h4>{section.heading}</h4>
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={`${index}-${paragraphIndex}`}>{paragraph}</p>
                  ))}
                </section>
              ))}
              <p className="home-ask-note-foot">
                Research only. Not a rating. Not a buy button. Capital stays at your broker.
              </p>
            </article>
          ) : null}
        </div>
        {noteOpen && liveNote
          ? createPortal(
              <div className="home-demo-modal" role="dialog" aria-modal="true" aria-label={liveNote.title}>
                <button
                  type="button"
                  className="home-demo-backdrop"
                  aria-label="Close note"
                  onClick={() => setNoteOpen(false)}
                />
                <div className="home-demo-report">
                  <div className="home-demo-report-bar">
                    <h2>{liveNote.title}</h2>
                    <button
                      type="button"
                      className="home-demo-x"
                      aria-label="Close note"
                      onClick={() => setNoteOpen(false)}
                    >
                      <X className="h-4 w-4" strokeWidth={2} />
                    </button>
                  </div>
                  <div className="home-demo-report-body home-demo-report-paper">
                    <article className="home-doc">
                      <header className="home-doc-cover">
                        <h2>{liveNote.title}</h2>
                        <p className="home-doc-sub">{liveNote.kicker}</p>
                      </header>
                      {liveNote.sections.map((section, index) => (
                        <section key={`${section.heading}-${index}`} className="home-doc-section">
                          <h3>{section.heading}</h3>
                          {section.paragraphs.map((paragraph, paragraphIndex) => (
                            <p key={`${index}-${paragraphIndex}`}>{paragraph}</p>
                          ))}
                        </section>
                      ))}
                      <p className="home-demo-sign">Research only. Not a rating. Not a buy button.</p>
                    </article>
                  </div>
                </div>
              </div>,
              document.body,
            )
          : null}
        <PaywallModal
          open={paywallOpen}
          remainingCount={0}
          onClose={closePaywall}
        />
      </>
    );
  }

  return (
    <>
    <div className={`chrome-frame chrome-frame-fixed ${embedded ? 'desk-thread-embedded' : ''}`}>
      <div className="chrome-frame-inner desk-console">
      {!embedded ? (
        <div className="desk-console-head">
          <div className="text-[11px] font-bold tracking-[0.14em] text-slate-500 uppercase">
            Ask masters · {meta.name} · {meta.seats} masters ·{' '}
            {mode === 'handoff' ? 'pass notes along' : 'write alone'}
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 mt-1">
            Type a question → Send → masters write
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Each unlocked master writes alone. Notes are stacked after — never averaged into a buy tip.
            Not investment advice.
          </p>
        </div>
      ) : (
        <div className="desk-console-head !pb-2">
          <div className="text-[11px] font-bold tracking-[0.14em] text-slate-500 uppercase">
            Ask masters · {meta.name} · {meta.seats} · on this page
          </div>
        </div>
      )}
      <div className="desk-console-body">

        {liveModel === false && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <strong className="font-semibold">Live research is unavailable.</strong> The desk is showing
            source-backed calculations only. Add or restore the production model connection before
            presenting this run as a full Agents61 answer.
          </div>
        )}

        {blocked ? (
          <div className="mb-5 rounded-2xl border border-[#0052d9]/25 bg-blue-50/50 p-5 md:p-6">
            <div className="text-xs font-bold tracking-widest text-[#0052d9] uppercase mb-2">
              Credits low
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Top up to ask the masters again
            </h3>
            <p className="mt-2 text-sm text-slate-600 max-w-xl">
              Compute credits run by token use. Top up a pack, or unlock Analyst for seats plus a
              monthly credit pool. Notes already on the page stay here.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => setPaywallOpen(true)} className="btn-primary text-sm">
                Unlock Analyst · $19/mo
              </button>
              <Link href="/pricing" className="btn-secondary text-sm">
                Compare plans
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              After unlock you can ask things like: Research AAPL · Invert MSFT · Bitcoin on-chain
            </p>
          </div>
        ) : !hideComposer ? (
          <>
            <form onSubmit={(e) => propose(e)} className="mb-3">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Step 1 · Your question
              </label>
              <div className="workspace-home-ctx-row">
                <span className="workspace-home-ctx-chip">
                  <Briefcase className="h-3.5 w-3.5" strokeWidth={2.25} />
                  Ask masters
                  <Link href="/dashboard" className="workspace-home-ctx-x" aria-label="Back to Home">
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </Link>
                </span>
              </div>
              <div className="desk-console-input-group">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="e.g. AAPL · Invert MSFT · or a full question"
                  className="desk-console-input disabled:bg-slate-50 disabled:text-slate-400"
                  aria-label="Ask the masters"
                  disabled={busy}
                />
                <button
                  type="submit"
                  disabled={busy || !draft.trim()}
                  className="btn-action-pill desk-console-btn !h-auto disabled:opacity-50"
                >
                  Send
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-400">
                Send runs the desk — you get Running, then master notes.
              </p>
            </form>

            {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="text-xs text-slate-400">Quick starts</span>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  disabled={busy}
                  onClick={(e) => propose(e, s.prompt)}
                  className="desk-console-chip px-2.5 py-1 text-xs font-semibold text-[#0052d9] border border-[#0052d9]/30 bg-white hover:bg-blue-50 transition-colors disabled:opacity-50"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </>
        ) : (
          error ? <p className="mb-3 text-sm text-red-600">{error}</p> : null
        )}

        <div
          ref={threadRef}
          className="desk-console-thread p-4 md:p-5 space-y-3"
        >
          {phase === 'idle' && !question && !blocked && (
            <p className="text-sm text-slate-500 py-8 text-center">
              Type a US ticker (AAPL) or a full question above, then press Send. Or tap a quick start.
              Masters write notes — they never say “you should buy.”
            </p>
          )}
          {phase === 'idle' && !question && blocked && (
            <p className="text-sm text-slate-400 py-6 text-center">
              Unlock Analyst to use the box above. Idea presets on Home stay free to browse.
            </p>
          )}

          {question && !embedded && (
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#0052d9] text-white px-4 py-2.5 text-sm leading-relaxed">
                {question}
              </div>
            </div>
          )}

          {running && (
            <div className="text-sm text-slate-500">
              <div className="flex items-center gap-2 font-semibold text-slate-700">
                <TypingDots />
                Running…
                {phase === 'streaming' && seatTotal > 0
                  ? ` ${openBriefs.length} / ${seatTotal}`
                  : ''}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                A top bench is researching and working this for you.
              </p>
            </div>
          )}

          {specialist && phase === 'done' && (
            <div className="rounded-2xl border border-[#0052d9]/20 bg-white p-4 md:p-5 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Agent result{specialist.ticker ? ` · ${specialist.ticker}` : ''}
                  </div>
                  <div className="text-sm font-bold text-slate-900">{specialist.label}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn-secondary text-xs"
                    disabled={busy}
                    onClick={() =>
                      void proposeFrom(
                        `${specialist.labelEn}${specialist.ticker ? ` for ${specialist.ticker}` : ''}: challenge and stress-test this draft.\n\n${specialist.content.slice(0, 1400)}`,
                        { forceMasters: true, explicitTask: '' }
                      )
                    }
                  >
                    Research on this
                  </button>
                  <button type="button" onClick={editQuestion} className="btn-secondary text-xs">
                    <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
                    Edit
                  </button>
                </div>
              </div>
              <pre className="workspace-agent-result-body">{specialist.content}</pre>
              <p className="mt-3 text-[11px] text-slate-400">
                {specialist.disclaimer} · {specialist.model}
              </p>
            </div>
          )}

          {/* Chat panel — 3 masters as conversation, not a stacked report pile */}
          {effectivePanel === 'chat' && (
            <>
              {openBriefs.map((b) => (
                <AgentBubble key={b.slug} brief={b} />
              ))}
              {assembly && !hideRemainder && phase === 'done' && (
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm text-slate-700 leading-relaxed">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Desk takeaway
                  </div>
                  {assembly.executiveSummary || assembly.clerkNote}
                  {assembly.underwriteFrame ? (
                    <p className="mt-2 text-xs font-semibold text-[#0052d9]">
                      Frame:{' '}
                      {assembly.underwriteFrame === 'worth_further_homework'
                        ? 'Worth further homework'
                        : assembly.underwriteFrame === 'pass_for_now'
                          ? 'Pass for now'
                          : assembly.underwriteFrame === 'insufficient_facts'
                            ? 'Insufficient facts'
                            : 'Split — your judgment'}
                    </p>
                  ) : null}
                </div>
              )}
            </>
          )}

          {/* Report panel — clerk memo first; seat notes behind a toggle */}
          {effectivePanel === 'report' && (
            <>
              {agenda && phase === 'done' && (
                <PlanCard
                  agenda={agenda}
                  onEdit={editQuestion}
                  compact
                  canExpand={organicRun && agenda.deferredCount > 0}
                  onExpand={() => void proposeFrom(question, { organic: false, forceMasters: true })}
                />
              )}

              {assembly && !hideRemainder && (
                <div className="rounded-2xl border border-[#0052d9]/20 bg-white p-4 md:p-5 animate-fade-in">
                  <div className="text-xs font-bold tracking-widest text-[#0052d9] mb-2">
                    RESEARCH REPORT
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-3">
                    {ticker ? `${ticker} · committee memo` : 'Committee memo'}
                  </h3>
                  {assembly.executiveSummary && (
                    <div className="rounded-xl border border-[#0052d9]/15 bg-blue-50/40 p-4 mb-4">
                      <p className="text-xs font-bold tracking-widest text-[#0052d9] mb-2">
                        EXECUTIVE SUMMARY
                      </p>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        {assembly.executiveSummary}
                      </p>
                      {assembly.underwriteFrame && (
                        <p className="mt-3 text-sm font-bold text-slate-900">
                          Underwrite frame:{' '}
                          <span className="text-[#0052d9]">
                            {assembly.underwriteFrame === 'worth_further_homework'
                              ? 'Worth further homework'
                              : assembly.underwriteFrame === 'pass_for_now'
                                ? 'Pass for now'
                                : assembly.underwriteFrame === 'insufficient_facts'
                                  ? 'Insufficient facts'
                                  : 'Split — your judgment required'}
                          </span>
                        </p>
                      )}
                      {assembly.decisionHelp && (
                        <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                          {assembly.decisionHelp}
                        </p>
                      )}
                    </div>
                  )}
                  {assembly.dataHighlights && assembly.dataHighlights.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-slate-500 mb-1">Data on the page</p>
                      <ul className="text-sm text-slate-700 space-y-1 list-disc pl-4">
                        {assembly.dataHighlights.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1">Agreements</p>
                      <ul className="text-sm text-slate-700 space-y-1">
                        {assembly.agreements.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1">Splits that stay</p>
                      <ul className="text-sm text-slate-700 space-y-1">
                        {assembly.splits.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {assembly.openQuestions && assembly.openQuestions.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-slate-500 mb-1">
                        Open questions for your workbook
                      </p>
                      <ul className="text-sm text-slate-700 space-y-1 list-disc pl-4">
                        {assembly.openQuestions.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 mb-4">{assembly.clerkNote}</p>
                  {!hideRemainder && assembly.valuation && <DataWorkbook assembly={assembly} />}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <ReportDownloadButton
                      plan={plan}
                      question={question}
                      ticker={ticker}
                      briefs={briefs}
                      assembly={assembly}
                    />
                    {ticker && assembly.domain === 'crypto' && (
                      <Link
                        href={`/crypto/${ticker.toLowerCase()}?plan=${plan}`}
                        className="btn-secondary text-sm"
                      >
                        Open crypto report
                      </Link>
                    )}
                    {ticker &&
                      assembly.domain !== 'crypto' &&
                      !['BOARD', 'CRYPTO', 'EM'].includes(ticker.toUpperCase()) && (
                        <Link
                          href={`/stocks/${ticker.toLowerCase()}?plan=${plan}`}
                          className="btn-secondary text-sm"
                        >
                          Open full pipeline report
                        </Link>
                      )}
                  </div>
                  {openBriefs.length > 0 && (
                    <div className="border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        className="text-xs font-semibold text-[#0052d9] hover:underline"
                        onClick={() => setNotesOpen((v) => !v)}
                      >
                        {notesOpen
                          ? 'Hide seat notes'
                          : `Show seat notes (${openBriefs.length})`}
                      </button>
                      {notesOpen ? (
                        <div className="mt-3 space-y-3">
                          {briefs.length >= 2 && <SeatContrastPanel briefs={briefs} />}
                          {openBriefs.map((b) => (
                            <AgentBubble key={b.slug} brief={b} />
                          ))}
                        </div>
                      ) : null}
                    </div>
                  )}
                </div>
              )}

              {/* While streaming a report, show a compact progress strip — not a pile */}
              {running && effectivePanel === 'report' && openBriefs.length > 0 && (
                <div className="rounded-xl border border-slate-100 bg-white px-3 py-2 flex flex-wrap gap-1.5">
                  {openBriefs.map((b) => {
                    const m = getMasterBySlug(b.slug);
                    return m ? (
                      <span key={b.slug} title={b.nameEn} className="inline-flex">
                        <MasterAvatar master={m} size="xxs" />
                      </span>
                    ) : null;
                  })}
                  <span className="text-[11px] text-slate-400 self-center ml-1">
                    Writing memo…
                  </span>
                </div>
              )}
            </>
          )}

          {hideRemainder && (lockedBriefs.length > 0 || assembly || phase === 'streaming' || phase === 'done') && (
            <div className="relative overflow-hidden rounded-2xl border border-dashed border-slate-200">
              <div className="pointer-events-none select-none blur-[6px] opacity-60 p-3 space-y-3 max-h-56 overflow-hidden">
                {lockedBriefs.slice(0, 4).map((b) => (
                  <AgentBubble key={`locked-${b.slug}`} brief={b} />
                ))}
                {lockedBriefs.length === 0 && (
                  <div className="h-28 rounded-xl bg-white border border-slate-100" />
                )}
                <div className="rounded-xl bg-white border border-slate-100 p-4 h-24" />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/55 px-4 text-center">
                <Lock className="h-5 w-5 text-[#0052d9] mb-2" strokeWidth={2} />
                <p className="text-sm font-bold text-slate-900">
                  Remaining notes and download
                </p>
                <p className="text-xs text-slate-500 mt-1">Unlock Analyst to read the rest of this run.</p>
                <button type="button" onClick={() => setPaywallOpen(true)} className="btn-primary text-sm mt-3">
                  Unlock the rest
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
      <PaywallModal
        open={paywallOpen}
        remainingCount={Math.max(0, (seatTotal || briefs.length) - TEASER_BRIEF_COUNT)}
        onClose={closePaywall}
      />
    </>
  );
}

function PlanCard({
  agenda,
  onEdit,
  compact = false,
  canExpand = false,
  onExpand,
}: {
  agenda: DeskPlan;
  onEdit: () => void;
  compact?: boolean;
  canExpand?: boolean;
  onExpand?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 md:p-5">
      <div className="text-xs font-bold tracking-widest text-slate-400 mb-2">
        {compact ? 'REPORT STAFFING' : 'RUN SUMMARY'}
      </div>
      <h3 className="text-base font-extrabold text-slate-900">
        {agenda.ticker ? `${agenda.ticker} · ${agenda.intentLabel}` : agenda.intentLabel}
      </h3>
      <p className="text-sm text-slate-500 mt-1">
        {agenda.planName}: {agenda.seats.length} seats
        {agenda.deferredCount > 0 ? ` · ${agenda.deferredCount} more unlocked` : ''}
        {agenda.lockedCount > 0 ? ` · ${agenda.lockedCount} locked empty` : ''}
      </p>
      {!compact ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {agenda.seats.slice(0, 8).map((s) => {
            const m = getMasterBySlug(s.slug);
            return (
              <span
                key={s.slug}
                className="inline-flex items-center gap-1 pr-2 pl-0.5 py-0.5 rounded-full text-[11px] font-medium bg-white border border-slate-100"
              >
                {m && <MasterAvatar master={m} size="xxs" />}
                {s.nameEn}
              </span>
            );
          })}
          {agenda.seats.length > 8 && (
            <span className="text-[11px] text-slate-400 self-center">
              +{agenda.seats.length - 8} more
            </span>
          )}
        </div>
      ) : (
        <div className="mt-2 flex -space-x-1.5">
          {agenda.seats.slice(0, 8).map((s) => {
            const m = getMasterBySlug(s.slug);
            return m ? (
              <span key={s.slug} className="relative rounded-full ring-2 ring-white" title={s.nameEn}>
                <MasterAvatar master={m} size="xxs" />
              </span>
            ) : null;
          })}
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={onEdit} className="btn-secondary text-sm">
          <Pencil className="h-4 w-4" strokeWidth={2} />
          Ask again
        </button>
        {canExpand && onExpand ? (
          <button type="button" onClick={onExpand} className="btn-secondary text-sm">
            Expand to all {agenda.seats.length + agenda.deferredCount} unlocked masters
          </button>
        ) : null}
      </div>
    </div>
  );
}

function AgentBubble({ brief }: { brief: IndependentBrief }) {
  const master = getMasterBySlug(brief.slug);
  if (!master) return null;
  const chatty =
    brief.sourceLine?.toLowerCase().includes('news chat') ||
    brief.looksAt?.toLowerCase().includes('headline');

  return (
    <div className="flex items-start gap-2.5 animate-fade-in">
      <MasterAvatar master={master} size="xs" />
      <div className="flex-1 min-w-0 rounded-2xl rounded-bl-md bg-white border border-slate-100 p-3.5">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="text-sm font-bold text-slate-900 truncate">{brief.nameEn}</div>
          {brief.engine && brief.engine !== 'template' && (
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Agents61 AI</span>
          )}
          <span className={`ml-auto badge ${STANCE_STYLE[brief.stance]} capitalize`}>{brief.stance}</span>
        </div>
        {chatty ? (
          <>
            {brief.thesis ? (
              <p className="text-sm font-semibold text-slate-800 leading-relaxed mb-2">{brief.thesis}</p>
            ) : null}
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{brief.finding}</p>
            {brief.wouldChangeMind ? (
              <p className="text-[11px] text-slate-500 mt-2">
                I’d change my mind if: {brief.wouldChangeMind.replace(/^This seat flips if:\s*/i, '')}
              </p>
            ) : null}
          </>
        ) : (
          <>
            <p className="text-[11px] font-semibold text-slate-400 mb-1">{brief.looksAt}</p>
            {brief.thesis && (
              <p className="text-sm font-semibold text-slate-800 leading-relaxed mb-1">{brief.thesis}</p>
            )}
            {brief.why && <p className="text-xs text-slate-500 mb-2">{brief.why}</p>}
            <p className="text-sm text-slate-700 leading-relaxed">{brief.finding}</p>
            {brief.risks && <p className="text-[11px] text-slate-500 mt-2">Risks: {brief.risks}</p>}
            {brief.referenceNote && (
              <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                <span className="font-semibold text-slate-600">Referenced upstream: </span>
                {brief.referenceNote}
              </p>
            )}
            <p className="text-[11px] text-slate-400 mt-2">{brief.sourceLine}</p>
            {brief.packEvidence && <PackEvidenceBlock evidence={brief.packEvidence} />}
            <p className="text-[11px] text-slate-500 mt-1">
              <span className="font-semibold text-slate-600">Would change mind: </span>
              {brief.wouldChangeMind}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
