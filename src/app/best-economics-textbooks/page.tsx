import { BookRoute, bookMetadata } from '@/lib/seo/book-page';

export const metadata = bookMetadata('best-economics-textbooks');
export default function Page() {
  return <BookRoute slug="best-economics-textbooks" />;
}
