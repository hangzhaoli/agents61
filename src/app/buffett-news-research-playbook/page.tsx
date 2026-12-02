import SeoHubPage from '@/components/seo/SeoHubPage';
import { BUFFETT_SEO_KEYWORDS, buffettNewsHub } from '@/lib/seo/buffett-news-hubs';
import { pageMeta } from '@/lib/seo/meta';

const hub = buffettNewsHub('buffett-news-research-playbook')!;

export const metadata = pageMeta({
  title: hub.title,
  description: hub.description,
  path: hub.path,
  keywords: [...BUFFETT_SEO_KEYWORDS],
});

export default function Page() {
  return <SeoHubPage hub={hub} />;
}
