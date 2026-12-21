import { getEventNewsDigest, hasTavilyKey } from '@/lib/llm/news-scan';
import { HOT_NEWS_FALLBACK, type HotNewsItem } from '@/lib/hot-news';
import { newsPromptFromHeadline } from '@/lib/desk-news-chat';

export const dynamic = 'force-dynamic';
export const revalidate = 1800;

const LIVE_QUERIES = [
  { q: 'US stock market news today', tag: 'US stocks' },
  { q: 'Federal Reserve interest rates markets', tag: 'Fed' },
  { q: 'AI semiconductor earnings news', tag: 'AI' },
];

const FRESH_MS = 10 * 24 * 60 * 60 * 1000;

/** "YYYY-MM-DD — fact — (source)" → the fact the reader should see. */
function parseBullet(bullet: string): { when?: string; fact: string; source?: string } {
  const cleaned = bullet.replace(/^recent\s*[—–-]\s*/i, '').trim();
  const dated = cleaned.match(/^(\d{4}-\d{2}-\d{2})\s*[—–-]\s*(.+)$/);
  if (!dated) return { fact: cleaned };
  let fact = dated[2].trim();
  let source: string | undefined;
  const sourced = fact.match(/^(.*?)\s*[—–-]\s*\(([^)]+)\)\s*$/);
  if (sourced) {
    fact = sourced[1].trim();
    source = sourced[2].trim();
  }
  return { when: dated[1], fact, source };
}

function freshEnough(when?: string): boolean {
  if (!when) return false;
  const t = Date.parse(`${when}T12:00:00Z`);
  if (Number.isNaN(t)) return false;
  const age = Date.now() - t;
  return age >= -24 * 60 * 60 * 1000 && age <= FRESH_MS;
}

function prettyWhen(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export async function GET() {
  const curated: HotNewsItem[] = HOT_NEWS_FALLBACK.map((n) => ({ ...n }));
  const live: HotNewsItem[] = [];

  if (hasTavilyKey()) {
    const digests = await Promise.all(
      LIVE_QUERIES.map(async ({ q, tag }) => {
        try {
          const digest = await getEventNewsDigest(q);
          return { tag, bullets: digest?.bullets ?? [] };
        } catch {
          return { tag, bullets: [] as string[] };
        }
      })
    );
    for (const { tag, bullets } of digests) {
      bullets.slice(0, 3).forEach((bullet, i) => {
        const parsed = parseBullet(bullet);
        if (!parsed.fact || !freshEnough(parsed.when)) return;
        const sentence = parsed.fact.split(/(?<=\.)\s/)[0]?.trim() || parsed.fact;
        const title = sentence.slice(0, 120);
        live.push({
          id: `live-${parsed.when}-${tag}-${i}`,
          title,
          blurb: parsed.fact.slice(0, 180),
          detail: parsed.fact,
          tags: [tag],
          prompt: newsPromptFromHeadline(title, parsed.fact),
          source: parsed.source || 'Web',
          when: prettyWhen(parsed.when!),
        });
      });
    }
  }

  return Response.json({
    live: Boolean(live.length),
    items: [...live, ...curated].slice(0, 16),
  });
}
