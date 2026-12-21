import BookHubPage from '@/components/seo/BookHubPage';
import { getBookHub } from '@/lib/seo/book-hubs';
import { pageMeta } from '@/lib/seo/meta';
import { notFound } from 'next/navigation';

export function bookMetadata(slug: string) {
  const hub = getBookHub(slug);
  if (!hub) return {};
  return pageMeta({
    title: hub.title,
    description: hub.description,
    path: hub.path,
    keywords: [hub.keyword, 'finance books', 'investing books', 'Agents61'],
  });
}

export function BookRoute({ slug }: { slug: string }) {
  const hub = getBookHub(slug);
  if (!hub) notFound();
  return <BookHubPage hub={hub} />;
}
