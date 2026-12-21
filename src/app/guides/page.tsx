import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AuthGateLink from '@/components/auth/AuthGateLink';
import JsonLd from '@/components/seo/JsonLd';
import SeoRegisterCta from '@/components/seo/SeoRegisterCta';
import { GUIDE_CLUSTERS } from '@/lib/seo/guide-index';
import { pageMeta, PAGE_DESCRIPTIONS } from '@/lib/seo/meta';

export const metadata = pageMeta({
  title: 'Guides — Investing, AI Stocks, Options, Crypto',
  description: PAGE_DESCRIPTIONS.guides,
  path: '/guides',
  keywords: [
    'Agents61 guides',
    'how to invest in stocks',
    'AI investing bot',
    'AI stocks to invest in',
    'best finance books',
  ],
});

export default function GuidesPage() {
  const allLinks = GUIDE_CLUSTERS.flatMap((c) => c.links);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Agents61 Guides',
          description: PAGE_DESCRIPTIONS.guides,
          url: 'https://agents61.com/guides',
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: allLinks.map((l, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: l.label,
            url: `https://agents61.com${l.href}`,
          })),
        }}
      />
      <Navbar />
      <header className="relative overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/40" aria-hidden />
        <div className="section-container relative py-16 md:py-24">
          <p className="badge badge-primary mb-5">Guides</p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl">
            Agents61 guides — homework before the order ticket
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl leading-relaxed">
            Keyword hubs for investing process, AI stocks, product modules, comparisons, options and
            crypto intros, and book lists. Research simulation — never a buy button.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <AuthGateLink href="/dashboard" guestHref="/register?next=%2Fdashboard" className="btn-primary">
              Create account
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </AuthGateLink>
            <Link href="/ai-investing-bot" className="btn-secondary">
              AI investing bot hub
            </Link>
          </div>
        </div>
      </header>

      <div className="bg-white">
        {GUIDE_CLUSTERS.map((cluster) => (
          <section key={cluster.id} id={cluster.id} className="border-b border-slate-100 py-14 md:py-16">
            <div className="section-container">
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                {cluster.title}
              </h2>
              <p className="mt-3 text-slate-600 max-w-2xl">{cluster.intro}</p>
              <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cluster.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-4 hover:border-[#0052d9]/40"
                  >
                    <div className="text-sm font-bold text-slate-900 leading-snug">{l.label}</div>
                    <p className="mt-2 text-xs text-slate-500 leading-relaxed line-clamp-3">{l.blurb}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="section-container py-12 md:py-16">
        <SeoRegisterCta
          title="Done browsing guides? Staff the desk"
          body="Create an Agents61 account, write a Mandate, and Ask masters on a ticker you already follow."
          href="/dashboard"
          guestHref="/register?next=%2Fdashboard"
          label="Create account"
        />
      </div>
      <Footer />
    </>
  );
}
