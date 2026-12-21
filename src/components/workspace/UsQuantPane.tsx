'use client';

import Link from 'next/link';
import ContractStrategyDesk from '@/components/crypto/ContractStrategyDesk';

export default function UsQuantPane() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#0052d9]/15 bg-blue-50/40 p-5">
        <div className="badge badge-primary mb-2">What to do here</div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
          US stock strategies — see the score, then follow
        </h2>
        <ol className="mt-3 text-sm text-slate-700 space-y-1.5 list-decimal pl-5 max-w-2xl">
          <li>Pick a style (Shares / Contract / Options wheel) and a ticker.</li>
          <li>Read the past paper return, drawdown, and win rate.</li>
          <li>
            Click <strong>Follow on $100k paper</strong> — books ~10% of your virtual cash. No real order.
          </li>
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/dashboard?entry=paper" className="btn-primary text-sm">
            Open my $100k paper
          </Link>
          <Link href="/research/us-quant" className="btn-secondary text-sm">
            Public US quant page
          </Link>
        </div>
      </div>
      <ContractStrategyDesk book="equity" />
    </div>
  );
}
