'use client';
import { useEffect, useState, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Check,
  AlertCircle,
  ChevronDown,
  ArrowRight,
  ArrowUp,
  LoaderCircle,
  X,
  Square,
} from 'lucide-react';
import Link from 'next/link';
import { readSse } from '@/lib/sse';
import { readDeskModelTier } from '@/lib/llm/model-tier';
import type { PlanId } from '@/lib/tiers';
import type { Assembly, IndependentBrief } from '@/lib/research';
import type { AgentStep } from '@/lib/agent/steps';
import type { Evidence } from '@/lib/agent/work';
import { attachmentBlocks } from '@/lib/desk-attachment';
import { noteFromRun } from '@/lib/desk-note';
import { getMasterBySlug } from '@/lib/masters';
import { mirrorTrialCookie } from '@/lib/desk-trial';
import BrandLogo from '@/components/brand/BrandLogo';
import MasterAvatar from '@/components/masters/MasterAvatar';
import PaywallModal from '@/components/workspace/PaywallModal';
import { useOwner } from './Rail';
import { Mini, People } from './Home';
import {
  type Task,
  type Turn,
  saveTask,
  readTasks,
  samples,
  sampleFiles,
  sampleNames,
  sampleSteps,
  reviews,
  download,
  createTask,
} from './tasks';

