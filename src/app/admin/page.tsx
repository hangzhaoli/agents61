import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminIdentity } from '@/lib/admin/access';
import { getAdminSnapshot } from '@/lib/admin/snapshot';

export const metadata = {
  title: 'Agents61 admin',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

const STATUS_STYLE = {
  ready: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-800',
  blocked: 'border-red-200 bg-red-50 text-red-800',
} as const;

export default async function AdminPage() {
  const identity = await getAdminIdentity();
  if (!identity.email) redirect('/login?next=%2Fadmin');
  if (!identity.allowed) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white/5 p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">Agents61 admin</p>
          <h1 className="mt-3 text-3xl font-bold">Access unavailable</h1>
          <p className="mt-3 text-slate-300">This account is signed in, but it is not listed in ADMIN_EMAIL or ADMIN_EMAILS.</p>
          <Link className="mt-6 inline-flex rounded-lg bg-white px-4 py-2 font-semibold text-slate-900" href="/">Return home</Link>
        </div>
      </main>
    );
  }

  const snapshot = await getAdminSnapshot();
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">Agents61 admin</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Production control room</h1>
            <p className="mt-2 text-sm text-slate-400">Signed in as {identity.email}. Read-only checks for model, billing, persistence and SKU coverage.</p>
          </div>
          <Link href="/dashboard" className="inline-flex w-fit rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10">Open desk</Link>
        </header>

        <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ['Billing events', snapshot.counts.billingEvents],
            ['Credit ledger rows', snapshot.counts.creditRows],
            ['Watchlist rows', snapshot.counts.watchlistRows],
            ['Strategy rows', snapshot.counts.vaultRows],
            ['Product events', snapshot.counts.productEvents],
          ].map(([label, value]) => (
            <div key={String(label)} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-wider text-slate-400">{label}</p>
              <p className="mt-2 text-3xl font-bold tabular-nums">{value == null ? '—' : value}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-3 md:grid-cols-2">
          {snapshot.checks.map((check) => (
            <article key={check.key} className={`rounded-2xl border p-5 ${STATUS_STYLE[check.status]}`}>
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-bold">{check.label}</h2>
                <span className="rounded-full border border-current/20 px-2 py-1 text-[10px] font-bold uppercase tracking-wider">{check.status}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed opacity-85">{check.detail}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="font-bold">Waffo product mapping</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="text-xs uppercase tracking-wider text-slate-500"><tr><th className="pb-2">SKU</th><th className="pb-2">Monthly</th><th className="pb-2">Yearly</th></tr></thead>
              <tbody>
                {snapshot.skuCoverage.map((item) => <tr key={item.sku} className="border-t border-white/10"><td className="py-3 font-semibold">{item.sku}</td><td className="py-3">{item.monthly ? 'Mapped' : 'Missing'}</td><td className="py-3">{item.yearly ? 'Mapped' : 'Missing'}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>

        <p className="mt-6 text-xs text-slate-500">Snapshot generated {new Date(snapshot.generatedAt).toLocaleString('en-US')}</p>
      </div>
    </main>
  );
}
