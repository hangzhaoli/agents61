import type { MetadataRoute } from 'next';
import { MASTERS } from '@/lib/masters';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/lib/blog';
import { POPULAR_TICKERS } from '@/lib/popular-tickers';
import { PRIVATE_COMPANIES } from '@/lib/private-universe';
import { CRYPTO_ASSETS } from '@/lib/crypto-universe';
import { COMPARE_HUBS } from '@/lib/seo/compare-hubs';
import { SOLUTION_HUBS } from '@/lib/seo/solution-hubs';
import { USE_CASE_HUBS } from '@/lib/seo/use-case-hubs';
import { FEATURE_HUBS } from '@/lib/seo/feature-hubs';
import { BOOK_HUBS } from '@/lib/seo/book-hubs';
import { LEARN_GUIDES } from '@/lib/seo/learn-guides';
import { CASE_STORIES } from '@/lib/seo/case-stories';

const SITE_URL = 'https://agents61.com';
// Keep this stable between builds. Change it only when the corresponding public
// content actually changes so Search Console receives a useful freshness signal.
const RELEASE_LASTMOD = new Date('2026-12-20T00:00:00.000Z');

function contentDate(raw?: string): Date {
  if (!raw) return RELEASE_LASTMOD;
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? RELEASE_LASTMOD : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    '',
    '/about',
    '/features',
    '/ai-investing-agent-guide',
    '/how-it-works',
    '/compare',
    '/alternatives',
    '/solutions',
    '/use-cases',
    '/learn',
    '/guides',
    '/cases',
    '/for-llms',
    '/press',
    '/blog',
    '/contact',
    '/affiliate',
    '/markets',
    '/pipeline',
    '/methodology',
    '/cycle',
    '/demo',
    '/predictions',
    '/predictions/scanner',
    '/predictions/watchlist',
    '/masters',
    '/pricing',
    '/research/crypto',
    '/research/us-quant',
    '/research/emerging',
    '/research/private',
    '/quant-lab',
    '/disclaimer',
    '/privacy',
    '/terms',
    '/ai-disclosure',
    '/warren-buffett-death',
    '/berkshire-after-buffett',
    '/brk-b-after-buffett-death',
    '/buffett-news-research-playbook',
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: path.startsWith('/predictions') ? ('daily' as const) : ('weekly' as const),
    priority: path === '' ? 1 : path.startsWith('/predictions') ? 0.9 : 0.8,
  }));

  const featurePages = FEATURE_HUBS.map((h) => ({
    url: `${SITE_URL}${h.path}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const bookPages = BOOK_HUBS.map((h) => ({
    url: `${SITE_URL}${h.path}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const comparePages = COMPARE_HUBS.map((h) => ({
    url: `${SITE_URL}/compare/${h.slug}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const solutionPages = SOLUTION_HUBS.map((h) => ({
    url: `${SITE_URL}${h.path}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const useCasePages = USE_CASE_HUBS.map((h) => ({
    url: `${SITE_URL}${h.path}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const learnPages = LEARN_GUIDES.map((g) => ({
    url: `${SITE_URL}/learn/${g.slug}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const casePages = CASE_STORIES.map((c) => ({
    url: `${SITE_URL}${c.path}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const masterPages = MASTERS.map((m) => ({
    url: `${SITE_URL}/masters/${m.slug}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'weekly' as const,
    priority: 0.75,
  }));

  const blogPages = BLOG_POSTS.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: contentDate(p.date),
    changeFrequency: 'monthly' as const,
    priority: 0.65,
  }));

  const categoryPages = BLOG_CATEGORIES.map((c) => ({
    url: `${SITE_URL}/blog/category/${c}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }));

  const stockPages = POPULAR_TICKERS.map((t) => ({
    url: `${SITE_URL}/stocks/${t.symbol.toLowerCase()}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'weekly' as const,
    priority: 0.75,
  }));

  const privatePages = PRIVATE_COMPANIES.map((c) => ({
    url: `${SITE_URL}/private/${c.slug}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const cryptoPages = CRYPTO_ASSETS.map((a) => ({
    url: `${SITE_URL}/crypto/${a.symbol.toLowerCase()}`,
    lastModified: RELEASE_LASTMOD,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...featurePages,
    ...bookPages,
    ...comparePages,
    ...solutionPages,
    ...useCasePages,
    ...learnPages,
    ...casePages,
    ...masterPages,
    ...stockPages,
    ...privatePages,
    ...cryptoPages,
    ...blogPages,
    ...categoryPages,
    {
      url: `${SITE_URL}/llms.txt`,
      lastModified: RELEASE_LASTMOD,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/llms-full.txt`,
      lastModified: RELEASE_LASTMOD,
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/.well-known/llms.txt`,
      lastModified: RELEASE_LASTMOD,
      changeFrequency: 'weekly' as const,
      priority: 0.4,
    },
  ];
}
