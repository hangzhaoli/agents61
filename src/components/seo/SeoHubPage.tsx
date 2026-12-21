import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AuthGateLink from '@/components/auth/AuthGateLink';
import JsonLd from '@/components/seo/JsonLd';
import SeoRegisterCta from '@/components/seo/SeoRegisterCta';
import type { SeoHub } from '@/lib/seo/hub-types';
import { bandsForHub } from '@/lib/seo/visual-bands';

export default function SeoHubPage({ hub }: { hub: SeoHub }) {
  const layout = hub.layout ?? 'visual';
  if (layout === 'classic') return <ClassicHub hub={hub} />;
  return <VisualHub hub={hub} />;
}

function JsonBlocks({ hub }: { hub: SeoHub }) {
  const howTo =
    hub.keyword.toLowerCase().startsWith('how to') && hub.sections.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: hub.h1,
          description: hub.description,
          step: hub.sections.map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: s.heading,
            text: s.body.replace(/\n+/g, ' ').slice(0, 5000),
          })),
        }
      : null;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: hub.h1,
          description: hub.description,
          url: `https://agents61.com${hub.path}`,
          about: hub.keyword,
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://agents61.com/' },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://agents61.com/guides' },
            {
              '@type': 'ListItem',
              position: 3,
              name: hub.h1,
              item: `https://agents61.com${hub.path}`,
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: hub.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }}
      />
      {howTo ? <JsonLd data={howTo} /> : null}
    </>
  );
}

function VisualHub({ hub }: { hub: SeoHub }) {
  const bands = bandsForHub(hub);
  const primaryHref = hub.ctaHref ?? '/dashboard';
  const guestHref = hub.ctaGuestHref ?? '/register?next=%2Fdashboard';

  return (
    <>
      <JsonBlocks hub={hub} />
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
            {hub.bullets.slice(0, 8).map((b) => (
              <li
                key={b}
                className="text-sm text-slate-700 leading-relaxed pl-4 border-l-2 border-[#0052d9]/30"
              >
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <AuthGateLink href={primaryHref} guestHref={guestHref} className="btn-primary">
              {hub.ctaTitle?.slice(0, 36) || 'Open the desk'}
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </AuthGateLink>
            <Link href="/pricing" className="btn-secondary">
              Seating and price
            </Link>
          </div>
        </div>
      </header>

      <div className="bg-white">
        {bands.map((band, i) => (
          <section key={`${band.title}-${i}`} className="border-b border-slate-100 py-14 md:py-20">
            <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-[0_12px_40px_rgba(15,23,42,0.06)] ${
                  band.reverse ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <Image
                  src={band.image}
                  alt={band.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={i === 0}
                />
              </div>
              <div className={band.reverse ? 'lg:order-1' : 'lg:order-2'}>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0052d9] mb-3">
                  {band.eyebrow}
                </p>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {band.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {band.body.split(/\n\n+/).map((para) => (
                    <p key={para.slice(0, 48)} className="text-base md:text-lg text-slate-600 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
                {band.cta ? (
                  <AuthGateLink
                    href={band.cta.href}
                    guestHref={`/register?next=${encodeURIComponent(band.cta.href)}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052d9] hover:underline"
                  >
                    {band.cta.label}
                    <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                  </AuthGateLink>
                ) : null}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="py-16 md:py-20 border-b border-slate-100 bg-slate-50/70">
        <div className="section-container max-w-3xl">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-6">Questions</h2>
          <div className="space-y-3">
            {hub.faqs.map((f) => (
              <details key={f.question} className="rounded-xl border border-slate-200 bg-white p-5">
                <summary className="font-semibold text-slate-900 cursor-pointer">{f.question}</summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-slate-100">
        <div className="section-container">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Related</h2>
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
          title={hub.ctaTitle}
          body={hub.ctaBody}
          href={hub.ctaHref}
          guestHref={hub.ctaGuestHref}
          label="Create account"
        />
        <p className="mt-8 text-xs text-slate-400">
          Research simulation. Isolated briefs never say you should buy. No order routing.
        </p>
      </div>
      <Footer />
    </>
  );
}

function ClassicHub({ hub }: { hub: SeoHub }) {
  return (
    <>
      <JsonBlocks hub={hub} />
      <Navbar />
      <article className="section-container py-16 max-w-3xl">
        <p className="badge badge-primary mb-4">{hub.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">{hub.h1}</h1>
        <p className="text-lg text-slate-600 leading-relaxed mb-6">{hub.intro}</p>
        <ul className="space-y-2 mb-8">
          {hub.bullets.map((b) => (
            <li key={b} className="text-sm text-slate-700 leading-relaxed pl-4 border-l-2 border-[#0052d9]/30">
              {b}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 mb-12">
          <AuthGateLink href="/dashboard" className="btn-primary">
            Open the desk
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </AuthGateLink>
          <Link href="/pricing" className="btn-secondary">
            Seating and price
          </Link>
        </div>
        {hub.sections.map((s) => (
          <section key={s.heading} className="mb-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">{s.heading}</h2>
            <div className="space-y-4">
              {s.body.split(/\n\n+/).map((para) => (
                <p key={para.slice(0, 48)} className="text-slate-600 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </section>
        ))}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Questions</h2>
          <div className="space-y-3">
            {hub.faqs.map((f) => (
              <details key={f.question} className="card-flat p-5">
                <summary className="font-semibold text-slate-900 cursor-pointer">{f.question}</summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="mb-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Related</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {hub.related.map((r) => (
              <Link key={r.href} href={r.href} className="card-flat p-4 text-sm font-medium text-slate-800 hover:text-[#0052d9]">
                {r.label}
              </Link>
            ))}
          </div>
        </section>
        <SeoRegisterCta
          title={hub.ctaTitle}
          body={hub.ctaBody}
          href={hub.ctaHref}
          guestHref={hub.ctaGuestHref}
          label="Create account"
        />
        <p className="mt-10 text-xs text-slate-400">
          Research simulation. Isolated briefs never say you should buy. No order routing.
        </p>
      </article>
      <Footer />
    </>
  );
}
