'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Caveat } from 'next/font/google';
import { normalizeEmail, readDeskSession, SESSION_EVENT } from '@/lib/demo-session';

const hand = Caveat({ subsets: ['latin'], weight: ['500', '600'] });
import {
  INTENT_OPTIONS,
  SOURCE_OPTIONS,
  emptyOnboarding,
  needsOnboarding,
  readOnboarding,
  writeOnboarding,
  type DeskOnboardingState,
  type OnboardingIntent,
  type OnboardingSource,
} from '@/lib/desk-onboarding';

type Step = 'letter' | 'source' | 'intent';

/**
 * First-run: short letter → where did you hear us → what do you want → route.
 * Skips after completedAt; ?onboarding=1 forces replay.
 */
export default function DeskOnboarding({ email = '' }: { email?: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const force = params.get('onboarding') === '1';
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>('letter');
  const [state, setState] = useState<DeskOnboardingState>(emptyOnboarding);
  const whoRef = useRef(normalizeEmail(email));
  const dismissedFor = useRef('');

  useEffect(() => {
    let cancelled = false;
    const openFor = (nextEmail: string) => {
      const who = normalizeEmail(nextEmail);
      whoRef.current = who;
      if (!force && dismissedFor.current === who) return;
      if (force || needsOnboarding(who)) {
        setState(readOnboarding(who));
        setOpen(true);
        setStep('letter');
      } else {
        setOpen(false);
      }
    };
    const sync = () => openFor(email || readDeskSession()?.email || '');
    sync();
    window.addEventListener(SESSION_EVENT, sync);
    fetch('/api/auth/session')
      .then((res) => res.json() as Promise<{ email?: string | null }>)
      .then((data) => {
        if (!cancelled && data.email) openFor(data.email);
      })
      .catch(() => {
        /* server email prop and the local session still apply */
      });
    return () => {
      cancelled = true;
      window.removeEventListener(SESSION_EVENT, sync);
    };
  }, [force, email]);

  function persist(next: DeskOnboardingState) {
    setState(next);
    writeOnboarding(next, whoRef.current);
  }

  function hideForNow() {
    dismissedFor.current = whoRef.current;
    setOpen(false);
  }

  function finish(intent: OnboardingIntent) {
    const opt = INTENT_OPTIONS.find((o) => o.id === intent);
    const next: DeskOnboardingState = {
      ...state,
      letterSeen: true,
      intent,
      completedAt: new Date().toISOString(),
    };
    persist(next);
    setOpen(false);
    if (opt?.href) {
      router.push(opt.href);
    }
  }

  function skipAll() {
    persist({
      ...state,
      letterSeen: true,
      completedAt: new Date().toISOString(),
    });
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      data-desk-onboarding=""
      aria-labelledby="desk-onboarding-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]"
        aria-label="Close welcome"
        onClick={hideForNow}
      />
      <div
        className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[#faf8f5] shadow-2xl border border-slate-200/80"
      >
        {step === 'letter' ? (
          <div className="px-7 pt-8 pb-7 sm:px-10 sm:pt-10 sm:pb-9">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-slate-400 mb-5">
              A note, before you start
            </p>
            <article
              id="desk-onboarding-title"
              className={`${hand.className} text-[1.35rem] leading-[1.55] text-slate-800`}
              style={{
                backgroundImage:
                  'repeating-linear-gradient(transparent, transparent 1.45rem, rgba(0, 82, 217, 0.09) 1.5rem)',
              }}
            >
              <p className="mb-3">Hey — glad you sat down.</p>
              <p className="mb-3">
                Sixty-one people who spent their lives in markets are here with your question.
                They dig the logic. You keep the call.
              </p>
              <p className="mb-3">
                There is no buy button. Your money stays at your broker. This desk is the homework
                — one free research task on a new account, then Analyst if you want the masters again.
              </p>
              <p className="text-slate-500">— written for you, Agents61</p>
            </article>
            <div className="mt-8 flex flex-col sm:flex-row gap-2 sm:justify-end">
              <button
                type="button"
                onClick={skipAll}
                className="text-sm font-medium text-slate-500 hover:text-slate-800 px-3 py-2.5"
              >
                Skip for now
              </button>
              <button
                type="button"
                onClick={() => {
                  persist({ ...state, letterSeen: true });
                  setStep('source');
                }}
                className="text-sm font-semibold text-white bg-[#0052d9] hover:bg-[#0041ad] rounded-lg px-5 py-2.5"
              >
                Continue
              </button>
            </div>
          </div>
        ) : null}

        {step === 'source' ? (
          <div className="px-6 pt-7 pb-6 sm:px-8">
            <h2 id="desk-onboarding-title" className="text-lg font-bold text-slate-900">
              How did you find us?
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">One tap — helps us improve the desk.</p>
            <div className="mt-5 grid gap-2">
              {SOURCE_OPTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    persist({ ...state, source: s.id as OnboardingSource, letterSeen: true });
                    setStep('intent');
                  }}
                  className="text-left text-sm font-medium text-slate-800 px-4 py-3 rounded-xl border border-slate-200 bg-white hover:border-[#0052d9]/50 hover:bg-[#0052d9]/[0.03] transition-colors"
                >
                  {s.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep('intent')}
              className="mt-4 text-sm text-slate-500 hover:text-slate-800"
            >
              Prefer not to say →
            </button>
          </div>
        ) : null}

        {step === 'intent' ? (
          <div className="px-6 pt-7 pb-6 sm:px-8">
            <h2 id="desk-onboarding-title" className="text-lg font-bold text-slate-900">
              What do you want first?
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              We open the matching module — you can change later anytime.
            </p>
            <div className="mt-5 grid gap-2">
              {INTENT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => finish(opt.id)}
                  className="text-left px-4 py-3 rounded-xl border border-slate-200 bg-white hover:border-[#0052d9]/50 hover:bg-[#0052d9]/[0.03] transition-colors"
                >
                  <span className="block text-sm font-semibold text-slate-900">{opt.label}</span>
                  <span className="block text-xs text-slate-500 mt-0.5 leading-relaxed">
                    {opt.blurb}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
