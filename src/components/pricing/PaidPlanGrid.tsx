'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { MARKETING_PLAN_IDS, PLANS, type PaidPlanId } from '@/lib/tiers';

import { useState } from 'react';
import { listAmountForSku } from '@/lib/flash-offer';
import { monthlyIncludedCredits } from '@/lib/billing/credit-pricing';

export default function PaidPlanGrid({ highlight = 'principal' }: { highlight?: PaidPlanId }) {
  const [annual, setAnnual] = useState(false);
  const interval = annual ? 'yearly' : 'monthly';
  return (
    <>
      <div role="group" aria-label="Billing frequency" className="mb-4 flex justify-center gap-1">
        {['Monthly', 'Yearly'].map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={Boolean(i) === annual}
            onClick={() => setAnnual(Boolean(i))}
            className={`rounded-lg px-5 py-2 text-sm font-semibold ${
              Boolean(i) === annual ? 'bg-[#0a2143] text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 pt-5">
        {MARKETING_PLAN_IDS.map((id) => {
          const plan = PLANS[id];
          const featured = id === highlight;
          return (
            <div
              key={id}
              className={`card p-6 flex flex-col relative overflow-visible ${
                featured ? 'border-[#0052d9] border-2 pt-8 shadow-lg shadow-[#0052d9]/10' : ''
              }`}
            >
              {featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="badge bg-[#0052d9] text-white shadow-md px-3 whitespace-nowrap">
                    Most popular
                  </div>
                </div>
              )}
              <div
                className={`text-sm font-semibold uppercase tracking-wider mb-1 ${
                  featured ? 'text-[#0052d9]' : 'text-slate-500'
                }`}
              >
                {plan.name}
              </div>
              <div className="text-xs font-semibold text-slate-400 mb-3">{plan.style}</div>
              <div className="text-sm font-bold text-slate-900 mb-2">{plan.seats} seats</div>
              <div className="flex flex-wrap items-baseline gap-1 mb-1">
                <span className="text-3xl font-extrabold text-slate-900">
                  ${Number(listAmountForSku(id, interval)).toLocaleString('en-US')}
                </span>
                <span className="text-slate-500">{annual ? '/year' : '/month'}</span>
              </div>
              <div className="text-sm text-slate-500 mb-3">
                {annual ? 'Billed annually' : plan.yearly}
              </div>
              <p className="mb-3 font-semibold text-sm text-[#174fba]">
                {monthlyIncludedCredits(id).toLocaleString('en-US')} credits / month
              </p>
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">{plan.tagline}</p>
              <ul className="space-y-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle
                      className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={`/checkout/waffo?plan=${id}&interval=${interval}`}
                className={`mt-7 justify-center ${featured ? 'btn-primary' : 'btn-secondary'}`}
              >
                Choose {plan.name}
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}
