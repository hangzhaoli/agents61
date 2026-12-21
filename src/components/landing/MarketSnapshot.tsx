import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getDeskQuotes, type DeskQuote } from '@/lib/data/desk-quotes';
import { PULSE_SYMBOLS } from '@/lib/landing-pulse';
import styles from './MarketSnapshot.module.css';

const names = {
  SPCX: 'SpaceX',
  AAPL: 'Apple',
  NVDA: 'NVIDIA',
  MSFT: 'Microsoft',
  QQQ: 'Invesco QQQ',
  'BTC-USD': 'Bitcoin',
};
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  signDisplay: 'exceptZero',
  minimumFractionDigits: 2,
});

export default async function MarketSnapshot() {
  const quotes = await getDeskQuotes([...PULSE_SYMBOLS]).catch(() => new Map<string, DeskQuote>());
  return (
    <section className={styles.band} aria-labelledby="market-snapshot">
      <div className="section-container">
        <header className={styles.heading}>
          <h2 id="market-snapshot">Market snapshot</h2>
          <span>Cached quotes · USD</span>
          <Link href="/markets">
            All markets <ArrowUpRight size={16} />
          </Link>
        </header>
        <ul className={styles.quotes}>
          {PULSE_SYMBOLS.map((symbol) => {
            const q = quotes.get(symbol);
            const label = symbol === 'BTC-USD' ? 'BTC' : symbol;
            const price = q?.price;
            const change = q?.changePct;
            return (
              <li key={symbol}>
                <b>{label}</b>
                <span>{names[symbol]}</span>
                {price != null && Number.isFinite(price) && price > 0 ? (
                  <div>
                    <strong>{usd.format(price)}</strong>
                    {change != null && Number.isFinite(change) && (
                      <small className={change < 0 ? styles.down : change > 0 ? styles.up : undefined}>
                        {percent.format(change)}
                      </small>
                    )}
                  </div>
                ) : (
                  <div>Quote unavailable</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
