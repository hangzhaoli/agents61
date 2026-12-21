import Link from 'next/link';
import { ArrowRight, BookOpen, ShieldAlert } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AuthGateLink from '@/components/auth/AuthGateLink';
import JsonLd from '@/components/seo/JsonLd';
import SeoRegisterCta from '@/components/seo/SeoRegisterCta';
import type { CaseStory } from '@/lib/seo/case-stories';

const ARTIFACT_TONE: Record<string, string> = {
  mandate: 'border-[#0052d9]/25 bg-blue-50/50',
  ask: 'border-slate-200 bg-slate-50',
  clerk: 'border-amber-200/80 bg-amber-50/40',
  paper: 'border-emerald-200/80 bg-emerald-50/40',
  broker: 'border-slate-300 bg-white',
  outcome: 'border-[#0052d9]/30 bg-gradient-to-br from-blue-50/80 to-white',
};

export default function CaseStoryPage({ story }: { story: CaseStory }) {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: story.h1,
          description: story.description,
          url: `https://agents61.com${story.path}`,
          about: story.keyword,
          author: { '@type': 'Organization', name: 'Agents61' },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://agents61.com/' },
            { '@type': 'ListItem', position: 2, name: 'Cases', item: 'https://agents61.com/cases' },
            {
              '@type': 'ListItem',
              position: 3,
              name: story.person.name,
              item: `https://agents61.com${story.path}`,
            },
          ],
        }}
      />

      <Navbar />

      <header className="relative overflow-hidden border-b border-slate-100">
        <div
          className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/50"
          aria-hidden
        />
        <div className="absolute inset-y-0 right-0 w-1/2 opacity-40 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,82,217,0.12),_transparent_55%)]" aria-hidden />
        <div className="section-container relative py-14 md:py-20">
          <p className="badge badge-primary mb-5">{story.eyebrow}</p>
          <h1 className="text-3xl md:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-slate-900 leading-[1.12] max-w-4xl">
            {story.h1}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">{story.hook}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <AuthGateLink
              href="/dashboard?entry=mandate"
              guestHref="/register?next=%2Fdashboard%3Fentry%3Dmandate"
              className="btn-primary"
            >
              Run your Mandate first
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </AuthGateLink>
            <Link href="/ai-investing-bot" className="btn-secondary">
              AI investing bot hub
            </Link>
          </div>
          <p className="mt-5 flex items-start gap-2 text-xs text-slate-500 max-w-2xl leading-relaxed">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5" strokeWidth={2} />
            Hypothetical illustration for education. Not a customer testimonial, not audited P&amp;L, not
            investment advice. Agents61 does not route equity orders.
          </p>
        </div>
      </header>

      {/* Character + stakes */}
      <section className="border-b border-slate-100 bg-white py-12 md:py-16">
        <div className="section-container grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-10 lg:gap-14 items-start">
          <article className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 md:p-8 shadow-[0_12px_40px_rgba(15,23,42,0.05)]">
            <div className="flex items-start gap-4">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#0052d9] text-lg font-extrabold text-white tracking-wide"
                aria-hidden
              >
                {story.person.avatarInitials}
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0052d9]">
                  Protagonist
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                  {story.person.name}
                  <span className="ml-2 text-base font-semibold text-slate-500">
                    · {story.person.age}
                  </span>
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {story.person.role} · {story.person.city}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {story.person.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">The problem</h3>
                <p className="mt-2 text-sm md:text-base text-slate-700 leading-relaxed">{story.problem}</p>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">The impulse</h3>
                <p className="mt-2 text-sm md:text-base text-slate-700 leading-relaxed">{story.impulse}</p>
              </div>
            </div>
          </article>

          <div className="grid grid-cols-2 gap-3">
            {story.stakes.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5 shadow-[0_4px_16px_rgba(15,23,42,0.04)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{s.label}</p>
                <p className="mt-2 text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story timeline */}
      <section className="border-b border-slate-100 bg-slate-50/60 py-14 md:py-20">
        <div className="section-container max-w-3xl">
          <div className="flex items-center gap-2 mb-8">
            <BookOpen className="h-5 w-5 text-[#0052d9]" strokeWidth={2.25} />
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              The sitting — scene by scene
            </h2>
          </div>
          <ol className="space-y-8">
            {story.beats.map((beat, i) => (
              <li key={beat.title} className="relative pl-8 md:pl-10">
                <span
                  className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#0052d9] text-[11px] font-bold text-white"
                  aria-hidden
                >
                  {i + 1}
                </span>
                {i < story.beats.length - 1 ? (
                  <span
                    className="absolute left-[11px] top-8 bottom-[-2rem] w-px bg-slate-200"
                    aria-hidden
                  />
                ) : null}
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0052d9]">
                  {beat.day}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">{beat.title}</h3>
                <p className="mt-2 text-sm md:text-base text-slate-600 leading-relaxed">{beat.body}</p>
                {beat.artifact ? (
                  <div
                    className={`mt-4 rounded-xl border p-4 md:p-5 ${ARTIFACT_TONE[beat.artifact.kind] ?? 'border-slate-200 bg-white'}`}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 mb-2">
                      {beat.artifact.label}
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
                      {beat.artifact.content}
                    </pre>
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Allocation */}
      <section className="border-b border-slate-100 bg-white py-14 md:py-16">
        <div className="section-container">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            How she sized the $48k
          </h2>
          <p className="text-sm text-slate-500 mb-8 max-w-2xl">
            Her decision after Mandate + clerk splits — executed at the broker, not inside Agents61.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {story.allocation.map((a) => (
              <div key={a.label} className="rounded-2xl border border-slate-200 p-5 bg-slate-50/50">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{a.label}</p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900">{a.amount}</p>
                <p className="mt-2 text-sm text-slate-600 leading-snug">{a.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcome table */}
      <section className="border-b border-slate-100 bg-gradient-to-b from-blue-50/40 to-white py-14 md:py-20">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            Twelve months later — illustrated P&amp;L
          </h2>
          <p className="mt-2 text-sm text-slate-500 leading-relaxed">{story.outcomePath}</p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3">Sleeve</th>
                  <th className="px-4 py-3">Cost</th>
                  <th className="px-4 py-3">End</th>
                  <th className="px-4 py-3">P&amp;L</th>
                </tr>
              </thead>
              <tbody>
                {story.outcomeRows.map((r) => (
                  <tr key={r.sleeve} className="border-b border-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-900">{r.sleeve}</td>
                    <td className="px-4 py-3 text-slate-600">{r.cost}</td>
                    <td className="px-4 py-3 text-slate-600">{r.end}</td>
                    <td className="px-4 py-3 font-semibold text-emerald-700">{r.pnl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {story.outcomeTotal.label}
                </p>
                <p className="text-2xl font-extrabold text-slate-900">{story.outcomeTotal.value}</p>
              </div>
              <p className="text-sm text-slate-600 max-w-sm">{story.outcomeTotal.sub}</p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/60 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800/80 mb-2">
              Counterfactual
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">{story.counterfactual}</p>
          </div>
        </div>
      </section>

      {/* Takeaways */}
      <section className="border-b border-slate-100 bg-white py-14 md:py-16">
        <div className="section-container max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
            What this case teaches
          </h2>
          <ul className="space-y-3">
            {story.takeaways.map((t) => (
              <li
                key={t}
                className="pl-4 border-l-2 border-[#0052d9]/35 text-sm md:text-base text-slate-700 leading-relaxed"
              >
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            {story.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-semibold text-slate-700 hover:border-[#0052d9]/40 hover:text-[#0052d9]"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="section-container py-12 md:py-16">
        <SeoRegisterCta
          title="Write your constitution before the next impulse"
          body="Register, open Mandate, Ask one name you already own, force a kill-condition, paper the drawdown — then decide at your broker."
          href="/dashboard?entry=mandate"
          guestHref="/register?next=%2Fdashboard%3Fentry%3Dmandate"
          label="Start with Mandate"
        />
      </div>
      <Footer />
    </>
  );
}