function defaultPanel(index: number) {
  return window.matchMedia('(max-width: 1100px)').matches ? -1 : index;
}
function Grid({ rows }: { rows: string[][] }) {
  return (
    <div className="grid61">
      <table>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((v, j) => (
                <td key={j}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function textTable(answer: string) {
  const lines = answer.split('\n').map((s) => s.trim());
  const first = lines.findIndex(
    (s, i) => s.startsWith('|') && s.endsWith('|') && /^\|[\s:|-]+\|$/.test(lines[i + 1] || '')
  );
  if (first < 0) return;
  const rows: string[][] = [];
  for (const l of lines.slice(first)) {
    if (!l.startsWith('|')) break;
    if (!/^\|[\s:|-]+\|$/.test(l))
      rows.push(
        l
          .slice(1)
          .replace(/\|$/, '')
          .split('|')
          .map((v) => v.trim())
      );
  }
  if (rows.length > 1)
    return {
      rows,
      title: 'Analysis table',
      method: 'AI-generated table. Verify figures against the underlying data.',
    };
}
function Output({ t, close }: { t: Turn; close: () => void }) {
  return (
    <aside className="output61">
      <header className="bar61">
        <b>{t.sample != null ? 'Sample analysis' : 'Task output'}</b>
        <button onClick={() => download(t)}>Export {t.evidence.length ? 'CSV' : 'text'}</button>
        <button aria-label="Close output" onClick={close}>
          <X />
        </button>
      </header>
      <div className="paper61">
        {t.sample != null && (
          <div className="summary61">
            <small>Sample analysis · Illustrative data</small>
            <h2>{t.title}</h2>
            <p>{t.answer}</p>
          </div>
        )}
        {t.evidence.map((e, i) => (
          <section key={i}>
            <small>
              {t.sample != null
                ? 'Illustrative data · ' + sampleFiles[t.sample]
                : 'Evidence ' + (i + 1)}
            </small>
            <h2>{e.title}</h2>
            {t.sample != null && (
              <div className="chart61">
                <b>
                  {['Change in diluted EPS', 'Free cash flow margin', 'Change from Q1 to Q2'][t.sample]}
                </b>
                {t.sample === 2 ? (
                  <div className="signals61">
                    {['Renewals', 'Visits', 'Spend'].map((label, n) => (
                      <div key={label}>
                        <span>{label}</span>
                        <strong>{['0 pp', '−10%', '−8%'][n]}</strong>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Mini i={t.sample} />
                )}
                {t.sample === 0 && <p>Profit +$0.0600 · Share count +$0.1178</p>}
              </div>
            )}
            {t.sample != null && <h3>Inputs and results</h3>}
            <Grid rows={e.rows} />
            {t.sample != null && <h3>Calculation method</h3>}
            <p>{e.method}</p>
            {e.url && (
              <a href={e.url} target="_blank" rel="noreferrer">
                Open SEC filings ↗
              </a>
            )}
          </section>
        ))}
        {!t.evidence.length && (
          <>
            <h2>{t.question}</h2>
            <Prose text={t.answer} />
          </>
        )}
        {t.basis && (
          <>
            <h3>Basis</h3>
            <p>{t.basis}</p>
          </>
        )}
        {t.limit && (
          <>
            <h3>Limitations</h3>
            <p>{t.limit}</p>
          </>
        )}
      </div>
    </aside>
  );
}
function Prose({ text }: { text: string }) {
  return (
    <div className="text61">
      {text
        .split(/(\*\*[^*\n]+\*\*)/g)
        .map((str, i) => (i % 2 ? <b key={i}>{str.slice(2, -2)}</b> : str.replace(/^#{1,5} /gm, '')))}
    </div>
  );
}
export default function Run({ plan }: { plan: PlanId }) {
  const router = useRouter(),
    owner = useOwner(),
    params = useSearchParams(),
    id = params.get('rid'),
    example = params.get('example');
  const [task, setTask] = useState<Task>(),
    [busy, setBusy] = useState(false),
    [draft, setDraft] = useState(''),
    [panel, setPanel] = useState(-1),
    [pay, setPay] = useState(''),
    [warning, setWarning] = useState(''),
    [q, setQ] = useState(''),
    [sampleLens, setSampleLens] = useState(0);
  const rail = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null),
    follow = useRef(false),
    ctrl = useRef<AbortController | null>(null),
    input = useRef<HTMLTextAreaElement>(null);
  function store(t: Task) {
    setTask(t);
    if (!saveTask(owner, t))
      setWarning('This tab is out of storage. Export your result before leaving.');
  }
  async function run(t: Task) {
    if (ctrl.current) return;
    const ac = new AbortController();
    ctrl.current = ac;
    follow.current = true;
    const current = {
      ...t.turns[t.turns.length - 1],
      steps: [] as AgentStep[],
      evidence: [] as Evidence[],
      error: undefined as string | undefined,
    };
    const before = t.turns.slice(0, -1);
    const snapshot = () => ({ ...t, pending: false, turns: [...before, { ...current }] });
    store(snapshot());
    setBusy(true);
    const briefs: IndependentBrief[] = [];
    let completed = false;
    try {
      const prior = before
        .filter((r) => r.answer && !r.error)
        .slice(-5)
        .map((v) => ({
          question: v.question,
          answer: [
            v.sample != null
              ? 'Illustrative fictional sample. Do not look up the fictional company.'
              : '',
            v.title,
            v.answer,
            v.basis,
            v.limit,
            JSON.stringify(v.evidence),
          ]
            .filter(Boolean)
            .join('\n'),
        }));
      const response = await fetch('/api/desk/convene', {
        method: 'POST',
        signal: ac.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workspace: true,
          message: current.question,
          materials: t.files.length ? attachmentBlocks(t.files) : '',
          prior,
          task: current.task,
          master: current.master,
          modelTier: readDeskModelTier(),
        }),
      });
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        if (response.status === 403) setPay(err.code || 'used');
        throw Error(err.error || 'Could not start this task.');
      }
      await readSse(response, (event, data) => {
        if (ac.signal.aborted) return;
        if (event === 'agent_step') {
          const s = data as AgentStep;
          current.steps = current.steps.filter((v) => v.id !== s.id).concat(s);
        }
        if (event === 'evidence') current.evidence = [...current.evidence, data as Evidence];
        if (event === 'brief') {
          const b = data as IndependentBrief;
          briefs.push(b);
          current.steps = current.steps.concat({
            id: b.slug,
            kind: 'write',
            label:
              b.nameEn + (b.engine === 'template' ? ' · methodology template' : ' · research note'),
            status: 'done',
          });
        }
        if (event === 'clerk') {
          const a = data as Assembly;
          current.answer = a.executiveSummary || a.clerkNote || a.residual;
          current.next = a.openQuestions;
          if (a.valuation?.length)
            current.evidence.push({
              title: a.ticker + ' · Valuation',
              rows: [['Metric', 'Value'], ...a.valuation.map((v) => [v.label, v.value])],
              method: a.residual,
            });
          const note = noteFromRun(a, briefs);
          current.basis =
            note?.sections.map((s) => [s.heading, ...s.paragraphs].join('\n')).join('\n\n') ||
            a.agreements.join('\n');
          current.limit = a.splits.join('\n');
        }
        if (event === 'reply') {
          const r = data as Turn;
          current.answer = r.answer;
          current.basis = r.basis;
          current.limit = r.limit;
          current.next = r.next;
          const parsed = textTable(r.answer);
          if (parsed) current.evidence.push(parsed);
        }
        if (event === 'error') current.error = (data as { error: string }).error;
        if (event === 'done') completed = true;
        setTask(snapshot());
      });
      if (!current.error && (!completed || !current.answer))
        current.error = 'The response was interrupted. Retry this question.';
      if (completed) mirrorTrialCookie();
    } catch (e) {
      current.error = ac.signal.aborted
        ? 'Task stopped.'
        : e instanceof Error
        ? e.message
        : 'Request failed.';
    } finally {
      if (ctrl.current === ac) {
        ctrl.current = null;
        setBusy(false);
        current.steps = current.steps.map((s) =>
          s.status === 'running' ? { ...s, status: 'error', detail: 'Interrupted' } : s
        );
        if (readTasks(owner).some((item) => item.id === t.id)) store(snapshot());
        else setTask(snapshot());
        if (!current.error && !current.master)
          setPanel(
            current.evidence.length || (current.basis && current.answer.length > 550)
              ? defaultPanel(before.length)
              : -1
          );
      }
    }
  }
  useEffect(() => {
    const timer = setTimeout(() => {
      if (example !== null && /^[012]$/.test(example)) {
        const i = Number(example),
          sample = samples[i];
        setSampleLens(i === 2 ? 1 : 0);
        setTask({
          id: 'example' + i,
          name: sampleNames[i],
          turns: [
            {
              ...sample,
              steps: sampleSteps[i].map((label, n) => ({
                id: String(n),
                kind: 'tool',
                label,
                status: 'done',
              })),
            },
          ],
          files: [],
        });
        setPanel(defaultPanel(0));
        return;
      }
      const saved = readTasks(owner).find((t) => t.id === id);
      if (saved) {
        setTask(saved);
        if (saved.pending) void run(saved);
        else {
          const i = saved.turns.findLastIndex((v) => v.evidence.length);
          setPanel(defaultPanel(i));
        }
      } else
        setWarning('Task unavailable in this tab. Start a new task or reopen it in the original tab.');
    }, 0);
    return () => {
      clearTimeout(timer);
      const active = ctrl.current;
      ctrl.current = null;
      active?.abort();
    };
    // The parent keys this component by task ID. Only a newly submitted task runs automatically.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, example, owner]);
  useEffect(() => {
    const el = rail.current;
    if (el && follow.current) el.scrollTop = el.scrollHeight;
  }, [task, busy]);
  function ask(question: string, master?: string) {
    if (!task || busy || !question.trim()) return;
    const next = createTask(question.trim(), [], master);
    const t =
      example !== null
        ? { ...task, id: next.id, turns: [...task.turns, ...next.turns] }
        : { ...task, turns: [...task.turns, ...next.turns] };
    if (example !== null) {
      if (!saveTask(owner, { ...t, pending: true })) {
        setWarning('Storage full. Clear an older task.');
        return;
      }
      router.push('/dashboard?entry=run&rid=' + t.id);
      return;
    }
    setDraft('');
    if (!master) setPanel(-1);
    void run(t);
  }
  function choose() {
    setQ('');
    dialog.current?.showModal();
  }
  const output = task?.turns[panel];
  return (
    <div className={'run61 ' + (output ? 'split61' : '')}>
      <section className="thread61">
        <header className="bar61">
          <b>{task?.name || 'Task'}</b>
          {example !== null && <small>Sample task</small>}
          {!output && task?.turns.some((v) => v.answer) && (
            <button onClick={() => setPanel(task.turns.findLastIndex((v) => !!v.answer))}>
              Show output
            </button>
          )}
          <Link href="/dashboard" aria-label="New task">
            <PlusIcon />
          </Link>
        </header>
        <div
          className="scroll61"
          ref={rail}
          onScroll={(e) => {
            const el = e.currentTarget;
            follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 70;
          }}
        >
          {warning && <p role="alert">{warning}</p>}
          {task?.turns.map((t, i) => {
            const sample = t.sample,
              latest = i === task.turns.length - 1,
              running = latest && busy,
              person = t.master ? getMasterBySlug(t.master) : undefined;
            const lens = getMasterBySlug(sampleLens ? 'charlie-munger' : 'warren-buffett')!;
            return (
              <article key={i}>
                <div className="bubble61">
                  {t.question}
                  {sample != null ? (
                    <small>{sampleFiles[sample]} · Fictional sample</small>
                  ) : (
                    i === 0 &&
                    task.files.map((f, k) => (
                      <small key={k}>
                        {f.name} {f.truncated ? ' · excerpt' : ''}
                      </small>
                    ))
                  )}
                </div>
                <div className="brand61">
                  <BrandLogo />
                  Agents61
                </div>
                {t.steps.length > 0 ? (
                  <details
                    open={
                      running ||
                      sample != null ||
                      !!t.error ||
                      t.steps.some((s) => s.status === 'error')
                    }
                  >
                    <summary>
                      {running
                        ? 'Working…'
                        : sample != null
                        ? 'Sample workflow'
                        : t.steps.filter((s) => s.status === 'done').length + ' steps completed'}{' '}
                      <ChevronDown />
                    </summary>
                    {t.steps.map((s) => (
                      <div className="step61" key={s.id}>
                        {s.status === 'running' ? (
                          <LoaderCircle className="animate-spin" />
                        ) : s.status === 'error' ? (
                          <AlertCircle color="#a35818" />
                        ) : (
                          <Check />
                        )}
                        <span>
                          {s.label}
                          {s.detail && <small>{s.detail}</small>}
                        </span>
                      </div>
                    ))}
                  </details>
                ) : running ? (
                  <p>Starting task…</p>
                ) : null}
                {t.title && <h2>{t.title}</h2>}
                {t.answer && (
                  <div className={person ? 'review61' : ''}>
                    {person && (
                      <div className="person61">
                        <MasterAvatar master={person} size="sm" />
                        <b>{person.nameEn} · AI perspective</b>
                      </div>
                    )}
                    <Prose text={t.answer} />
                  </div>
                )}
                {(t.error || (!running && !t.answer)) && (
                  <div role="alert">
                    {t.error || 'Task interrupted.'}
                    {latest && <button onClick={() => run(task)}>Retry</button>}
                  </div>
                )}
                {sample != null && (
                  <div className="review61">
                    <div className="person61">
                      <MasterAvatar master={lens} size="sm" />
                      <span>
                        <b>Second opinion</b>
                        <small>{lens.nameEn} · AI interpretation</small>
                      </span>
                    </div>
                    {reviews[sample][sampleLens]}
                  </div>
                )}
                <div className="actions61">
                  {sample != null && (
                    <button onClick={() => setSampleLens(1 - sampleLens)}>
                      Try another perspective <ArrowRight />
                    </button>
                  )}
                  {t.answer && panel !== i && <button onClick={() => setPanel(i)}>View output</button>}
                  {t.answer && latest && !busy && sample == null && (
                    <button onClick={choose}>
                      Second opinion <ArrowRight />
                    </button>
                  )}
                  {t.answer && (
                    <button onClick={() => download({ ...t, evidence: [] })}>Save answer</button>
                  )}
                </div>
                {latest &&
                  !busy &&
                  t.next?.slice(0, 3).map((v, k) => (
                    <button
                      className="next61"
                      key={k}
                      onClick={() => {
                        setDraft(v);
                        input.current?.focus();
                      }}
                    >
                      {v}
                    </button>
                  ))}
              </article>
            );
          })}
        </div>
        <form
          className="follow61"
          onSubmit={(e) => {
            e.preventDefault();
            ask(draft);
          }}
        >
          <textarea
            aria-label="Follow-up"
            rows={2}
            ref={input}
            maxLength={12000}
            placeholder={
              example !== null
                ? 'Ask the agent about this sample · uses your plan'
                : 'Ask a follow-up or change an assumption…'
            }
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                ask(draft);
              }
            }}
          />
          {busy ? (
            <button
              key="stop"
              type="button"
              className="send61"
              aria-label="Stop task"
              onClick={() => ctrl.current?.abort()}
            >
              <Square />
            </button>
          ) : (
            <button
              key="send"
              className="send61"
              aria-label="Send follow-up"
              disabled={!task || !draft.trim()}
            >
              <ArrowUp />
            </button>
          )}
        </form>
      </section>
      {output && <Output t={output} close={() => setPanel(-1)} />}
      <dialog className="dialog61" ref={dialog}>
        <header>
          Second opinion · uses one task
          <button onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </header>
        <input placeholder="Search perspectives" value={q} onChange={(e) => setQ(e.target.value)} />
        <People
          plan={plan}
          query={q}
          onPick={(slug) => {
            dialog.current?.close();
            ask(
              /[\u4e00-\u9fff]/.test(task?.turns.at(-1)?.question || '')
                ? '请简短校对前面的判断，指出一个盲点和验证办法。'
                : 'Challenge the previous conclusion. Give one blind spot and a concrete test.',
              slug
            );
          }}
        />
      </dialog>
      <PaywallModal
        open={!!pay}
        remainingCount={0}
        onClose={() => setPay('')}
        kind={
          pay === 'seat_locked'
            ? 'seat'
            : pay === 'quota_exceeded'
            ? 'quota'
            : pay === 'credits_exhausted'
            ? 'credits'
            : pay === 'entitlement_required'
            ? 'confirm'
            : 'used'
        }
      />
    </div>
  );
}
function PlusIcon() {
  return <X size={18} />;
}
