import { NextResponse } from 'next/server';
import sitemap from '@/app/sitemap';
import { sitemapXml } from '@/lib/seo/sitemap-xml';

export const dynamic = 'force-static';

export function GET() {
  // Keep the indexable prediction inventory intentionally small until each
  // market has a real report snapshot and a trustworthy freshness timestamp.
  const entries = sitemap().filter((entry) => {
    const path = new URL(entry.url).pathname;
    return path === '/predictions' || path === '/predictions/scanner' || path === '/predictions/watchlist';
  });
  return new NextResponse(sitemapXml(entries), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
