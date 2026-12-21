import CaseStoryPage from '@/components/seo/CaseStoryPage';
import { getCaseStory } from '@/lib/seo/case-stories';
import { pageMeta } from '@/lib/seo/meta';
import { notFound } from 'next/navigation';

const SLUG = 'priya-kindergarten-ai';
const story = getCaseStory(SLUG);

export const metadata = story
  ? pageMeta({
      title: story.title,
      description: story.description,
      path: story.path,
      keywords: [
        story.keyword,
        'AI investing case study',
        'Mandate investing',
        'Agents61',
      ],
    })
  : {};

export default function PriyaCasePage() {
  if (!story) notFound();
  return <CaseStoryPage story={story} />;
}
