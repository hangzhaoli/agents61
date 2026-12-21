import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import {
  ArrowRight,

  Bitcoin,
  Lock,
  ShieldCheck,
  FlaskConical,
  Ban,
  BookOpen,
  Percent,
} from 'lucide-react';
import { CRYPTO_ASSETS } from '@/lib/crypto-universe';
import { POSITIONING } from '@/lib/positioning';
import PersonaTrustSection from '@/components/landing/PersonaTrustSection';
import KernelUpgradeSection from '@/components/landing/KernelUpgradeSection';
import ResearchMethodSection from '@/components/landing/ResearchMethodSection';
import DeskIntelligence from '@/components/landing/DeskIntelligence';
import ReportDemo from '@/components/landing/ReportDemo';
import PainSection from '@/components/landing/PainSection';
import WhyUsSection from '@/components/landing/WhyUsSection';
import BrandHero from '@/components/desk61/BrandHero';
import AuthGateLink from '@/components/auth/AuthGateLink';
import MarketTape from '@/components/landing/MarketTape';
import MarketSnapshot from '@/components/landing/MarketSnapshot';
import MiniSpark from '@/components/landing/MiniSpark';
import PredictionMarketsTeaser from '@/components/landing/PredictionMarketsTeaser';
import ProfitDimensions from '@/components/landing/ProfitDimensions';
import TopicAskBand from '@/components/landing/TopicAskBand';
import HallOfLegends from '@/components/landing/HallOfLegends';
import { pageMeta, PAGE_DESCRIPTIONS } from '@/lib/seo/meta';

/** Hourly refresh so homepage tape shows new listings / cached prices. */
export const revalidate = 3600;

export const metadata = pageMeta({
  title: 'One Agent. 61 Perspectives. | Financial research and analysis',
  description: PAGE_DESCRIPTIONS.home,
  path: '',
  keywords: [
    '61 investing masters',
    'AI investing bot',
    'AI stock research',
    'investment research simulation',
    'Anthropic AI outlook',
    'OpenAI future outlook',
    'NVIDIA stock price',
  ],
});

