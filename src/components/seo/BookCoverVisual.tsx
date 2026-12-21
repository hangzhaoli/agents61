import type { BookRec } from '@/lib/seo/book-catalog';

const PALETTE: Record<BookRec['category'], { from: string; to: string; accent: string }> = {
  investing: { from: '#0f172a', to: '#1e3a5f', accent: '#93c5fd' },
  stocks: { from: '#14532d', to: '#166534', accent: '#86efac' },
  economics: { from: '#1e1b4b', to: '#312e81', accent: '#c4b5fd' },
  'finance-textbook': { from: '#422006', to: '#78350f', accent: '#fcd34d' },
  behavioral: { from: '#3b0764', to: '#6b21a8', accent: '#e9d5ff' },
};

/** Typographic book plate — no outbound cover assets, no affiliate links. */
export default function BookCoverVisual({ book }: { book: BookRec }) {
  const p = PALETTE[book.category];
  return (
    <div
      className="relative aspect-[3/4] w-full max-w-sm mx-auto overflow-hidden rounded-2xl border border-slate-200 shadow-[0_16px_48px_rgba(15,23,42,0.12)]"
      style={{ background: `linear-gradient(160deg, ${p.from} 0%, ${p.to} 100%)` }}
      aria-hidden
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-3 opacity-40"
        style={{ background: `linear-gradient(180deg, ${p.accent}, transparent)` }}
      />
      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage:
          'repeating-linear-gradient(0deg, transparent, transparent 11px, #fff 11px, #fff 12px)',
      }} />
      <div className="relative flex h-full flex-col justify-between p-8 md:p-10 text-white">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">Agents61 reading</p>
        <div>
          <h3 className="text-2xl md:text-3xl font-extrabold leading-tight tracking-tight">{book.title}</h3>
          <p className="mt-4 text-sm md:text-base font-medium opacity-80">{book.author}</p>
        </div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: p.accent }}>
          {book.level} · {book.category.replace('-', ' ')}
        </p>
      </div>
    </div>
  );
}
