'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Plus, ChevronDown, ArrowUp, Search, X, LoaderCircle, Paperclip } from 'lucide-react';
import { MASTERS, getMasterBySlug } from '@/lib/masters';
import { type PlanId, isUnlocked } from '@/lib/tiers';
import MasterAvatar from '@/components/masters/MasterAvatar';
import { filterIdeaPresets } from '@/lib/idea-presets';
import { HOT_NEWS_FALLBACK, type HotNewsItem } from '@/lib/hot-news';
import HomeFinanceDemos from '@/components/workspace/HomeFinanceDemos';
import NewsBrief from '@/components/workspace/NewsBrief';
import DeskModelMenu from '@/components/workspace/DeskModelMenu';
import { agentTaskById, AGENT_TASKS } from '@/lib/agent-tasks';
import { ATTACH_ACCEPT, assertAttachable, type ParsedAttachment } from '@/lib/desk-attachment';
import { sampleNames, createTask, saveTask } from './tasks';
import { useOwner } from './Rail';
import { useLocale } from '@/components/i18n/LanguageSwitcher';
import { CORE_COPY } from '@/lib/i18n/dictionary';
import { trackProductEvent } from '@/lib/analytics-client';

const tabs = { ideas: 'Research ideas', news: 'Market news', masters: 'Masters', tools: 'Tools' };
const tools = [
  ['watchlist', 'Watchlist & alerts'],
  ['quant', 'Strategy lab'],
  ['paper', 'Paper portfolio'],
  ['pred-gaps', 'Prediction markets'],
  ['crypto', 'Crypto research'],
  ['private', 'Private companies'],
  ['mandate', 'My preferences'],
  ['proof', 'Performance'],
  ['always-on', 'Scan alerts'],
  ['build', 'Build strategy'],
  ['us-quant', 'US strategies'],
  ['pred-scanner', 'Market scanner'],
  ['pred-watchlist', 'Prediction watchlist'],
  ['pred-desk', 'Prediction trading · Paper / Live'],
];
const starters = [
  ['Earnings', 'How much of AAPL’s EPS growth came from a lower share count?'],
  ['Cash flow', 'Compare the cash flow of MSFT and GOOGL. Which converts more sales to cash?'],
  ['Risk', 'What would disprove my customer retention thesis?'],
];
const featured = ['warren-buffett', 'charlie-munger', 'ray-dalio', 'howard-marks'];
const roster = [...MASTERS].sort(
  (a, b) =>
    (featured.includes(a.slug) ? featured.indexOf(a.slug) : 5) -
    (featured.includes(b.slug) ? featured.indexOf(b.slug) : 5)
);
export function People({
  query,
  onPick,
  plan,
}: {
  query: string;
  onPick: (s: string) => void;
  plan: PlanId;
}) {
  const list = roster.filter((m) =>
    [m.nameEn, m.nameCn, m.role, m.methodology].join(' ').toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div className="choices61">
      {list.map((m) => (
        <div key={m.slug}>
          <div className="person61">
            <MasterAvatar master={m} size="md" />
            <span>
              <b>{m.nameEn}</b>
              <small>
                {['Business quality', 'Inversion', 'Macro cycles', 'Risk & pricing'][
                  featured.indexOf(m.slug)
                ] || m.role}
              </small>
            </span>
          </div>
          {isUnlocked(plan === 'observer' ? 'analyst' : plan, m.slug) ? (
            <button onClick={() => onPick(m.slug)}>
              Ask this master <ArrowRight />
            </button>
          ) : (
            <Link href="/pricing">
              View plans <ArrowRight />
            </Link>
          )}
          <Link href={'/masters/' + m.slug}>Explore method</Link>
        </div>
      ))}
      {!list.length && <p>No matching perspectives.</p>}
    </div>
  );
}
export function Mini({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="bridge61">
        <div>
          <span>Higher profit</span>
          <span>Fewer shares</span>
        </div>
        <i />
        <div>
          <b>34%</b>
          <b>66%</b>
        </div>
      </div>
    );
  if (i === 1)
    return (
      <table>
        <tbody>
          {[
            ['FCF margin', 'FY 24', 'FY 25'],
            ['Orchard', '19%', '22%'],
            ['Grove', '21%', '18%'],
          ].map((r) => (
            <tr key={r[0]}>
              {r.map((c) => (
                <td key={c}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  return (
    <>
      <div className="person61">
        <MasterAvatar master={getMasterBySlug('charlie-munger')!} size="xs" />
        Munger · Inversion
      </div>
      <em>What would have to go wrong for this thesis to fail?</em>
    </>
  );
}
const ASK_INSPIRATIONS = [
  'Research AAPL as a ten-year compounder — what would falsify it?',
  'Invert the consensus AI trade. Write kill conditions only.',
  'Compare NVDA and AVGO on owner earnings, not narrative.',
  'Where is capital flowing this cycle — themes first, names as examples?',
  'Quality compounders vs scarce growth — how should the desk choose?',
  'Research BTC as a settlement asset — on-chain risks on the page.',
] as const;

const taskHint = 'Ask a question, upload a file or describe a task…';

// Only the placeholder animates. Examples never enter the draft or the task history.
function TaskInput({
  idle,
  ...props
}: React.ComponentPropsWithRef<'textarea'> & { idle: boolean }) {
  const [focused, setFocused] = useState(false);
  const [hint, setHint] = useState(taskHint);
  const animate = idle && !focused;
  useEffect(() => {
    if (!animate) return;
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let timer: number;
    function restart() {
      window.clearTimeout(timer);
      setHint(taskHint);
      if (motion?.matches || document.hidden) return;
      let index = 0;
      let length = 0;
      let deleting = false;
      function step() {
        const example = ASK_INSPIRATIONS[index];
        length += deleting ? -1 : 1;
        setHint(example.slice(0, length));
        let delay = deleting ? 14 : 28 + (length % 5) * 4;
        if (length === example.length) {
          deleting = true;
          delay = 1600;
        } else if (length === 0) {
          deleting = false;
          index = (index + 1) % ASK_INSPIRATIONS.length;
          delay = 500;
        }
        timer = window.setTimeout(step, delay);
      }
      timer = window.setTimeout(step, 420);
    }
    restart();
    motion?.addEventListener?.('change', restart);
    document.addEventListener('visibilitychange', restart);
    return () => {
      window.clearTimeout(timer);
      motion?.removeEventListener?.('change', restart);
      document.removeEventListener('visibilitychange', restart);
    };
  }, [animate]);
  return (
    <textarea
      {...props}
      placeholder={animate ? hint : taskHint}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

export default function Home({ plan }: { plan: PlanId }) {
  const owner = useOwner(),
    params = useSearchParams(),
    router = useRouter(),
    area = useRef<HTMLTextAreaElement>(null),
    file = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState('ideas'),
    [draft, setDraft] = useState(''),
    [query, setQuery] = useState(''),
    [master, setMaster] = useState(''),
    [skill, setSkill] = useState(''),
    [busy, setBusy] = useState(false),
    [err, setErr] = useState('');
  const copy = CORE_COPY[useLocale()];
  const localizedTabs = {
    ideas: copy.researchIdeas,
    news: copy.marketNews,
    masters: copy.masters,
    tools: copy.tools,
  } as const;
  const [files, setFiles] = useState<ParsedAttachment[]>([]),
    [news, setNews] = useState<HotNewsItem[]>(HOT_NEWS_FALLBACK),
    [story, setStory] = useState<HotNewsItem | null>(null);
  function reset() {
    setDraft('');
    setFiles([]);
    setMaster('');
    setSkill('');
    setErr('');
    setQuery('');
    setTab('ideas');
    setStory(null);
    area.current?.focus();
  }
  useEffect(() => {
    window.addEventListener('a61.new', reset);
    return () => window.removeEventListener('a61.new', reset);
  }, []);
  useEffect(() => {
    const t = params.get('tab');
    if (t && Object.hasOwn(tabs, t)) setTab(t);
    const task = agentTaskById(params.get('task'));
    const ask = params.get('ask');
    if (task || ask) {
      setSkill(task?.id || '');
      setDraft(ask || task?.defaultPrompt || '');
    }
    setQuery('');
  }, [params]);
  useEffect(() => {
    if (tab !== 'news') return;
    const ac = new AbortController();
    fetch('/api/desk/hot-news', { signal: ac.signal })
      .then((r) => r.json())
      .then((d) => {
        if (d.items?.length) setNews(d.items);
      })
      .catch(() => {});
    return () => ac.abort();
  }, [tab]);
  function focus() {
    area.current?.focus();
    area.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function stage(prompt: string, task = '') {
    if (draft.trim() && draft !== prompt && !confirm('Replace the current draft with this prompt?'))
      return;
    setDraft(prompt);
    setSkill(task);
    setErr('');
    focus();
  }
  function choose(slug: string) {
    setMaster(slug);
    setSkill('');
    trackProductEvent('master_selected', { master: slug });
    focus();
  }
  async function attach(list: FileList | null) {
    const batch = Array.from(list || []);
    if (!batch.length) return;
    setBusy(true);
    setErr('');
    try {
      if (files.length + batch.length > 3) throw Error('Choose up to three files.');
      const added: ParsedAttachment[] = [];
      for (const f of batch) {
        const bad = assertAttachable(f);
        if (bad) throw Error(bad);
        const data = new FormData();
        data.append('files', f);
        const r = await fetch('/api/desk/parse-attachment', { method: 'POST', body: data });
        if (r.status === 413) throw Error('Upload too large. Use a file under 4 MB.');
        const parsed = await r.json();
        if (!r.ok) throw Error(parsed.error || 'Unable to read this file.');
        added.push(...parsed.files);
      }
      setFiles((prev) => prev.concat(added));
      trackProductEvent('file_attached', { count: added.length });
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Upload failed.');
    } finally {
      setBusy(false);
      if (file.current) file.current.value = '';
    }
  }
  function run() {
    if (busy || (!draft.trim() && !files.length)) return;
    const t = createTask(
      draft.trim() || 'Analyze the attached material. Check the figures and explain any limitations.',
      files,
      master,
      skill
    );
    if (!saveTask(owner, t)) {
      setErr('Storage full. Remove an old task in Library or reduce the file size.');
      return;
    }
    trackProductEvent('task_submitted', { has_file: files.length > 0, has_master: Boolean(master), has_skill: Boolean(skill) });
    router.push('/dashboard?entry=run&rid=' + t.id);
  }
  const matches = (s: string) => s.toLowerCase().includes(query.trim().toLowerCase());
  const ideas = [
    ...starters.map(([tag, title]) => ({ tag, title, prompt: title })),
    ...filterIdeaPresets(query, 'all').map((v) => ({ tag: v.kind, title: v.title, prompt: v.prompt })),
  ].filter((v) => matches(v.tag + ' ' + v.title + ' ' + v.prompt));
  const headlines = news.filter((n) => matches([n.title, n.blurb, n.source, ...n.tags].join(' ')));
  return (
    <>
      <header className="bar61">
        <b>Workspace</b>
        <em>One Agent. 61 Perspectives.</em>
      </header>
      <main className="home61">
        <h1>What can I get done for you?</h1>
        <form
          data-search
          className="ask61"
          onSubmit={(e) => {
            e.preventDefault();
            run();
          }}
        >
          {files.map((f, i) => (
            <button
              type="button"
              className="chip61"
              key={i}
              onClick={() => setFiles(files.filter((_, j) => i !== j))}
            >
              {f.name}
              {f.truncated ? ' · excerpt' : ''} <X />
            </button>
          ))}
          {skill && (
            <button type="button" className="chip61" onClick={() => setSkill('')}>
              {agentTaskById(skill)?.labelEn}
              <X />
            </button>
          )}
          <TaskInput
            idle={!draft && !master && !skill && !busy && !files.length}
            aria-label="Task"
            ref={area}
            rows={2}
            maxLength={12000}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                run();
              }
            }}
          />
          <div className="controls61">
            <button
              type="button"
              className="tool61 add61"
              aria-label="Add research input"
              onClick={() => {
                setTab('ideas');
                setQuery('');
                document.getElementById('explore')?.scrollIntoView({ block: 'nearest' });
              }}
            >
              <Plus />
            </button>
            <input
              hidden
              type="file"
              accept={ATTACH_ACCEPT}
              ref={file}
              multiple
              onChange={(e) => attach(e.target.files)}
            />
            <button
              type="button"
              className="tool61 attach61"
              aria-label="Attach files"
              disabled={busy}
              onClick={() => file.current?.click()}
            >
              {busy ? <LoaderCircle className="animate-spin" /> : <Paperclip />}
              <span>{busy ? 'Reading…' : 'Attach files'}</span>
            </button>
            <button
              type="button"
              className="master-picker61"
              onClick={() => {
                if (master) {
                  setMaster('');
                  return;
                }
                setQuery('');
                setTab('masters');
                document.getElementById('explore')?.scrollIntoView({ block: 'nearest' });
              }}
            >
              <b>@</b>
              {master ? getMasterBySlug(master)?.nameEn : copy.chooseMaster}
              {master ? <X /> : <ChevronDown />}
            </button>
            <div className="model61">
              <DeskModelMenu />
            </div>
            <button
              aria-label="Send"
              className="send61"
              disabled={busy || (!draft.trim() && !files.length)}
            >
              <ArrowUp />
            </button>
          </div>
        </form>
        {err && <p role="alert">{err}</p>}
        <header className="examples61" id="examples">
          <h2>See it in action</h2>
          <Link href="/dashboard/kits">
            Starter kits <ArrowRight />
          </Link>
        </header>
        <HomeFinanceDemos onTry={(prompt) => stage(prompt)}>
          <div className="cards61">
            {sampleNames.map((name, i) => (
              <Link
                key={name}
                href={'/dashboard?entry=run&example=' + i}
                target="_blank"
                rel="noopener"
              >
                <small>
                  {['Financial analysis', 'Peer comparison', 'Second opinion'][i]}
                  <ArrowRight />
                </small>
                <strong>{name}</strong>
                <Mini i={i} />
              </Link>
            ))}
          </div>
        </HomeFinanceDemos>
        <section id="explore">
          <div className="tabs61">
            {Object.entries(localizedTabs).map(([id, v]) => (
              <button
                key={id}
                aria-pressed={tab === id}
                onClick={() => {
                  setTab(id);
                  setQuery('');
                  setStory(null);
                }}
              >
                {v}
              </button>
            ))}
            <label>
              <Search />
              <input
                aria-label="Search this section"
                type="search"
                placeholder={'Search ' + (tab === 'masters' ? 'masters' : tab)}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
          {tab === 'ideas' && (
            <>
              {ideas.slice(0, 15).map((v, i) => (
                <button className="idea61" key={i} onClick={() => stage(v.prompt)}>
                  <small>{v.tag}</small>
                  <span>{v.title}</span>
                  <b>
                    Use prompt <ArrowRight />
                  </b>
                </button>
              ))}
              {!ideas.length && <p>No matching ideas.</p>}
            </>
          )}
          {tab === 'news' && (
            <>
              {story && (
                <NewsBrief
                  item={story}
                  onClose={() => setStory(null)}
                  onAsk={() => stage(story.prompt)}
                />
              )}
              {headlines.map((n) => (
                <button
                  className="idea61"
                  key={n.id}
                  onClick={() => {
                    setStory(n);
                    document.getElementById('explore')?.scrollIntoView();
                  }}
                >
                  <small>
                    {n.source || 'News'} {n.when}
                  </small>
                  <span>{n.title}</span>
                  <b>
                    Read <ArrowRight />
                  </b>
                </button>
              ))}
              {!headlines.length && <p>No matching news.</p>}
            </>
          )}
          {tab === 'masters' && <People query={query} plan={plan} onPick={choose} />}
          {tab === 'tools' && (
            <>
              <div className="choices61">
                {tools
                  .filter((t) => matches(t[1]))
                  .map(([entry, title]) => (
                    <Link key={entry} href={'/dashboard?entry=' + entry}>
                      {title}
                      <ArrowRight />
                    </Link>
                  ))}
              </div>
              <h2>Task templates</h2>
              <div className="choices61">
                {AGENT_TASKS.filter((t) => matches(t.labelEn)).map((t) => (
                  <button key={t.id} onClick={() => stage(t.defaultPrompt, t.id)}>
                    {t.labelEn}
                    <ArrowRight />
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}
