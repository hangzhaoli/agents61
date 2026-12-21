import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AuthGateLink from '@/components/auth/AuthGateLink';
import JsonLd from '@/components/seo/JsonLd';
import SeoRegisterCta from '@/components/seo/SeoRegisterCta';
import BookCoverVisual from '@/components/seo/BookCoverVisual';
import type { BookHub } from '@/lib/seo/book-hubs';
import { booksForHub } from '@/lib/seo/book-hubs';
import type { BookRec } from '@/lib/seo/book-catalog';

const LEVEL_LABEL: Record<BookRec['level'], string> = {
  intro: 'Intro',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export default function BookHubPage({ hub }: { hub: BookHub }) {
  const books = booksForHub(hub);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: hub.h1,
          description: hub.description,
          url: `https://agents61.com${hub.path}`,
          about: hub.keyword,
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: books.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: `${b.title} — ${b.author}`,
            url: `https://agents61.com${hub.path}#${b.id}`,
          })),
        }}
      />

      <Navbar />

      <header className="relative overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/40" aria-hidden />
        <div className="section-container relative py-16 md:py-24">
          <p className="badge badge-primary mb-5">{hub.eyebrow}</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] max-w-4xl">
            {hub.h1}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">{hub.intro}</p>
          <ul className="mt-6 space-y-2 max-w-2xl">
            {hub.bullets.map((b) => (
              <li
                key={b}
                className="text-sm text-slate-700 leading-relaxed pl-4 border-l-2 border-[#0052d9]/30"
              >
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base text-slate-700 max-w-2xl leading-relaxed">
            Reading builds the method. Agents61 is where you rehearse it — Mandate, isolated masters,
            paper proof. Create an account and staff the desk.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <AuthGateLink
              href="/dashboard"
              guestHref="/register?next=%2Fdashboard"
              className="btn-primary"
            >
              Create account — open Agents61
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </AuthGateLink>
            <Link href="/pricing" className="btn-secondary">
              Seating & pricing
            </Link>
          </div>
        </div>
      </header>

      <div className="bg-white">
        {books.map((book, i) => {
          const reverse = i % 2 === 1;
          return (
            <section
              key={book.id}
              id={book.id}
              className="border-b border-slate-100 py-14 md:py-20 scroll-mt-24"
            >
              <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                <div className={reverse ? 'lg:order-2' : 'lg:order-1'}>
                  <BookCoverVisual book={book} />
                </div>
                <div className={reverse ? 'lg:order-1' : 'lg:order-2'}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0052d9] mb-3">
                    {LEVEL_LABEL[book.level]} · {book.category.replace('-', ' ')}
                  </p>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {book.title}
                  </h2>
                  <p className="mt-2 text-base font-medium text-slate-500">{book.author}</p>
                  <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed">{book.intro}</p>
                  <AuthGateLink
                    href="/dashboard"
                    guestHref="/register?next=%2Fdashboard"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052d9] hover:underline"
                  >
                    Register & try this idea on the desk
                    <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                  </AuthGateLink>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="py-16 border-b border-slate-100 bg-slate-50/70">
        <div className="section-container max-w-3xl text-center sm:text-left">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            Done with the shelf? Staff Agents61.
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Books teach vocabulary. The desk runs it: write a Mandate, Ask 61 investing masters in
            isolation, Build rules, prove them on a virtual $100k. Research that helps you make more
            money — never a buy button from us.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center sm:justify-start">
            <AuthGateLink
              href="/dashboard"
              guestHref="/register?next=%2Fdashboard"
              className="btn-primary"
            >
              Create free account
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </AuthGateLink>
            <Link href="/ai-investing-bot" className="btn-secondary">
              What is the AI investing bot
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-slate-100">
        <div className="section-container">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Keep reading · then open the desk</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {hub.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:border-[#0052d9]/40 hover:text-[#0052d9]"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="section-container py-12 md:py-16">
        <SeoRegisterCta
          title={hub.ctaTitle ?? 'Register and open Agents61'}
          body={
            hub.ctaBody ??
            'Create an account, unlock master seats, write how you invest, and dig logic on a ticker you already know. Research simulation — not advice.'
          }
          href="/dashboard"
          guestHref="/register?next=%2Fdashboard"
          label="Create account"
        />
        <p className="mt-8 text-xs text-slate-400">
          Educational publication. Not investment advice. No buy button from Agents61.
        </p>
      </div>
      <Footer />
    </>
  );
}
