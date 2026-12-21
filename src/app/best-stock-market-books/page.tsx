import { BookRoute, bookMetadata } from '@/lib/seo/book-page';

export const metadata = bookMetadata('best-stock-market-books');
export default function Page() {
  return <BookRoute slug="best-stock-market-books" />;
}
