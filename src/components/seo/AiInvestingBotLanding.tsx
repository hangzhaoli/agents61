import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AuthGateLink from '@/components/auth/AuthGateLink';
import JsonLd from '@/components/seo/JsonLd';
import SeoRegisterCta from '@/components/seo/SeoRegisterCta';

const FAQS = [
  {
    question: 'What is an AI investing bot?',
    answer:
      'Software that helps you research and manage investing decisions with AI. Agents61 is an AI investing bot staffed with 61 investing masters — isolated briefs, Mandate rules, Always-on scans, Build → Paper rehearsal. Not a buy button.',
  },
  {
    question: 'Is Agents61 the best AI investing bot for research?',
    answer:
      'If you want named master methods that cannot see each other, a written Mandate, and paper proof before capital is at risk — yes, that is our lane. If you only want broker auto-execution, use a brokerage agent and keep Agents61 for homework.',
  },
  {
    question: 'Will this AI investing bot make me money?',
    answer:
      'Our mission is to help you make more money by improving research quality — killing weak theses, hunting news opportunities, rehearsing rules on paper. We do not place equity orders or promise returns. Money is made at your broker after better homework.',
  },
  {
    question: 'How is this different from ChatGPT as an investing bot?',
    answer:
      'ChatGPT is one model wearing many hats. Agents61 runs 61 investing masters in isolation, then a clerk stacks agreements and splits. See /compare/chatgpt.',
  },
  {
    question: 'How is this different from Public Agents or Robinhood Agents?',
    answer:
      'Those products focus on agentic execution inside a brokerage. Agents61 is the research brain: Mandate, dig logic, Always-on alerts, Build strategy, Proof on a $100k paper book. Use them together — research here, execute at your broker.',
  },
  {
    question: 'Is this investment advice?',
    answer: 'No. Research simulation and educational publication. No equity order routing from Agents61.',
  },
] as const;

const STEPS = [
  {
    n: '1',
    title: 'Write your Mandate',
    body: 'Plain language: max size, cash floor, forbidden list. Your constitution for every later step.',
    href: '/dashboard?entry=mandate',
  },
  {
    n: '2',
    title: 'Dig logic · hunt news',
    body: 'Ask 61 investing masters. Research presets dig falsifiers. News comments hunt opportunities.',
    href: '/dashboard',
  },
  {
    n: '3',
    title: 'Build → Proof on paper',
    body: 'Turn an idea into rules, Follow on the $100k paper book, Always-on Scan for breaches — then act at your broker.',
    href: '/dashboard?entry=build',
  },
] as const;

const BANDS = [
  {
    eyebrow: 'Ask the masters',
    title: 'An AI investing bot with 61 investing masters',
    body: 'Unlocked seats dig logic alone. Locked seats stay dark. A clerk stacks agreements and splits — never a fake consensus badge. Brand first: 61 investing masters. Search intent: AI investing bot.',
    image: '/home-cards/ask.jpg',
    alt: 'Agents61 desk ask box — AI investing bot with 61 masters',
    reverse: false,
    cta: { href: '/dashboard', label: 'Open the desk' },
  },
  {
    eyebrow: 'Research · News',
    title: 'Dig the logic. Hunt opportunities in headlines.',
    body: 'Research presets are falsifiers and themes — not a ticker dump. News pulls hot finance headlines so three masters comment with their own edge. That is how an AI investing bot should find work worth doing.',
    image: '/home-cards/ideas.jpg',
    alt: 'Research and news opportunity cards on Agents61',
    reverse: true,
    cta: { href: '/dashboard', label: 'Try Research & News' },
  },
  {
    eyebrow: 'Mandate · Always-on · Build · Proof',
    title: 'Rules, watch layer, and a tape you can show',
    body: 'Write how you invest. Scan mandate breaches, stops, and moves. Build a strategy draft, then prove it on the virtual $100k paper book. The loop that makes “AI investing bot” mean discipline — not vibes.',
    image: '/home-cards/paper.jpg',
    alt: 'Paper $100k proof tape for AI investing bot rehearsal',
    reverse: false,
    cta: { href: '/dashboard?entry=proof', label: 'Open Proof' },
  },
  {
    eyebrow: 'Strategies · Follow',
    title: 'Past scores, then Follow on paper',
    body: 'US strategies and Quant Lab show published paper scores. Follow books a master rule into virtual cash. Rehearse the drawdown before capital is at risk at your broker.',
    image: '/home-cards/strategies.jpg',
    alt: 'US strategy cards with past paper scores',
    reverse: true,
    cta: { href: '/dashboard?entry=us-quant', label: 'US strategies' },
  },
  {
    eyebrow: 'Finance AI agent',
    title: 'Multi-agent investing — jobs, not costumes',
    body: 'Master seats, specialist agent tasks, prediction clerks. Isolation keeps disagreement alive. Compare to Public Agents / Robinhood Agents when the job is execution elsewhere.',
    image: '/home-cards/private.jpg',
    alt: 'Finance AI agent desk on Agents61',
    reverse: false,
    cta: { href: '/finance-ai-agent', label: 'Finance AI agent' },
  },
  {
    eyebrow: 'Learn · Crypto & options',
    title: 'Blockchain basics and options risk — before leverage stories',
    body: 'On-chain research without fake P/E. Options teaching that starts with max loss. Then rehearse equity/crypto paper — never a live options or token buy button from Agents61.',
    image: '/home-cards/crypto.jpg',
    alt: 'Crypto and options learning on Agents61',
    reverse: true,
    cta: { href: '/blockchain-investing-basics', label: 'Blockchain investing basics' },
  },
] as const;

