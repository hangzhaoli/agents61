'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUp,
  FileSpreadsheet,
  FileText,
  Loader2,
  Lock,
  Plus,
  Presentation,
  X,
} from 'lucide-react';
import MasterAvatar from '@/components/masters/MasterAvatar';
import PaywallModal from '@/components/workspace/PaywallModal';
import DeskThread, { type DeskResultPanel } from '@/components/workspace/DeskThread';
import DeskModuleSuggest, { type SuggestSelection } from '@/components/workspace/DeskModuleSuggest';
import {
  HOME_TABS,
  modulesForTab,
  type HomeModule,
  type HomeTabId,
} from '@/lib/workspace-home';
import { agentTaskById, parseAgentTaskId } from '@/lib/agent-tasks';
import { filterIdeaPresets, type IdeaPreset } from '@/lib/idea-presets';
import { HOT_NEWS_FALLBACK, type HotNewsItem } from '@/lib/hot-news';
import { isNewsChatMessage } from '@/lib/desk-news-chat';
import { MASTERS } from '@/lib/masters';
import { isUnlocked, type PlanId } from '@/lib/tiers';
import {
  ATTACH_ACCEPT,
  ATTACH_MAX_FILES,
  assertAttachable,
  formatAttachmentBrief,
  type AttachKind,
  type ParsedAttachment,
} from '@/lib/desk-attachment';

const ASK_INSPIRATIONS = [
  'Research AAPL as a ten-year hold',
  'Invert MSFT — what breaks the thesis?',
  'Research BTC as a crypto settlement asset — not a cash-flow equity',
  'News chat: Anthropic vs OpenAI — what can you underwrite from public news?',
  'No ticker — where is capital flowing this cycle?',
  'Write three kill-conditions for an NVDA AI infrastructure thesis',
] as const;

const QUICK_STARTS = [
  { label: 'Research AAPL', q: 'Research AAPL as a ten-year hold' },
  { label: 'Invert MSFT', q: 'Invert MSFT — what breaks the thesis?' },
  { label: 'Bitcoin on-chain', q: 'Research BTC as a crypto settlement asset — not a cash-flow equity' },
] as const;

type AgentTaskResult = {
  task: string;
  label: string;
  labelEn: string;
  ticker: string | null;
  model: string;
  content: string;
  disclaimer: string;
};

type ThreadRun = {
  key: number;
  question: string;
  panel: DeskResultPanel;
  seatCap: number | null;
  task: string | null;
};

