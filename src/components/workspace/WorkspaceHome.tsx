'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Briefcase,
  FileSpreadsheet,
  FileText,
  Loader2,
  Lock,
  Plus,
  Presentation,
  Search,
  X,
} from 'lucide-react';
import HomeFinanceDemos from '@/components/workspace/HomeFinanceDemos';
import PaywallModal from '@/components/workspace/PaywallModal';
import type { SuggestSelection } from '@/components/workspace/DeskModuleSuggest';
import DeskThread, { type DeskResultPanel } from '@/components/workspace/DeskThread';
import MasterAvatar from '@/components/masters/MasterAvatar';
import { getMasterBySlug, MASTERS } from '@/lib/masters';
import {
  agentTaskById,
  parseAgentTaskId,
  type AgentTaskId,
} from '@/lib/agent-tasks';
import { assignDeskTask } from '@/lib/desk-harness';
import { DESK_SKILLS, isLifeTask, masterSlugFromText, type DeskSkill } from '@/lib/desk-skills';
import {
  filterIdeaPresets,
  type IdeaKindFilter,
  type IdeaPreset,
} from '@/lib/idea-presets';
import { HOT_NEWS_FALLBACK, type HotNewsItem } from '@/lib/hot-news';
import { isNewsChatMessage } from '@/lib/desk-news-chat';
import { persistTrialUsed, readTrialUsed } from '@/lib/desk-trial';
import {
  HOME_TABS,
  modulesForTab,
  type HomeModule,
  type HomeTabId,
} from '@/lib/workspace-home';
import { isUnlocked, type PlanId } from '@/lib/tiers';
import {
  ATTACH_ACCEPT,
  ATTACH_MAX_FILES,
  assertAttachable,
  formatAttachmentBrief,
  type AttachKind,
  type ParsedAttachment,
} from '@/lib/desk-attachment';

const QUICK = [
  { label: 'Research AAPL', q: 'Research AAPL' },
  { label: 'Invert MSFT', q: 'Invert MSFT' },
  { label: 'Bitcoin on-chain', q: 'Research BTC as a crypto settlement asset' },
] as const;

/** Idle typewriter prompts — English only, cycles until user types */
const ASK_INSPIRATIONS = [
  'Research AAPL as a ten-year compounder — what would falsify it?',
  'Invert the consensus AI trade. Write kill conditions only.',
  'Compare NVDA and AVGO on owner earnings, not narrative.',
  'Where is capital flowing this cycle — themes first, names as examples?',
  'Quality compounders vs scarce growth — how should the desk choose?',
  'Research BTC as a settlement asset — on-chain risks on the page.',
] as const;

