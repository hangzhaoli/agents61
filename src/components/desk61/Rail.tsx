'use client';
import Link from 'next/link';
import { useEffect, useState, useRef, createContext, useContext } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  Plus,
  CreditCard,
  Search,
  Library,
  PanelsTopLeft,
  LayoutGrid,
  ChevronDown,
  Menu,
  X,
  Trash2,
} from 'lucide-react';
import BrandLogo from '@/components/brand/BrandLogo';
import LanguageSwitcher, { useLocale } from '@/components/i18n/LanguageSwitcher';
import { CORE_COPY } from '@/lib/i18n/dictionary';
import { clearDeskSession } from '@/lib/demo-session';
import { readTasks, saveTasks, type Task, sampleNames } from './tasks';
import { TRIAL_EVENT } from '@/lib/desk-trial';
import { initialsFrom } from '@/lib/desk-profile';
import { PLANS, type PlanId } from '@/lib/tiers';
const Session = createContext('guest');
export const useOwner = () => useContext(Session);
export default function Rail({
  email,
  plan,
  children,
}: {
  email: string;
  plan: PlanId;
  children: React.ReactNode;
}) {
  const owner = email.toLowerCase() || 'guest',
    router = useRouter(),
    path = usePathname(),
    params = useSearchParams();
  const [tasks, setTasks] = useState<Task[]>([]),
    [open, setOpen] = useState(false),
    [account, setAccount] = useState(false),
    [search, setSearch] = useState(''),
    [mode, setMode] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const [usage, setUsage] = useState<{ plan: PlanId; balance: number | null; remaining: number }>();
  const copy = CORE_COPY[useLocale()];
  useEffect(() => {
    let active: AbortController | undefined;
    const refresh = () => {
      active?.abort();
      active = new AbortController();
      fetch('/api/desk/credits?summary=1', { cache: 'no-store', signal: active.signal })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d && typeof d.remaining === 'number') setUsage(d);
        })
        .catch(() => {});
    };
    refresh();
    window.addEventListener(TRIAL_EVENT, refresh);
    window.addEventListener('focus', refresh);
    return () => {
      active?.abort();
      window.removeEventListener(TRIAL_EVENT, refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [owner]);
  const currentPlan = usage?.plan ?? plan;
  const remaining =
    usage &&
    (currentPlan !== 'observer'
      ? usage.remaining + ' reports left this month'
      : usage.balance
      ? null
      : usage.remaining + ' free tasks left');

  useEffect(() => {
    const sync = () => setTasks(readTasks(owner));
    sync();
    window.addEventListener('a61.tasks', sync);
    return () => window.removeEventListener('a61.tasks', sync);
  }, [owner]);
  useEffect(() => {
    setOpen(false);
    setAccount(false);
    dialog.current?.close();
  }, [params, path]);
  function show(v: string) {
    setSearch('');
    setMode(v);
    setOpen(false);
    dialog.current?.showModal();
  }
  const matches = tasks.filter(
    (t) =>
      (mode !== 'Library' || t.turns.some((r) => r.answer)) &&
      t.turns.some((r) => (r.question + ' ' + r.answer).toLowerCase().includes(search.toLowerCase()))
  );
  function item(t: Task) {
    return (
      <Link
        key={t.id}
        title={t.name}
        className={params.get('rid') === t.id ? 'selected' : ''}
        href={'/dashboard?entry=run&rid=' + t.id}
        onClick={() => {
          setOpen(false);
          dialog.current?.close();
        }}
      >
        {t.name}
      </Link>
    );
  }
  return (
    <Session.Provider value={owner}>
      <div className="d61">
        <div className="mobile61">
          <button aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu />
          </button>
          <strong>Agents61</strong>
          <Link href="/pricing" className="text-sm text-blue-700">
            {copy.pricing}
          </Link>
          <Link href="/dashboard" aria-label="New task">
            <Plus />
          </Link>
          <LanguageSwitcher compact />
        </div>
        {open && (
          <button className="veil61" aria-label="Close navigation" onClick={() => setOpen(false)} />
        )}
        <aside className={'rail61 ' + (open ? 'opened' : '')}>
          <Link className="brand61" href="/">
            <BrandLogo />
            Agents61
          </Link>
          <div className="px-3 pb-2">
            <LanguageSwitcher compact />
          </div>
          <button
            className="new61"
            onClick={() => {
              setOpen(false);
              window.dispatchEvent(new Event('a61.new'));
              router.push('/dashboard');
            }}
          >
            <Plus />
            {copy.newTask}
          </button>
          <button onClick={() => show('Search tasks')}>
            <Search />
            {copy.searchTasks}
          </button>
          <button onClick={() => show('Library')}>
            <Library />
            {copy.library}
          </button>
          <button onClick={() => show('Examples')}>
            <PanelsTopLeft />
            {copy.examples}
          </button>
          <Link href="/dashboard?tab=tools#explore">
            <LayoutGrid />
            {copy.tools}
            <ChevronDown className="ml-auto" />
          </Link>
          <div className="rec61">
            <small>Recent tasks</small>
            {tasks.length ? tasks.map(item) : <p>Your tasks will appear here.</p>}
          </div>
          <div className="billing61">
            <Link href="/dashboard/account?tab=subscription">
              <b>{PLANS[currentPlan].name}</b>
              {usage?.balance != null && <span>{usage.balance.toLocaleString('en-US')} credits</span>}
              {remaining && <span>{remaining}</span>}
            </Link>
            <div>
              <Link href="/pricing">
                <CreditCard /> {copy.pricing}
              </Link>
              <Link href="/pricing#credits">{copy.topUp}</Link>
            </div>
          </div>
          {account && (
            <div className="account61">
              <small>
                {PLANS[plan].name} · {email || 'Guest'}
              </small>
              <Link href="/dashboard/account?tab=profile">Settings</Link>
              <Link href="/dashboard/account?tab=subscription">Plan & billing</Link>
              <Link href="/dashboard?entry=mandate">Investment preferences</Link>
              <Link href="/dashboard/kits">Starter kits</Link>
              <Link href="/dashboard?entry=clerk">Help</Link>
              <Link href="/dashboard?onboarding=1">Getting started</Link>
              {email ? (
                <button
                  onClick={async () => {
                    const res = await fetch('/api/auth/logout', { method: 'POST' });
                    if (res.ok) {
                      saveTasks(owner, []);
                      clearDeskSession();
                      location.assign('/');
                    }
                  }}
                >
                  Sign out
                </button>
              ) : (
                <Link href="/login">Sign in</Link>
              )}
            </div>
          )}
          <button className="profile61" onClick={() => setAccount(!account)} aria-expanded={account}>
            <b>{initialsFrom(email, '') || 'A'}</b>My account
            <ChevronDown className="ml-auto" />
          </button>
        </aside>
        <div className="main61">{children}</div>
        <dialog ref={dialog} className="dialog61">
          <header>
            <strong>{mode}</strong>
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </header>
          {mode === 'Examples' ? (
            <>
              <Link href="/dashboard#examples" onClick={() => dialog.current?.close()}>
                Browse all 20 report templates
              </Link>
              {sampleNames.map((n, i) => (
                <Link
                  key={n}
                  href={'/dashboard?entry=run&example=' + i}
                  onClick={() => dialog.current?.close()}
                >
                  {n}
                </Link>
              ))}
              <Link href="/dashboard/kits">More task templates</Link>
            </>
          ) : (
            <>
              <input
                type="search"
                placeholder="Search questions and replies"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <p>Up to 30 tasks in this tab. Export anything you want to keep.</p>
              {!matches.length && <p>No matching tasks.</p>}
              {matches.map((t) => (
                <div key={t.id} className="taskrow61">
                  {item(t)}
                  <button
                    aria-label="Delete task"
                    onClick={() => {
                      if (confirm('Delete this task and its answers from this tab?')) {
                        saveTasks(
                          owner,
                          tasks.filter((r) => r.id !== t.id)
                        );
                        if (params.get('rid') === t.id) router.push('/dashboard');
                      }
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </>
          )}
        </dialog>
      </div>
    </Session.Provider>
  );
}