export default function WorkspaceHome({
  plan,
  planName,
  trialLocked = false,
  skipPaywall = false,
  trialUsed = false,
}: {
  plan: PlanId;
  planName: string;
  trialLocked?: boolean;
  skipPaywall?: boolean;
  trialUsed?: boolean;
}) {
  const params = useSearchParams();
  const initialTask = parseAgentTaskId(params.get('task'));
  const initialAsk = (params.get('ask') ?? params.get('q') ?? '').trim().slice(0, 2000);
  const initialTab = params.get('tab');

  const [selection, setSelection] = useState<SuggestSelection>(() =>
    initialTask ? initialTask : 'home'
  );
  const [draft, setDraft] = useState(() =>
    initialAsk
      ? initialAsk
      : initialTask
        ? agentTaskById(initialTask)?.defaultPrompt ?? ''
        : ''
  );
  const [galleryTab, setGalleryTab] = useState<HomeTabId>(() =>
    initialTab === 'news' ? 'news' : initialTab === 'tools' ? 'tools' : 'ideas'
  );
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<ParsedAttachment[]>([]);
  const [attachBusy, setAttachBusy] = useState(false);
  const [newsItems, setNewsItems] = useState<HotNewsItem[]>(HOT_NEWS_FALLBACK);
  const [askFocused, setAskFocused] = useState(false);
  const [typeIdx, setTypeIdx] = useState(0);
  const [typeChar, setTypeChar] = useState(0);
  const [threadRun, setThreadRun] = useState<ThreadRun | null>(null);
  const [threadKey, setThreadKey] = useState(0);
  const [agentResult, setAgentResult] = useState<AgentTaskResult | null>(null);
  const [agentBusy, setAgentBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const autoRan = useRef(false);

  const wallMasters = useMemo(() => {
    const lit = MASTERS.filter((m) => isUnlocked(plan, m.slug));
    const dark = MASTERS.filter((m) => !isUnlocked(plan, m.slug));
    return [...lit, ...dark].slice(0, 16);
  }, [plan]);

  const ideaPresets = useMemo(() => filterIdeaPresets('', 'all'), []);
  const toolModules = useMemo(() => modulesForTab('tools'), []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/desk/hot-news', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { items?: HotNewsItem[] };
        if (!cancelled && data.items?.length) setNewsItems(data.items);
      } catch {
        /* curated fallback */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const showTypewriter = !draft.trim() && !askFocused && !attachments.length;

  useEffect(() => {
    if (!showTypewriter) return;
    const phrase = ASK_INSPIRATIONS[typeIdx];
    const tick = window.setInterval(() => {
      setTypeChar((c) => {
        if (c >= phrase.length) {
          window.setTimeout(() => {
            setTypeIdx((i) => (i + 1) % ASK_INSPIRATIONS.length);
            setTypeChar(0);
          }, 2200);
          return c;
        }
        return c + 1;
      });
    }, 38);
    return () => window.clearInterval(tick);
  }, [showTypewriter, typeIdx]);

  const typewriterText = ASK_INSPIRATIONS[typeIdx].slice(0, typeChar);

  const runAgentTask = useCallback(
    async (taskId: SuggestSelection, message: string) => {
      if (taskId === 'home') return;
      if (trialLocked) {
        setPaywallOpen(true);
        return;
      }
      setAgentResult(null);
      setThreadRun(null);
      setError(null);
      setAgentBusy(true);
      try {
        const res = await fetch('/api/desk/agent-task', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ task: taskId, message }),
        });
        const data = (await res.json()) as AgentTaskResult & { error?: string };
        if (!res.ok) {
          setError(data.error || 'Agent task failed.');
          return;
        }
        setAgentResult(data);
      } catch {
        setError('Network error — try again.');
      } finally {
        setAgentBusy(false);
      }
    },
    [trialLocked]
  );

  const startThread = useCallback(
    (raw: string) => {
      const full = formatAttachmentBrief(
        raw,
        attachments.map((a) => ({ name: a.name, kind: a.kind, text: a.text }))
      ).trim();
      if (!full) return;
      if (trialLocked) {
        setPaywallOpen(true);
        return;
      }
      setAgentResult(null);
      const chat = isNewsChatMessage(full);
      const panel: DeskResultPanel = chat ? 'chat' : 'auto';
      const seatCap = chat ? 3 : null;
      setThreadKey((k) => {
        const next = k + 1;
        setThreadRun({
          key: next,
          question: full,
          panel,
          seatCap,
          task: null,
        });
        return next;
      });
    },
    [attachments, trialLocked]
  );

  const researchOnAgentDraft = useCallback(() => {
    if (!agentResult) return;
    const brief = `${agentResult.labelEn}${
      agentResult.ticker ? ` for ${agentResult.ticker}` : ''
    }: challenge and stress-test this draft.\n\n${agentResult.content.slice(0, 1400)}`;
    startThread(brief);
  }, [agentResult, startThread]);

  useEffect(() => {
    if (autoRan.current || trialLocked) return;
    const task = parseAgentTaskId(params.get('task'));
    const ask = (params.get('ask') ?? params.get('q') ?? '').trim();
    if (task && ask) {
      autoRan.current = true;
      setSelection(task);
      void runAgentTask(task, ask);
      return;
    }
    if (task && !ask) {
      autoRan.current = true;
      setSelection(task);
      const prompt = agentTaskById(task)?.defaultPrompt ?? '';
      void runAgentTask(task, prompt);
      return;
    }
    if (ask) {
      autoRan.current = true;
      startThread(ask);
    }
  }, [params, runAgentTask, startThread, trialLocked]);

  function removeAttachment(name: string) {
    setAttachments((prev) => prev.filter((a) => a.name !== name));
  }

  async function onPickFiles(list: FileList | null) {
    if (!list?.length) return;
    setError(null);
    const room = ATTACH_MAX_FILES - attachments.length;
    if (room <= 0) {
      setError(`Max ${ATTACH_MAX_FILES} files — remove one first.`);
      return;
    }
    const incoming = [...list].slice(0, room);
    for (const f of incoming) {
      const bad = assertAttachable(f);
      if (bad) {
        setError(`${f.name}: ${bad}`);
        return;
      }
    }
    setAttachBusy(true);
    try {
      const body = new FormData();
      for (const f of incoming) body.append('files', f);
      const res = await fetch('/api/desk/parse-attachment', { method: 'POST', body });
      const data = (await res.json()) as { files?: ParsedAttachment[]; error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not read attachment.');
        return;
      }
      const next = data.files ?? [];
      setAttachments((prev) => {
        const names = new Set(prev.map((p) => p.name));
        return [...prev, ...next.filter((f) => !names.has(f.name))].slice(0, ATTACH_MAX_FILES);
      });
    } catch {
      setError('Upload failed — try again.');
    } finally {
      setAttachBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  function messageForSend(): string {
    const raw = draft.trim();
    if (raw) return raw;
    if (selection !== 'home') {
      const task = agentTaskById(selection);
      return task?.defaultPrompt ?? '';
    }
    return '';
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (attachBusy || agentBusy) return;
    const msg = messageForSend();
    if (!msg && !attachments.length) return;
    if (selection !== 'home') {
      void runAgentTask(selection, formatAttachmentBrief(msg, attachments.map((a) => ({ name: a.name, kind: a.kind, text: a.text }))));
      return;
    }
    startThread(msg || draft);
  }

  function fillAndFocus(text: string) {
    setDraft(text);
    setSelection('home');
  }

  function openFromPreset(prompt: string, chat?: boolean) {
    if (chat || isNewsChatMessage(prompt)) {
      setDraft(prompt);
      setSelection('home');
      startThread(prompt);
      return;
    }
    fillAndFocus(prompt);
    startThread(prompt);
  }

  function onSuggestSelect(next: SuggestSelection) {
    setSelection(next);
    if (next !== 'home' && !draft.trim()) {
      const task = agentTaskById(next);
      if (task) setDraft(task.defaultPrompt);
    }
  }

  return (
    <div className="workspace-home-clico">
      <header className="workspace-home-hero">
        <p className="text-xs font-semibold text-slate-500 mb-3">
          <span>{planName}</span>
          <span className="mx-1.5">·</span>
          <Link href="/pricing" className="text-[#0052d9] hover:underline font-bold">
            Upgrade
          </Link>
        </p>
        <h1 className="workspace-home-title">
          61 investing masters — make more money through research
        </h1>
        <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
          Dig the logic with 61 masters · Agents61 AI for specialist jobs · never a buy button.
        </p>
      </header>

      <div className="workspace-home-ask-stage">
        <DeskModuleSuggest active={selection} onSelect={onSuggestSelect} />

        <form id="workspace-home-ask" onSubmit={onSubmit} className="workspace-home-ask">
          <div className="relative">
            {showTypewriter && (
              <div
                className="pointer-events-none absolute inset-0 z-[1] px-0 pt-0.5 text-[1.12rem] leading-[1.5] workspace-home-textarea-typing"
                aria-hidden
              >
                {typewriterText}
              </div>
            )}
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onFocus={() => setAskFocused(true)}
              onBlur={() => setAskFocused(false)}
              placeholder="AAPL · Invert MSFT · or ask a question"
              rows={3}
              className="workspace-home-textarea relative z-[2]"
              aria-label="Ask a question"
              disabled={attachBusy || agentBusy}
            />
          </div>

          {attachments.length > 0 && (
            <div className="workspace-home-attach-list" aria-label="Attached materials">
              {attachments.map((a) => (
                <span key={a.name} className="workspace-home-attach-chip">
                  <AttachIcon kind={a.kind} />
                  <span className="workspace-home-attach-name" title={a.name}>
                    {a.name}
                  </span>
                  <button
                    type="button"
                    className="workspace-home-attach-x"
                    aria-label={`Remove ${a.name}`}
                    onClick={() => removeAttachment(a.name)}
                  >
                    <X className="h-3 w-3" strokeWidth={2.5} />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="workspace-home-ask-bar">
            <div className="flex items-center gap-2 text-slate-500 min-w-0">
              <input
                ref={fileInputRef}
                type="file"
                accept={ATTACH_ACCEPT}
                multiple
                className="sr-only"
                onChange={(e) => void onPickFiles(e.target.files)}
              />
              <button
                type="button"
                className="workspace-home-ask-plus"
                aria-label="Attach Excel, PDF, or PPTX"
                title="Attach Excel / PDF / PPTX"
                disabled={attachBusy || attachments.length >= ATTACH_MAX_FILES || agentBusy}
                onClick={() => fileInputRef.current?.click()}
              >
                {attachBusy ? (
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={2} />
                )}
              </button>
              <span className="text-xs font-medium truncate">
                {attachBusy
                  ? 'Reading file…'
                  : attachments.length
                    ? `${attachments.length} attached`
                    : 'Excel · PDF · PPTX'}
              </span>
            </div>
            <button
              type="submit"
              disabled={
                attachBusy ||
                agentBusy ||
                (!messageForSend().trim() && !attachments.length)
              }
              className="workspace-home-send-circle"
              aria-label="Send"
            >
              {agentBusy ? (
                <Loader2 className="h-5 w-5 animate-spin" strokeWidth={2.5} />
              ) : (
                <ArrowUp className="h-5 w-5" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </form>
      </div>

      {error ? <p className="mt-2 text-center text-xs text-red-600">{error}</p> : null}

      <div className="workspace-home-pills mt-4">
        {QUICK_STARTS.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => openFromPreset(item.q)}
            className="workspace-home-pill"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="workspace-home-master-wall">
        <div className="workspace-home-master-wall-meta">
          <p>Unlocked masters light first · hover for names</p>
          <Link href="/61-investing-masters" className="workspace-home-master-wall-link">
            All 61 →
          </Link>
        </div>
        <div className="workspace-home-master-faces">
          {wallMasters.map((m) => {
            const on = isUnlocked(plan, m.slug);
            return (
              <span
                key={m.slug}
                title={m.nameEn}
                className={`workspace-home-master-face ${on ? '' : 'workspace-home-master-face-locked'}`}
              >
                <MasterAvatar master={m} size="xs" />
                {!on && (
                  <span className="workspace-home-master-face-lock" aria-hidden>
                    <Lock className="h-2.5 w-2.5" strokeWidth={2.5} />
                  </span>
                )}
              </span>
            );
          })}
        </div>
      </div>

      {agentResult && (
        <AgentResultCard
          result={agentResult}
          busy={agentBusy}
          onResearch={researchOnAgentDraft}
        />
      )}

      {threadRun && (
        <div className="workspace-home-inline-desk mt-6">
          <DeskThread
            key={threadRun.key}
            plan={plan}
            skipPaywall={skipPaywall}
            trialUsed={trialUsed}
            initialQuestion={threadRun.question}
            embedded
            panel={threadRun.panel}
            seatCap={threadRun.seatCap}
            task={threadRun.task}
          />
        </div>
      )}

      {trialLocked && (
        <div className="mt-5 rounded-xl border border-[#0052d9]/25 bg-blue-50/55 p-4 flex flex-wrap items-center justify-between gap-3 max-w-2xl mx-auto">
          <div className="flex items-start gap-2.5 min-w-0">
            <Lock className="h-4 w-4 text-[#0052d9] shrink-0 mt-0.5" strokeWidth={2.2} />
            <div>
              <div className="text-sm font-bold text-slate-900">Free sample run used</div>
              <p className="text-xs text-slate-600 mt-0.5">
                Upgrade to Analyst to ask again — tickers, comps, DCF, and master pods.
              </p>
            </div>
          </div>
          <button type="button" onClick={() => setPaywallOpen(true)} className="btn-primary text-xs shrink-0">
            Unlock Analyst
          </button>
        </div>
      )}

      <section className="workspace-home-gallery" aria-label="Research gallery">
        <div className="workspace-home-tabs" role="tablist">
          {HOME_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={galleryTab === tab.id}
              onClick={() => setGalleryTab(tab.id)}
              className={`workspace-home-tab ${galleryTab === tab.id ? 'workspace-home-tab-on' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {galleryTab === 'ideas' && (
          <div className="workspace-idea-grid">
            {ideaPresets.slice(0, 12).map((p: IdeaPreset) => (
              <button
                key={p.id}
                type="button"
                onClick={() => openFromPreset(p.prompt)}
                className="workspace-idea-card"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 leading-snug text-left">
                    {p.title}
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-0.5 text-xs font-semibold text-[#0052d9]">
                    Ask
                    <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5 text-left">{p.blurb}</p>
              </button>
            ))}
          </div>
        )}

        {galleryTab === 'news' && (
          <div className="workspace-idea-grid">
            {newsItems.slice(0, 8).map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => openFromPreset(n.prompt, true)}
                className="workspace-idea-card"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 leading-snug text-left">
                    {n.title}
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-0.5 text-xs font-semibold text-[#0052d9]">
                    Ask
                    <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5 text-left">{n.blurb}</p>
              </button>
            ))}
          </div>
        )}

        {galleryTab === 'tools' && (
          <div className="workspace-home-cards">
            {toolModules.map((mod) => (
              <ToolCard key={mod.id} mod={mod} />
            ))}
          </div>
        )}
      </section>

      <PaywallModal open={paywallOpen} remainingCount={0} onClose={() => setPaywallOpen(false)} />
    </div>
  );
}

function AgentResultCard({
  result,
  busy,
  onResearch,
}: {
  result: AgentTaskResult;
  busy: boolean;
  onResearch: () => void;
}) {
  return (
    <div className="workspace-agent-result">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#0052d9]">
            Agents61 AI · {result.label}
          </p>
          {result.ticker ? (
            <p className="text-xs text-slate-500 mt-0.5">Ticker · {result.ticker}</p>
          ) : null}
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={onResearch}
          className="text-xs font-bold text-[#0052d9] hover:underline"
        >
          Research on this →
        </button>
      </div>
      <pre className="workspace-agent-result-body">{result.content}</pre>
      <p className="mt-2 text-[11px] text-slate-400">
        {result.disclaimer} · {result.model}
      </p>
    </div>
  );
}

function ToolCard({ mod }: { mod: HomeModule }) {
  const href =
    mod.href ?? (mod.entry === 'home' ? '/dashboard' : `/dashboard?entry=${mod.entry}`);
  return (
    <Link href={href} className="workspace-home-card">
      <div className="workspace-home-card-face relative">
        <Image
          src={mod.image}
          alt=""
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="workspace-home-card-scrim" />
        <div className="workspace-home-card-face-body">
          <div className="workspace-home-card-face-text">{mod.face}</div>
          <p className="text-[11px] font-semibold text-white/85 mt-1">{mod.agentLine}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {mod.agents.slice(0, 3).map((slug) => {
              const m = MASTERS.find((x) => x.slug === slug);
              return m ? (
                <span key={slug} className="inline-flex rounded-full ring-2 ring-white/30">
                  <MasterAvatar master={m} size="xxs" />
                </span>
              ) : null;
            })}
          </div>
        </div>
      </div>
      <div className="workspace-home-card-meta">
        <div className="text-sm font-bold text-slate-900">{mod.cardTitle}</div>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{mod.blurb}</p>
      </div>
    </Link>
  );
}

function AttachIcon({ kind }: { kind: AttachKind }) {
  if (kind === 'excel' || kind === 'csv') {
    return <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={2} />;
  }
  if (kind === 'pptx') {
    return <Presentation className="h-3.5 w-3.5 shrink-0 text-amber-600" strokeWidth={2} />;
  }
  return <FileText className="h-3.5 w-3.5 shrink-0 text-[#0052d9]" strokeWidth={2} />;
}