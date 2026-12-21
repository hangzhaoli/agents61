'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import MasterAvatar from '@/components/masters/MasterAvatar';
import { getMasterBySlug } from '@/lib/masters';
import { QUANT_MASTERS } from '@/lib/quant-lab/masters';
import { TEMPLATE_TRACK_RECORDS } from '@/lib/quant-lab/template-track-records';
import { isUnlocked, type PlanId } from '@/lib/tiers';
import type { QuantMasterSlug } from '@/lib/quant-lab/types';

function signed(n: number) {
  return `${n > 0 ? '+' : ''}${n.toFixed(1)}%`;
}

function tone(n: number) {
  if (n > 0) return 'text-emerald-700';
  if (n < 0) return 'text-red-600';
  return 'text-slate-700';
}

export default function StrategyTemplateCards({
  plan,
  onPickMaster,
}: {
  plan: PlanId;
  /** When set, picking a card also selects that master in the parent lab. */
  onPickMaster?: (slug: QuantMasterSlug) => void;
}) {
  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-end justify-between gap-2 mb-3">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Ready-made templates · past paper scores</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Research simulation — not live profit. Click Follow to book into your $100k paper account.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {TEMPLATE_TRACK_RECORDS.map((rec) => {
          const qm = QUANT_MASTERS.find((m) => m.slug === rec.masterSlug);
          const master = getMasterBySlug(rec.masterSlug);
          const unlocked = isUnlocked(plan, rec.masterSlug);
          if (!qm) return null;
          return (
            <article
              key={rec.masterSlug}
              className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col"
            >
              <div className="flex items-start gap-2 mb-2">
                {master && <MasterAvatar master={master} size="xs" />}
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">
                    {master?.nameEn ?? qm.label}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {rec.sampleTicker} · {rec.windowLabel}
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">{rec.blurb}</p>
              <div className="grid grid-cols-4 gap-2 mb-3">
                <Stat label="Return" value={signed(rec.totalReturnPct)} className={tone(rec.totalReturnPct)} />
                <Stat label="Max DD" value={`${rec.maxDrawdownPct.toFixed(0)}%`} className="text-slate-900" />
                <Stat label="Win %" value={`${rec.winRatePct}%`} className="text-slate-900" />
                <Stat label="Sharpe" value={rec.sharpe.toFixed(2)} className="text-slate-900" />
              </div>
              <div className="mt-auto flex flex-wrap gap-2">
                <Link
                  href={
                    unlocked
                      ? `/dashboard?entry=paper&master=${rec.masterSlug}&autostart=1`
                      : '/pricing'
                  }
                  className="btn-primary text-xs !py-2 !px-3"
                >
                  {unlocked ? 'Follow on $100k paper' : 'Unlock to follow'}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </Link>
                {onPickMaster && unlocked && (
                  <button
                    type="button"
                    onClick={() => onPickMaster(rec.masterSlug)}
                    className="btn-secondary text-xs !py-2 !px-3"
                  >
                    Open in lab
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ label, value, className }: { label: string; value: string; className: string }) {
  return (
    <div>
      <div className="text-[9px] uppercase tracking-wider text-slate-400">{label}</div>
      <div className={`text-xs font-bold ${className}`}>{value}</div>
    </div>
  );
}
