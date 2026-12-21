import { BookRoute, bookMetadata } from '@/lib/seo/book-page';

export const metadata = bookMetadata('best-finance-books');
export default function Page() {
  return <BookRoute slug="best-finance-books" />;
}