export default function HomePage() {
  return (
    <>
      <Navbar />
      <BrandHero />
      <MarketSnapshot />

      <ProfitDimensions />

      <TopicAskBand />

      <PainSection />

      <section className="py-16 md:py-24 bg-slate-50/70">
        <div className="section-container">
          <ReportDemo />
        </div>
      </section>

      <WhyUsSection />

      <PredictionMarketsTeaser />

      {/* ============ BLOCKCHAIN ============ */}
      <section id="blockchain" className="py-16 md:py-24 border-y border-slate-100">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="badge badge-primary mb-4">
                <Bitcoin className="h-3.5 w-3.5" strokeWidth={2} />
                Blockchain analysis
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                On-chain names, same isolated desk
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                BTC, ETH, and SOL sit on the research board — settlement, usage, and policy, not a
                cash-flow multiple unless a business sits underneath. A paper perpetual strategy
                shows its backtest and trade tape on the same desk. No buy button.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/research/crypto" className="btn-primary text-sm">
                Crypto research
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
              <AuthGateLink
                href="/dashboard?entry=crypto"
                guestHref="/register?next=%2Fdashboard%3Fentry%3Dcrypto"
                className="btn-secondary text-sm"
              >
                Open blockchain desk
              </AuthGateLink>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-slate-900">
            {CRYPTO_ASSETS.filter((a) => ['BTC', 'ETH', 'SOL'].includes(a.symbol)).map((a, i) => (
              <Link
                key={a.symbol}
                href={`/crypto/${a.symbol.toLowerCase()}`}
                className={`p-5 bg-white hover:bg-slate-50 transition-colors ${i < 2 ? 'md:border-r border-b md:border-b-0 border-slate-200' : ''}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-bold tracking-widest text-[#0052d9] uppercase">
                      {a.category === 'l1' ? 'Layer 1' : a.category}
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                      {a.symbol}
                      <span className="ml-2 text-sm font-semibold text-slate-500">{a.name}</span>
                    </h3>
                  </div>
                  <MiniSpark seed={a.symbol} tone={a.symbol === 'BTC' ? 'up' : a.symbol === 'SOL' ? 'down' : 'flat'} />
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{a.thesis}</p>
                <p className="mt-2 text-xs text-slate-400">{a.risks}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#0052d9]">
                  Isolated briefs
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ NICHE ============ */}
      <section className="border-b border-slate-900 bg-slate-50">
        <div className="section-container grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="py-8 md:pr-8">
            <div className="text-[10px] font-bold tracking-[0.18em] text-[#0052d9] uppercase mb-2">Who</div>
            <p className="text-sm text-slate-800 leading-relaxed">{POSITIONING.segment}</p>
          </div>
          <div className="py-8 md:px-8">
            <div className="text-[10px] font-bold tracking-[0.18em] text-red-600 uppercase mb-2">Not for</div>
            <ul className="text-sm text-slate-700 space-y-1.5">
              {POSITIONING.notFor.map((n) => (
                <li key={n} className="pl-3 border-l-2 border-red-200">{n}</li>
              ))}
            </ul>
          </div>
          <div className="py-8 md:pl-8">
            <div className="text-[10px] font-bold tracking-[0.18em] text-[#0052d9] uppercase mb-2">Blank we occupy</div>
            <p className="text-sm text-slate-800 leading-relaxed">{POSITIONING.pain}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-900 bg-[#0f172a] py-4">
        <div className="section-container">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-slate-200">
            <span className="flex items-center gap-2">
              <Ban className="h-4 w-4 text-amber-300" />
              Refuse
            </span>
            <span className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-amber-300" />
              Rehearse
            </span>
            <span className="flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-amber-300" />
              Rule → $100k paper
            </span>
            <span className="flex items-center gap-2">
              <Percent className="h-4 w-4 text-amber-300" />
              Odds vs mid
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-amber-300" />
              Quant risk overlay
            </span>
          </div>
        </div>
      </section>

      <PersonaTrustSection />
      <KernelUpgradeSection />
      <ResearchMethodSection />

      {/* Compact pipeline teaser — full roster lives on /pipeline + /masters */}
      <section id="pipeline" className="py-16 md:py-20 border-t border-slate-100">
        <div className="section-container">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="badge badge-primary mb-3">Research pipeline</div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Six isolated steps. One clerk stack.
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                {POSITIONING.wedge} Full step detail and seat roster live on the pipeline page —
                not a meeting theater.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/pipeline" className="btn-primary text-sm">
                Open pipeline
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
              <Link href="/masters" className="btn-secondary text-sm">
                All 61 masters
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MarketTape />
      <DeskIntelligence />

      <HallOfLegends />

      {/* ============ COMPLIANCE ============ */}
      <section className="py-16 border-t border-slate-100">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Lock className="h-5 w-5 text-slate-400" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold text-slate-900">Compliance First</h3>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Agents61 is a research simulation and educational publication. All reports are
              AI-generated and do not constitute investment advice. Isolated briefs never say
              “you should buy.” There is no buy button, no order routing, and no personalized
              recommendation. Our content is general, impersonal, and published as a standing
              research product — that is our own publisher positioning under the Investment
              Advisers Act of 1940. It does not rewrite a payments company’s rules.
            </p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <Link href="/disclaimer" className="text-xs text-slate-400 hover:text-[#0052d9] transition-colors underline">
                Full Disclaimer
              </Link>
              <Link href="/ai-disclosure" className="text-xs text-slate-400 hover:text-[#0052d9] transition-colors underline">
                AI Disclosure
              </Link>
              <Link href="/privacy" className="text-xs text-slate-400 hover:text-[#0052d9] transition-colors underline">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-xs text-slate-400 hover:text-[#0052d9] transition-colors underline">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-[#0052d9] to-[#003da6] text-white">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
            Research the thesis
            <br />
            before you risk the capital.
          </h2>
          <p className="text-lg text-blue-100 max-w-xl mx-auto mb-10">
            Mission: make more money through research. Dig the logic. Hunt news opportunities.
            Rehearse the drawdown. Book a rule on paper.
            61 isolated minds — then a clerk who will not average a fake buy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <AuthGateLink
              href="/#how-you-win"
              guestHref="/register"
              className="inline-flex items-center gap-2 bg-white text-[#0052d9] font-semibold px-8 py-4 rounded-xl text-base hover:bg-blue-50 transition-colors shadow-lg"
            >
              Four dimensions
              <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
            </AuthGateLink>
            <AuthGateLink
              href="/dashboard"
              guestHref="/register"
              className="inline-flex items-center gap-2 border border-white/40 text-white font-semibold px-8 py-4 rounded-xl text-base hover:bg-white/10 transition-colors"
            >
              Enter Desk
            </AuthGateLink>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
