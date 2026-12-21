import type { MetadataRoute } from 'next';

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

export function sitemapXml(entries: MetadataRoute.Sitemap): string {
  const urls = entries
    .map((entry) => {
      const lastmod = entry.lastModified instanceof Date
        ? entry.lastModified.toISOString()
        : entry.lastModified;
      return [
        '<url>',
        `<loc>${escapeXml(entry.url)}</loc>`,
        lastmod ? `<lastmod>${escapeXml(String(lastmod))}</lastmod>` : '',
        entry.changeFrequency ? `<changefreq>${entry.changeFrequency}</changefreq>` : '',
        entry.priority != null ? `<priority>${entry.priority}</priority>` : '',
        '</url>',
      ].filter(Boolean).join('');
    })
    .join('');
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}