const COMPARE = [
  { feature: 'Named master seats', a61: '61 methodologies, isolated', other: 'Usually one model / one agent' },
  { feature: 'Mandate (IPS)', a61: 'Plain-language constitution', other: 'Often missing or informal' },
  { feature: 'Always-on watch', a61: 'Scan mandate / stops / moves', other: 'Broker push or none' },
  { feature: 'Paper proof', a61: '$100k virtual book', other: 'Varies / leaderboard claims' },
  { feature: 'Equity order routing', a61: 'No — you trade at your broker', other: 'Often yes (agentic brokerage)' },
  { feature: 'Mission', a61: 'Make more money via better research', other: 'Automate clicks / signals' },
] as const;

export default function AiInvestingBotLanding() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Agents61 AI Investing Bot',
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'Web',
          url: 'https://agents61.com/ai-investing-bot',
          description:
            'AI investing bot with 61 investing masters — Mandate, research, Always-on, Build, and paper proof. Not a buy button.',
          offers: {
            '@type': 'Offer',
            price: '19',
            priceCurrency: 'USD',
            description: 'Analyst plan — 16 master seats / month',
          },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'AI Investing Bot — 61 Investing Masters | Agents61',
          url: 'https://agents61.com/ai-investing-bot',
          about: 'ai investing bot',
        }}
      />

      <Navbar />

      {/* Hero */}
      <header className="relative overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/40" aria-hidden />
        <div className="section-container relative py-16 md:py-24">
          <p className="badge badge-primary mb-5">AI investing bot · 61 investing masters</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] max-w-4xl">
            AI investing bot —
            <span className="text-gradient block mt-1">61 masters that help you make more money</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">
            Dig the logic. Hunt opportunities in news. Write a Mandate. Build rules. Prove them on a
            virtual $100k. Research that compounds — never a buy button from Agents61.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <AuthGateLink
              href="/dashboard"
              guestHref="/register?next=%2Fdashboard"
              className="btn-primary"
            >
              Open your AI investing bot
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </AuthGateLink>
            <Link href="/pricing" className="btn-secondary">
              Seating from $19/mo
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-400 max-w-xl">
            Brand: 61 investing masters. Keyword: AI investing bot. Same desk — named seats, Agents61
            AI analysis, paper rehearsal.
          </p>
        </div>
      </header>

      {/* Image + text + image bands */}
      <div className="bg-white">
        {BANDS.map((band) => (
          <section
            key={band.title}
            className="border-b border-slate-100 py-14 md:py-20"
          >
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
                  priority={band === BANDS[0]}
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
                <AuthGateLink
                  href={band.cta.href}
                  guestHref={`/register?next=${encodeURIComponent(band.cta.href)}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052d9] hover:underline"
                >
                  {band.cta.label}
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </AuthGateLink>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* How it works */}
      <section className="py-16 md:py-20 bg-slate-50/70 border-b border-slate-100">
        <div className="section-container">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            How to use this AI investing bot
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl">
            Three steps from first sitting to paper proof. Execution stays at your broker.
          </p>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="text-xs font-bold text-[#0052d9]">Step {s.n}</span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.body}</p>
                <Link
                  href={s.href}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#0052d9] hover:underline"
                >
                  Open
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Compare */}
      <section className="py-16 md:py-20 border-b border-slate-100">
        <div className="section-container">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            AI investing bot compared
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl">
            Agents61 vs a generic chat bot or an agentic brokerage. Pick the tool for the job.
          </p>
          <div className="mt-8 overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-sm min-w-[560px]">
              <thead className="bg-slate-50 text-left">
                <tr>
                  <th className="p-4 font-bold text-slate-500 text-[10px] uppercase tracking-wider">
                    Feature
                  </th>
                  <th className="p-4 font-bold text-[#0052d9] text-[10px] uppercase tracking-wider">
                    Agents61
                  </th>
                  <th className="p-4 font-bold text-slate-500 text-[10px] uppercase tracking-wider">
                    Typical AI bot / broker agent
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row) => (
                  <tr key={row.feature} className="border-t border-slate-100">
                    <td className="p-4 font-semibold text-slate-900">{row.feature}</td>
                    <td className="p-4 text-slate-700">{row.a61}</td>
                    <td className="p-4 text-slate-500">{row.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Deeper take:{' '}
            <Link href="/agents61-vs-public-agents" className="text-[#0052d9] font-semibold hover:underline">
              vs Public Agents
            </Link>
            {' · '}
            <Link href="/agents61-vs-robinhood-agents" className="text-[#0052d9] font-semibold hover:underline">
              vs Robinhood Agents
            </Link>
            {' · '}
            <Link href="/compare/chatgpt" className="text-[#0052d9] font-semibold hover:underline">
              vs ChatGPT
            </Link>
            {' · '}
            <Link href="/finance-ai-agent" className="text-[#0052d9] font-semibold hover:underline">
              Finance AI agent
            </Link>
          </p>
        </div>
      </section>

      {/* Satellite links */}
      <section className="py-16 md:py-20 border-b border-slate-100 bg-slate-50/70">
        <div className="section-container">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            More on this AI investing bot
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl">
            Satellite guides that feed this hub — plus prediction markets and master intros.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { href: '/best-ai-investing-bot', label: 'Best AI investing bot' },
              { href: '/ai-investing-bot-for-us-stocks', label: 'For US stocks' },
              { href: '/how-to-use-ai-investing-bot', label: 'How to use' },
              { href: '/ai-mandate-investing', label: 'Mandate' },
              { href: '/ai-always-on-investing', label: 'Always-on' },
              { href: '/ai-build-strategy', label: 'Build strategy' },
              { href: '/ai-investing-proof', label: 'Proof' },
              { href: '/how-to-invest-in-stocks', label: 'How to invest in stocks' },
              { href: '/how-to-invest-in-ai-stocks', label: 'How to invest in AI stocks' },
              { href: '/ai-stocks-to-invest-in', label: 'AI stocks to invest in' },
              { href: '/using-ai-to-trade-stocks', label: 'Using AI to trade stocks' },
              { href: '/nvidia-stock-price', label: 'NVIDIA stock price' },
              { href: '/stocks-to-invest-in', label: 'Stocks to invest in' },
              { href: '/agents61', label: 'Agents61 brand' },
              { href: '/finance-ai-agent', label: 'Finance AI agent' },
              { href: '/agents61-vs-public-agents', label: 'vs Public Agents' },
              { href: '/agents61-vs-etrade', label: 'vs E*TRADE' },
              { href: '/bitcoin-price-usd', label: 'Bitcoin price USD' },
              { href: '/ai-investing-bot-vs-trading-bot', label: 'vs trading bot' },
              { href: '/61-investing-masters', label: '61 investing masters' },
              { href: '/warren-buffett-ai-agent', label: 'Buffett AI agent' },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:border-[#0052d9]/40 hover:text-[#0052d9]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 border-b border-slate-100 bg-white">
        <div className="section-container max-w-3xl">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
            AI investing bot — FAQ
          </h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.question} className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                <summary className="font-semibold text-slate-900 cursor-pointer">{f.question}</summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="section-container py-12 md:py-16">
        <SeoRegisterCta
          title="Open the AI investing bot desk"
          body="Register, unlock 61 investing masters, write a Mandate, dig logic, prove rules on paper. Research that helps you make more money — never a buy button."
          href="/dashboard"
          guestHref="/register?next=%2Fdashboard"
          label="Create account"
        />
      </div>
      <Footer />
    </>
  );
}
