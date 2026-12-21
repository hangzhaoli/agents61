import { BookRoute, bookMetadata } from '@/lib/seo/book-page';

export const metadata = bookMetadata('best-investing-books');
export default function Page() {
  return <BookRoute slug="best-investing-books" />;
}
