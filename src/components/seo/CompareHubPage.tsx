import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AuthGateLink from '@/components/auth/AuthGateLink';
import JsonLd from '@/components/seo/JsonLd';
import SeoRegisterCta from '@/components/seo/SeoRegisterCta';
import type { CompareHub } from '@/lib/seo/hub-types';

const BAND_IMAGES = [
  '/home-cards/ask.jpg',
  '/home-cards/ideas.jpg',
  '/home-cards/paper.jpg',
  '/home-cards/strategies.jpg',
] as const;

export default function CompareHubPage({ hub }: { hub: CompareHub }) {
  const narrativeBands = [
    {
      eyebrow: hub.competitor,
      title: `When ${hub.competitor} wins`,
      body: hub.whenCompetitorWins,
      image: BAND_IMAGES[0],
      reverse: false,
    },
    {
      eyebrow: 'Agents61',
      title: 'When Agents61 wins',
      body: hub.whenA61Wins,
      image: BAND_IMAGES[1],
      reverse: true,
    },
    ...(hub.sections ?? []).map((s, i) => ({
      eyebrow: hub.keyword,
      title: s.heading,
      body: s.body,
      image: BAND_IMAGES[(i + 2) % BAND_IMAGES.length],
      reverse: (i + 2) % 2 === 1,
    })),
  ];

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: hub.h1,
          description: hub.description,
          url: `https://agents61.com/compare/${hub.slug}`,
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
      <Navbar />

      <header className="relative overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/40" aria-hidden />
        <div className="section-container relative py-16 md:py-24">
          <p className="badge badge-primary mb-5">{hub.eyebrow}</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] max-w-4xl">
            {hub.h1}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">{hub.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <AuthGateLink href="/dashboard" className="btn-primary">
              Try the committee
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </AuthGateLink>
            <Link href="/compare" className="btn-secondary">
              All comparisons
            </Link>
          </div>
        </div>
      </header>

      <div className="bg-white">
        {narrativeBands.map((band, i) => (
          <section key={`${band.title}-${i}`} className="border-b border-slate-100 py-14 md:py-20">
            <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-[0_12px_40px_rgba(15,23,42,0.06)] ${
                  band.reverse ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <Image
                  src={band.image}
                  alt={`${hub.h1} — ${band.title}`}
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
                <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed">{band.body}</p>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="py-16 md:py-20 border-b border-slate-100 bg-slate-50/70">
        <div className="section-container">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
            Side-by-side
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-sm min-w-[36rem]">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-400 border-b border-slate-100 bg-slate-50/80">
                  <th className="py-3 px-4"> </th>
                  <th className="py-3 px-4 text-[#0052d9] font-bold">Agents61</th>
                  <th className="py-3 px-4">{hub.competitor}</th>
                </tr>
              </thead>
              <tbody>
                {hub.rows.map((r) => (
                  <tr key={r.feature} className="border-b border-slate-50 last:border-0 align-top">
                    <td className="py-3 px-4 font-semibold text-slate-900 whitespace-nowrap">{r.feature}</td>
                    <td className="py-3 px-4 text-slate-800">{r.a61}</td>
                    <td className="py-3 px-4 text-slate-600">{r.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-slate-100">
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
          title={hub.ctaTitle ?? `Done comparing? Staff the desk — not ${hub.competitor}`}
          body={
            hub.ctaBody ??
            `Register to run isolated master briefs on a ticker you already picked. Keep ${hub.competitor} for its job. Agents61 is the committee layer — research simulation, not advice.`
          }
          href={hub.ctaHref}
          guestHref={hub.ctaGuestHref}
          label="Create account"
        />
        <p className="mt-8 text-xs text-slate-400">
          Not a {hub.competitor} replacement for every job. Research simulation — not advice, no buy button.
        </p>
      </div>
      <Footer />
    </>
  );
}
