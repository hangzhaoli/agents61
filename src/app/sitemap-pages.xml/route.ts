import { NextResponse } from 'next/server';
import sitemap from '@/app/sitemap';
import { sitemapXml } from '@/lib/seo/sitemap-xml';

export const dynamic = 'force-static';

export function GET() {
  const entries = sitemap().filter((entry) => {
    const path = new URL(entry.url).pathname;
    return !path.startsWith('/masters/') && !path.startsWith('/predictions/') && !path.startsWith('/stocks/') && !path.startsWith('/crypto/') && !path.startsWith('/private/');
  });
  return new NextResponse(sitemapXml(entries), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
