import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import JsonLd from '@/components/seo/JsonLd';
import { CASE_STORIES } from '@/lib/seo/case-stories';
import { pageMeta } from '@/lib/seo/meta';

export const metadata = pageMeta({
  title: 'Cases — Life problems solved on the Agents61 desk',
  description:
    'Hypothetical case studies: life cash floors, Mandate, isolated master briefs, paper rehearsal, then broker execution. Research simulation — not advice.',
  path: '/cases',
  keywords: ['Agents61 case study', 'AI investing bot case', 'Mandate investing story'],
});

export default function CasesIndexPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Agents61 Cases',
          url: 'https://agents61.com/cases',
          description:
            'Hypothetical life-to-desk case studies for intermediate investors.',
        }}
      />
      <Navbar />
      <header className="border-b border-slate-100 bg-gradient-to-br from-slate-50 via-white to-blue-50/40">
        <div className="section-container py-16 md:py-20">
          <p className="badge badge-primary mb-5">Cases</p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl">
            Life problems → desk loop → broker outcomes
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-2xl leading-relaxed">
            Illustrated stories for education. Not testimonials. Not audited P&amp;L. Agents61 researches and
            rehearses — money moves at your venue.
          </p>
        </div>
      </header>
      <section className="section-container py-14 md:py-16">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STORIES.map((c) => (
            <li key={c.slug}>
              <Link
                href={c.path}
                className="group block h-full rounded-2xl border border-slate-200 bg-white p-6 md:p-7 shadow-[0_8px_28px_rgba(15,23,42,0.04)] hover:border-[#0052d9]/35 transition-colors"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0052d9]">
                  {c.person.name} · {c.person.city}
                </p>
                <h2 className="mt-2 text-xl font-extrabold text-slate-900 group-hover:text-[#0052d9] transition-colors leading-snug">
                  {c.h1}
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">{c.hook}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052d9]">
                  Read the case
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Footer />
    </>
  );
}
