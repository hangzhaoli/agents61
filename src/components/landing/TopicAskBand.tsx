import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AuthGateLink from '@/components/auth/AuthGateLink';

/**
 * Homepage topic → question chips. Each click opens the desk ask with that prompt.
 */
const TOPICS = [
  {
    id: 'anthropic',
    label: 'Anthropic',
    href: '/anthropic-ai-outlook',
    questions: [
      {
        q: 'What would falsify the Anthropic growth narrative over the next 24 months?',
        ask: 'News chat: Anthropic future outlook — what would falsify the growth narrative over 24 months? Speak plainly. Research only.',
      },
      {
        q: 'How should a desk underwrite Claude vs OpenAI competition without a private round?',
        ask: 'News chat: Anthropic vs OpenAI competition from public signals only — what can an ordinary investor actually underwrite? Research only.',
      },
    ],
  },
  {
    id: 'nvidia',
    label: 'NVIDIA',
    href: '/nvidia-stock-price',
    questions: [
      {
        q: 'Is AI capex still earning ROIC — or is NVDA priced as permanent scarcity?',
        ask: 'News chat: NVIDIA and AI capex hangover — who still earns ROIC, and what would break the scarcity story? Research only.',
      },
      {
        q: 'What kill-conditions belong on an NVDA thesis before any size?',
        ask: 'Research NVDA — write three kill-conditions for the AI infrastructure thesis. Research only, no buy/sell.',
      },
    ],
  },
  {
    id: 'openai',
    label: 'OpenAI',
    href: '/openai-future-outlook',
    questions: [
      {
        q: 'What public signals matter for OpenAI’s future if you never see the cap table?',
        ask: 'News chat: OpenAI future outlook from public news only — what signals matter if you never see the cap table? Research only.',
      },
      {
        q: 'Where does MSFT’s OpenAI exposure show up in filings vs narrative?',
        ask: 'Research MSFT — how does OpenAI exposure show up in filings versus keynote narrative? What would falsify the attach story? Research only.',
      },
    ],
  },
] as const;

function deskAskHref(ask: string) {
  return `/dashboard?entry=analyze&q=${encodeURIComponent(ask)}`;
}

export default function TopicAskBand() {
  return (
    <section className="py-16 md:py-20 border-y border-slate-100 bg-gradient-to-b from-white via-slate-50/80 to-white">
      <div className="section-container">
        <div className="max-w-2xl mb-10">
          <p className="badge badge-primary mb-4">Ask the tape</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Anthropic · NVIDIA · OpenAI — as questions
          </h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            News becomes a prompt. Tap one — 61 investing masters answer in plain language. Not a
            price tip.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-6">
          {TOPICS.map((topic) => (
            <div key={topic.id} className="min-w-0">
              <div className="flex items-baseline justify-between gap-3 mb-4">
                <h3 className="text-lg font-bold text-slate-900">{topic.label}</h3>
                <Link
                  href={topic.href}
                  className="text-xs font-semibold text-[#0052d9] hover:underline shrink-0"
                >
                  Guide →
                </Link>
              </div>
              <ul className="space-y-2.5">
                {topic.questions.map((item) => {
                  const desk = deskAskHref(item.ask);
                  return (
                  <li key={item.q}>
                    <AuthGateLink
                      href={desk}
                      guestHref={`/register?next=${encodeURIComponent(desk)}`}
                      className="group block text-left text-sm text-slate-700 leading-snug px-3.5 py-3 rounded-xl border border-slate-200/90 bg-white/80 hover:border-[#0052d9]/40 hover:bg-[#0052d9]/[0.03] transition-colors"
                    >
                      <span className="font-medium group-hover:text-[#0052d9]">{item.q}</span>
                      <span className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-slate-400 group-hover:text-[#0052d9]">
                        Ask masters
                        <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                    </AuthGateLink>
                  </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
