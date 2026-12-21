import Link from 'next/link';
import { Ban, BookOpen, FlaskConical, Percent, ArrowRight } from 'lucide-react';

const DIMS = [
  {
    id: 'refuse',
    Icon: Ban,
    kicker: 'Refuse',
    title: 'Kill the weak thesis',
    body: 'Isolated seats dig the logic alone. You leave with a kill-condition — the fact that would make you sell — not a buy rating. Saving capital is the first way you make more money.',
    href: '/dashboard?entry=analyze',
    cta: 'Open Analyze',
    publicHref: '/learn/invert-a-thesis',
    publicLabel: 'How to invert',
  },
  {
    id: 'rehearse',
    Icon: BookOpen,
    kicker: 'Rehearse',
    title: 'Sit the drawdown on paper',
    body: 'US quant Shares / Contract / Wheel show the hole in dollars before a broker. A green curve is rehearsal — not income.',
    href: '/research/us-quant',
    cta: 'US quant books',
    publicHref: '/blog/how-to-use-agents61-to-make-money',
    publicLabel: 'Desk tutorial',
  },
  {
    id: 'rule',
    Icon: FlaskConical,
    kicker: 'Rule',
    title: 'Book master rules into $100k',
    body: 'Quant Lab screens a pool with timing masters, then books into a virtual $100k account and syncs research marks. Still no live order.',
    href: '/dashboard?entry=paper',
    cta: 'Paper $100k',
    publicHref: '/paper-trading-account',
    publicLabel: 'Product hub',
  },
  {
    id: 'odds',
    Icon: Percent,
    kicker: 'Odds',
    title: 'Separate story from the mid',
    body: 'Prediction Markets compare Agents61 probability to Polymarket YES%. Gaps are disagreement — never a Buy YES ticket.',
    href: '/predictions',
    cta: 'Prediction desk',
    publicHref: '/learn/probability-gap-research',
    publicLabel: 'Gap guide',
  },
] as const;

export default function ProfitDimensions() {
  return (
    <section id="how-you-win" className="pt-10 pb-16 md:pt-14 md:pb-24 border-b border-slate-100 bg-white">
      <div className="section-container">
        <div className="max-w-3xl mb-10">
          <div className="badge badge-primary mb-4">How 61 masters help you earn more</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Four dimensions — research that compounds
          </h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            Our mission is to help you make more money. Agents61 does not place trades. If capital
            compounds, it is at <em>your</em> broker — after refusal, rehearsal, a written rule, or
            clearer odds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DIMS.map((d) => (
            <article
              key={d.id}
              id={d.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0052d9]/10 text-[#0052d9]">
                  <d.Icon className="h-4 w-4" strokeWidth={2.25} />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0052d9]">
                  {d.kicker}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{d.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{d.body}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link href={d.href} className="inline-flex items-center gap-1 text-sm font-semibold text-[#0052d9] hover:underline">
                  {d.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link href={d.publicHref} className="text-sm text-slate-500 hover:text-[#0052d9] hover:underline">
                  {d.publicLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-slate-500">
          Full walkthrough:{' '}
          <Link
            href="/blog/how-to-use-agents61-to-make-money"
            className="font-semibold text-[#0052d9] hover:underline"
          >
            How to use Agents61 to make money →
          </Link>
        </p>
      </div>
    </section>
  );
}