type TaskResult = {
  task: AgentTaskId;
  label: string;
  labelEn: string;
  ticker: string | null;
  model: string;
  content: string;
  disclaimer: string;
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
  const askParam = (params.get('ask') ?? '').trim().slice(0, 2000);
  const tabParam = params.get('tab');
  const [draft, setDraft] = useState(() =>
    askParam || (initialTask ? agentTaskById(initialTask)?.defaultPrompt ?? '' : '')
  );
  const [selection, setSelection] = useState<SuggestSelection>(initialTask ?? 'home');
  const [tab, setTab] = useState<HomeTabId>(() =>
    tabParam === 'news' || tabParam === 'tools' ? tabParam : 'ideas'
  );
  const [ideaQuery, setIdeaQuery] = useState('');
  const [ideaKind, setIdeaKind] = useState<IdeaKindFilter>('all');
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [skillTask, setSkillTask] = useState<AgentTaskId | null>(initialTask);
  const [skillMaster, setSkillMaster] = useState('warren-buffett');
  const [runTask, setRunTask] = useState<AgentTaskId | null>(initialTask);
  const [runMaster, setRunMaster] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TaskResult | null>(null);
  const [mastersQ, setMastersQ] = useState<string | null>(null);
  const [askTouched, setAskTouched] = useState(() => Boolean(initialTask || askParam));
  const [typingDemo, setTypingDemo] = useState(false);
  const [attachments, setAttachments] = useState<ParsedAttachment[]>([]);
  const [attachBusy, setAttachBusy] = useState(false);
  const [resultPanel, setResultPanel] = useState<DeskResultPanel>('auto');
  const [newsItems, setNewsItems] = useState<HotNewsItem[]>(HOT_NEWS_FALLBACK);
  const [newsQuery, setNewsQuery] = useState('');
  const typingRef = useRef({ index: 0, cancelled: false });

  useEffect(() => {
    if (!askParam) return;
    typingRef.current.cancelled = true;
    setAskTouched(true);
    setTypingDemo(false);
    setSelection('home');
    setDraft(askParam);
  }, [askParam]);

  useEffect(() => {
    if (!initialTask) return;
    typingRef.current.cancelled = true;
    setAskTouched(true);
    setTypingDemo(false);
    setSelection(initialTask);
    setDraft(agentTaskById(initialTask)?.defaultPrompt ?? '');
  }, [initialTask]);

  useEffect(() => {
    if (tabParam !== 'news' && tabParam !== 'tools' && tabParam !== 'ideas') return;
    setTab(tabParam);
  }, [tabParam]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cards = modulesForTab(tab);
  const ideaPresets = useMemo(
    () => filterIdeaPresets(ideaQuery, ideaKind),
    [ideaQuery, ideaKind]
  );
  const filteredNews = useMemo(() => {
    const q = newsQuery.trim().toLowerCase();
    if (!q) return newsItems;
    return newsItems.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.blurb.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [newsItems, newsQuery]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/desk/hot-news', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { items?: HotNewsItem[] };
        if (cancelled || !data.items?.length) return;
        setNewsItems(data.items);
      } catch {
        /* curated fallback already set */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  const activeTask = selection === 'home' ? null : agentTaskById(selection);
  const [hoveredMaster, setHoveredMaster] = useState<string | null>(null);
  const faceRoster = useMemo(() => {
    const open = MASTERS.filter((m) => isUnlocked(plan, m.slug));
    const closed = MASTERS.filter((m) => !isUnlocked(plan, m.slug));
    return [...open, ...closed].slice(0, 16);
  }, [plan]);
  const litCount = faceRoster.filter((m) => isUnlocked(plan, m.slug)).length;
  const hovered = hoveredMaster
    ? faceRoster.find((m) => m.slug === hoveredMaster) ?? null
    : null;

  useEffect(() => {
    if (askTouched || selection !== 'home' || running || mastersQ || activeTask) {
      setTypingDemo(false);
      return;
    }

    typingRef.current.cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, ms);
      });

    async function loop() {
      setTypingDemo(true);
      while (!typingRef.current.cancelled) {
        const full = ASK_INSPIRATIONS[typingRef.current.index % ASK_INSPIRATIONS.length];
        typingRef.current.index += 1;
        for (let i = 0; i <= full.length; i += 1) {
          if (typingRef.current.cancelled) return;
          setDraft(full.slice(0, i));
          await sleep(i === 0 ? 420 : 28 + (i % 5) * 4);
        }
        await sleep(1600);
        for (let i = full.length; i >= 0; i -= 1) {
          if (typingRef.current.cancelled) return;
          setDraft(full.slice(0, i));
          await sleep(14);
        }
        await sleep(500);
      }
    }

    void loop();
    return () => {
      typingRef.current.cancelled = true;
      if (timer) clearTimeout(timer);
      setTypingDemo(false);
    };
  }, [askTouched, selection, running, mastersQ, activeTask]);

  function stopTypingDemo(nextDraft = '') {
    if (!askTouched || typingDemo) {
      typingRef.current.cancelled = true;
      setAskTouched(true);
      setTypingDemo(false);
      setDraft(nextDraft);
    }
  }

  function stagePrompt(prompt: string) {
    typingRef.current.cancelled = true;
    setAskTouched(true);
    setTypingDemo(false);
    setSelection('home');
    setMastersQ(null);
    setDraft(prompt);
    setResult(null);
    setError(null);
  }

  function useDemoPrompt(prompt: string) {
    typingRef.current.cancelled = true;
    setAskTouched(true);
    setTypingDemo(false);
    setSelection('home');
    setResultPanel('report');
    setDraft(prompt);
    setResult(null);
    setError(null);
    if (typeof document !== 'undefined') {
      document.getElementById('workspace-home-ask')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function useIdeaPreset(preset: IdeaPreset) {
    typingRef.current.cancelled = true;
    setAskTouched(true);
    setTypingDemo(false);
    setSelection('home');
    setResultPanel('report');
    setDraft(preset.prompt);
    setResult(null);
    setError(null);
    if (typeof document !== 'undefined') {
      document.getElementById('workspace-home-ask')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /** News module — 3 masters comment in chat style */
  function runNewsComment(item: HotNewsItem) {
    typingRef.current.cancelled = true;
    setAskTouched(true);
    setTypingDemo(false);
    setSelection('home');
    setDraft(item.prompt);
    setResult(null);
    setError(null);
    setResultPanel('chat');
    if (typeof document !== 'undefined') {
      document.getElementById('workspace-home-ask')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    goMasters(item.prompt, { panel: 'chat' });
  }

  function clearTask() {
    setSelection('home');
    setResult(null);
    setError(null);
    setAskTouched(false);
    setDraft('');
  }

  function removeAttachment(name: string) {
    setAttachments((prev) => prev.filter((a) => a.name !== name));
  }

  async function onPickFiles(list: FileList | null) {
    if (!list?.length) return;
    stopTypingDemo(draft);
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

  function buildAskMessage(raw: string) {
    return formatAttachmentBrief(
      raw,
      attachments.map((a) => ({ name: a.name, kind: a.kind, text: a.text }))
    );
  }

  async function runAgentTask(taskId: AgentTaskId, message: string) {
    setRunning(true);
    setError(null);
    try {
      const res = await fetch('/api/desk/agent-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: taskId, message }),
      });
      const data = (await res.json()) as TaskResult & {
        error?: string;
        code?: string;
      };
      if (res.status === 403 || data.code === 'trial_used') {
        setPaywallOpen(true);
        return;
      }
      if (!res.ok) {
        setError(data.error || 'Agent task failed.');
        return;
      }
      if (!skipPaywall) persistTrialUsed();
      setResult({
        task: data.task,
        label: data.label,
        labelEn: data.labelEn,
        ticker: data.ticker,
        model: data.model,
        content: data.content,
        disclaimer: data.disclaimer,
      });
    } catch {
      setError('Network error — try again.');
    } finally {
      setRunning(false);
    }
  }

  function goMasters(raw: string, opts?: { panel?: DeskResultPanel }) {
    if (typingDemo) return;
    const full = buildAskMessage(raw);
    if (!full.trim()) return;
    if (trialLocked || (!skipPaywall && readTrialUsed())) {
      setDraft(raw.trim());
      setPaywallOpen(true);
      return;
    }
    const nextPanel =
      opts?.panel ??
      (attachments.length || /\bResearch\b|\bDCF\b|\bcomps\b/i.test(raw)
        ? 'report'
        : isNewsChatMessage(raw)
          ? 'chat'
          : 'report');
    setResultPanel(nextPanel);
    setResult(null);
    const assigned = assignDeskTask(raw, skillTask);
    setRunTask(assigned?.id ?? null);
    setRunMaster(
      isLifeTask(assigned?.id) ? masterSlugFromText(raw) || skillMaster : null
    );
    setMastersQ(full);
  }

  function pickSkill(skill: DeskSkill) {
    stopTypingDemo('');
    setSkillTask(skill.task);
    setSelection('home');
    setDraft(skill.template);
    setSkillsOpen(Boolean(skill.life));
    setAskTouched(true);
  }

  function onLifeMaster(slug: string) {
    setSkillMaster(slug);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (typingDemo) {
      stopTypingDemo('');
      return;
    }
    if (attachBusy) return;
    const q = draft.trim();
    if (selection === 'home') {
      if (!q && !attachments.length) return;
      goMasters(q, {
        panel:
          attachments.length || /^Research\b/i.test(q)
            ? 'report'
            : isNewsChatMessage(q)
              ? 'chat'
              : 'report',
      });
      return;
    }
    if (trialLocked || (!skipPaywall && readTrialUsed())) {
      setPaywallOpen(true);
      return;
    }
    setMastersQ(null);
    setResultPanel('report');
    void runAgentTask(selection, buildAskMessage(q || activeTask?.defaultPrompt || ''));
  }

  const ctxLabel = activeTask?.label ?? 'Home';

  return (
    <div className="workspace-home-clico">
      <div className="workspace-home-hero">
        <p className="text-xs font-semibold text-slate-500 mb-3">
          {planName}
          {' · '}
          <Link href="/pricing" className="text-[#0052d9] hover:underline">
            Upgrade
          </Link>
        </p>
        <h1 className="workspace-home-title">
          What do you want to ask or solve today? We&apos;ll put the right master on it.
        </h1>
        <p className="mt-3 text-sm md:text-base text-slate-700 max-w-lg mx-auto leading-relaxed">
          Tell us the need — agents pick the right masters to answer, research, or get it done.
        </p>
        {!skipPaywall && !trialUsed ? (
          <p className="mt-2 text-sm font-medium text-[#0052d9] max-w-lg mx-auto leading-relaxed">
            One free task on this desk. Send once — you get the full note. The next one needs Analyst.
          </p>
        ) : null}

        <div className="workspace-home-ask-stage">
          <div className="workspace-home-ask">
          <form id="workspace-home-ask" onSubmit={onSubmit}>
            {selection !== 'home' ? (
              <div className="workspace-home-ctx-row">
                <span className="workspace-home-ctx-chip">
                  <Briefcase className="h-3.5 w-3.5" strokeWidth={2.25} />
                  {ctxLabel}
                  <button
                    type="button"
                    className="workspace-home-ctx-x"
                    aria-label="Back to Home"
                    onClick={clearTask}
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </button>
                </span>
              </div>
            ) : null}

            <textarea
              value={draft}
              onChange={(e) => {
                if (typingDemo || !askTouched) {
                  stopTypingDemo(e.target.value);
                  return;
                }
                setDraft(e.target.value);
              }}
              onFocus={() => {
                if (typingDemo) stopTypingDemo('');
              }}
              onKeyDown={(e) => {
                if (typingDemo) {
                  e.preventDefault();
                  if (e.key === 'Enter') {
                    stopTypingDemo('');
                    return;
                  }
                  if (e.key === 'Backspace' || e.key === 'Delete') {
                    stopTypingDemo('');
                    return;
                  }
                  if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
                    stopTypingDemo(e.key);
                  } else {
                    stopTypingDemo('');
                  }
                  return;
                }
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  onSubmit(e as unknown as FormEvent);
                }
              }}
              rows={4}
              placeholder={
                activeTask
                  ? activeTask.placeholder
                  : typingDemo
                    ? ''
                    : attachments.length
                      ? 'Add a question about these materials… or Send to analyze'
                      : 'Ask your masters… AAPL, Invert MSFT, or attach Excel / PDF / PPTX'
              }
              className={`workspace-home-textarea ${typingDemo ? 'workspace-home-textarea-typing' : ''}`}
              aria-label={activeTask ? activeTask.labelEn : 'Research question'}
              autoFocus
              disabled={running || attachBusy}
            />

            {mastersQ ? (
              <div className="workspace-home-inline-desk">
                <DeskThread
                  key={`${mastersQ.slice(0, 80)}:${resultPanel}:${runTask ?? ''}:${runMaster ?? ''}`}
                  plan={plan}
                  skipPaywall={skipPaywall}
                  trialUsed={trialUsed}
                  initialQuestion={mastersQ}
                  embedded
                  task={runTask}
                  master={runMaster}
                  panel={resultPanel}
                  seatCap={resultPanel === 'chat' ? 3 : null}
                />
              </div>
            ) : null}

            {attachments.length ? (
              <div className="workspace-home-attach-list" aria-label="Attached materials">
                {attachments.map((a) => (
                  <span key={a.name} className="workspace-home-attach-chip">
                    <AttachIcon kind={a.kind} />
                    <span className="workspace-home-attach-name" title={a.name}>
                      {a.name}
                    </span>
                    {a.truncated ? (
                      <span className="workspace-home-attach-flag">trimmed</span>
                    ) : null}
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
            ) : null}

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
                  className={`home-skills-toggle ${skillsOpen ? 'home-skills-toggle-on' : ''}`}
                  aria-label="Skills"
                  aria-expanded={skillsOpen}
                  title="Skills"
                  disabled={running}
                  onClick={() => {
                    stopTypingDemo(draft);
                    setSkillsOpen((open) => !open);
                  }}
                >
                  Skills
                </button>
                <button
                  type="button"
                  className="workspace-home-ask-plus"
                  aria-label="Attach Excel, PDF, or PPTX"
                  title="Attach Excel / PDF / PPTX"
                  disabled={running || attachBusy || attachments.length >= ATTACH_MAX_FILES}
                  onClick={() => {
                    stopTypingDemo(draft);
                    fileInputRef.current?.click();
                  }}
                >
                  {attachBusy ? (
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                  ) : (
                    <Plus className="h-4 w-4" strokeWidth={2} />
                  )}
                </button>
                {skillTask && isLifeTask(skillTask) && !skillsOpen ? (
                  <select
                    className="home-master-pick"
                    aria-label="Which master answers"
                    value={skillMaster}
                    disabled={running}
                    onChange={(e) => onLifeMaster(e.target.value)}
                  >
                    {MASTERS.map((master) => (
                      <option key={master.slug} value={master.slug}>
                        {master.nameEn}
                      </option>
                    ))}
                  </select>
                ) : null}
                <span className="text-xs hidden sm:inline font-medium truncate">
                  {attachBusy
                    ? 'Reading materials…'
                    : skillTask && isLifeTask(skillTask)
                      ? `${getMasterBySlug(skillMaster)?.nameEn ?? 'Master'} speaks · say it in your words, then Send`
                      : skillTask
                        ? `${agentTaskById(skillTask)?.labelEn ?? 'Skill'} · replace the brackets, then Send`
                        : attachments.length
                          ? `${attachments.length} file${attachments.length > 1 ? 's' : ''} · masters will analyze`
                          : 'Skills · or Send'}
                </span>
              </div>
              <button
                type="submit"
                disabled={
                  running ||
                  attachBusy ||
                  typingDemo ||
                  (selection === 'home' && !draft.trim() && !attachments.length)
                }
                className="workspace-home-send"
              >
                {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2.5} /> : null}
                Send
              </button>
            </div>
            {skillsOpen ? (
              <>
                <div className="home-skills-life">
                  <div className="home-skills-life-head">
                    <span className="home-skills-kicker">Ask one master</span>
                    <select
                      className="home-master-pick"
                      aria-label="Which master answers"
                      value={skillMaster}
                      disabled={running}
                      onChange={(e) => onLifeMaster(e.target.value)}
                    >
                      {MASTERS.map((master) => (
                        <option key={master.slug} value={master.slug}>
                          {master.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="home-skills-life-cards" role="listbox" aria-label="Ask one master">
                    {DESK_SKILLS.filter((skill) => skill.life).map((skill) => (
                      <button
                        key={skill.id}
                        type="button"
                        role="option"
                        className={`home-skills-card ${skillTask === skill.task ? 'home-skills-card-on' : ''}`}
                        onClick={() => pickSkill(skill)}
                      >
                        <span className="home-skills-name">{skill.name}</span>
                        <span className="home-skills-job">{skill.job}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="home-skills-finance-label">
                  <span className="home-skills-kicker">Finance</span>
                </div>
                <div className="home-skills" role="listbox" aria-label="Finance skills">
                  {DESK_SKILLS.filter((skill) => !skill.life).map((skill) => (
                    <button
                      key={skill.id}
                      type="button"
                      role="option"
                      className={`home-skills-card ${skillTask === skill.task ? 'home-skills-card-on' : ''}`}
                      onClick={() => pickSkill(skill)}
                    >
                      <span className="home-skills-name">{skill.name}</span>
                      <span className="home-skills-job">{skill.job}</span>
                    </button>
                  ))}
                </div>
              </>
            ) : null}
          </form>

          {result ? (
            <div className="workspace-agent-result">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Agent result{result.ticker ? ` · ${result.ticker}` : ''}
                  </div>
                  <div className="text-sm font-bold text-slate-900">{result.label}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn-secondary text-xs"
                    onClick={() =>
                      goMasters(
                        `${result.labelEn}${result.ticker ? ` for ${result.ticker}` : ''}: review this agent draft and write isolated notes.\n\n${result.content.slice(0, 1200)}`
                      )
                    }
                  >
                    Research on this
                  </button>
                  <button
                    type="button"
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                    onClick={() => setResult(null)}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
              <pre className="workspace-agent-result-body">{result.content}</pre>
              <p className="mt-3 text-[11px] text-slate-400">
                {result.disclaimer} · model {result.model}
              </p>
            </div>
          ) : null}
          </div>
        </div>

        <HomeFinanceDemos onTry={useDemoPrompt} onPrompt={stagePrompt} />

        <p className="mt-4 text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
          61 of history&apos;s sharpest investing minds, alive in AI — built to help you make more
          money in the financial markets.
        </p>

        <div className="workspace-home-master-wall">
          <div className="workspace-home-master-wall-meta">
            <p>
              {hovered
                ? `${hovered.nameEn} · ${hovered.role}`
                : `${litCount} masters lit — their frameworks write on Send`}
            </p>
            <Link href="/masters" className="workspace-home-master-wall-link">
              All 61 →
            </Link>
          </div>
          <div className="workspace-home-master-faces" aria-label="Investment masters on this desk">
            {faceRoster.map((m) => {
              const on = isUnlocked(plan, m.slug);
              return (
                <Link
                  key={m.slug}
                  href={`/masters/${m.slug}`}
                  onMouseEnter={() => setHoveredMaster(m.slug)}
                  onMouseLeave={() => setHoveredMaster(null)}
                  className={`workspace-home-master-face ${on ? '' : 'workspace-home-master-face-locked'} ${hoveredMaster === m.slug ? 'workspace-home-master-face-hot' : ''}`}
                  title={on ? `${m.nameEn} · unlocked` : `${m.nameEn} · locked — upgrade`}
                  onClick={(e) => {
                    if (!on) {
                      e.preventDefault();
                      setPaywallOpen(true);
                    }
                  }}
                >
                  <MasterAvatar master={m} size="xs" />
                  {!on ? (
                    <span className="workspace-home-master-face-lock" aria-hidden>
                      <Lock className="h-2.5 w-2.5" strokeWidth={2.5} />
                    </span>
                  ) : null}
                  <span className="sr-only">{m.nameEn}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {error ? <p className="mt-3 text-sm text-red-600 text-center">{error}</p> : null}

        {selection === 'home' ? (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {QUICK.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => goMasters(item.q)}
                className="text-xs font-semibold text-slate-600 hover:text-[#0052d9] px-2.5 py-1 rounded-full bg-white/70 border border-slate-200/80 hover:border-[#0052d9]/30"
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="workspace-home-gallery">
        <div className="workspace-home-tabs" role="tablist">
          {HOME_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`workspace-home-tab ${tab === t.id ? 'workspace-home-tab-on' : ''}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'ideas' ? (
          <div className="workspace-idea-panel">
            <div className="workspace-idea-toolbar">
              <label className="workspace-idea-search">
                <Search className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
                <input
                  value={ideaQuery}
                  onChange={(e) => setIdeaQuery(e.target.value)}
                  placeholder="Search tickers or themes…"
                  aria-label="Search idea presets"
                />
              </label>
              <div className="workspace-idea-tracks" role="group" aria-label="Idea type">
                {(
                  [
                    ['all', 'All'],
                    ['theme', 'Themes'],
                    ['question', 'Questions'],
                    ['scan', 'Scans'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setIdeaKind(id)}
                    className={`workspace-home-suggest-chip ${ideaKind === id ? 'workspace-home-suggest-chip-on' : ''}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Research · dig the logic — themes and falsifiers, not a ticker dump. Tap to fill the
              ask box, then Send.
            </p>
            <div className="workspace-idea-grid">
              {ideaPresets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => useIdeaPreset(p)}
                  className="workspace-idea-card"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 leading-snug text-left">
                      {p.title}
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-0.5 text-xs font-semibold text-[#0052d9]">
                      Use
                      <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {p.kind}
                    </span>
                    {p.tags.slice(0, 4).map((t) => (
                      <span key={t} className="text-[11px] text-slate-500">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1.5 text-left">{p.blurb}</p>
                </button>
              ))}
              {ideaPresets.length === 0 ? (
                <p className="text-sm text-slate-500 col-span-full py-6 text-center">
                  No ideas match — try another search.
                </p>
              ) : null}
            </div>
          </div>
        ) : tab === 'news' ? (
          <div className="workspace-idea-panel">
            <div className="workspace-idea-toolbar">
              <label className="workspace-idea-search">
                <Search className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
                <input
                  value={newsQuery}
                  onChange={(e) => setNewsQuery(e.target.value)}
                  placeholder="Search headlines…"
                  aria-label="Search news"
                />
              </label>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              News · plain-language takes on headlines. Tap Comment — three masters reply like
              people, not research templates
              with their own edge.
            </p>
            <div className="workspace-idea-grid">
              {filteredNews.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => runNewsComment(n)}
                  className="workspace-idea-card"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 leading-snug text-left">
                      {n.title}
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-0.5 text-xs font-semibold text-[#0052d9]">
                      Comment
                      <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      News
                    </span>
                    {n.tags.slice(0, 4).map((t) => (
                      <span key={t} className="text-[11px] text-slate-500">
                        {t}
                      </span>
                    ))}
                    {n.source ? (
                      <span className="text-[11px] text-slate-400">{n.source}</span>
                    ) : null}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1.5 text-left">{n.blurb}</p>
                </button>
              ))}
              {filteredNews.length === 0 ? (
                <p className="text-sm text-slate-500 col-span-full py-6 text-center">
                  No headlines match — try another search.
                </p>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="workspace-home-cards">
            {cards.map((m) => (
              <ToolCard key={m.id} module={m} />
            ))}
          </div>
        )}
      </div>

      <PaywallModal open={paywallOpen} remainingCount={0} onClose={() => setPaywallOpen(false)} />
    </div>
  );
}

function AttachIcon({ kind }: { kind: AttachKind }) {
  if (kind === 'excel' || kind === 'csv') {
    return <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={2.25} />;
  }
  if (kind === 'pptx') {
    return <Presentation className="h-3.5 w-3.5 shrink-0 text-orange-500" strokeWidth={2.25} />;
  }
  return <FileText className="h-3.5 w-3.5 shrink-0 text-rose-500" strokeWidth={2.25} />;
}

function ToolCard({ module }: { module: HomeModule }) {
  const agents = module.agents
    .map((slug) => getMasterBySlug(slug))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const href = module.href ?? `/dashboard?entry=${module.entry}`;

  return (
    <Link href={href} className="workspace-home-card">
      <div className="workspace-home-card-face">
        <Image
          src={module.image}
          alt=""
          fill
          sizes="(max-width: 768px) 50vw, 280px"
          className="object-cover"
        />
        <div className="workspace-home-card-scrim" aria-hidden />
        <div className="workspace-home-card-face-body">
          <div className="flex -space-x-1.5 mb-2">
            {agents.map((m) => (
              <span
                key={m.slug}
                className="relative rounded-full ring-2 ring-black/40"
                title={m.nameEn}
              >
                <MasterAvatar master={m} size="xs" />
              </span>
            ))}
            <span className="relative z-[1] flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-[9px] font-bold text-white ring-2 ring-black/40 backdrop-blur-sm">
              61
            </span>
          </div>
          <div className="workspace-home-card-face-text">{module.face}</div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-white/75 mt-1">
            {module.agentLine}
          </div>
        </div>
      </div>
      <div className="workspace-home-card-meta">
        <div className="text-sm font-bold text-slate-900">{module.cardTitle}</div>
        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{module.blurb}</p>
      </div>
    </Link>
  );
}
