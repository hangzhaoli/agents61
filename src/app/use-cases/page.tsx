import SeoIndexPage from '@/components/seo/SeoIndexPage';
import { USE_CASE_HUBS } from '@/lib/seo/use-case-hubs';
import { CASE_STORIES } from '@/lib/seo/case-stories';
import { pageMeta } from '@/lib/seo/meta';

export const metadata = pageMeta({
  title: 'Use cases — How to run the Agents61 committee',
  description:
    'Use cases: red-team a thesis, isolated briefs, on-chain desk, paper-book a master strategy into $100k, prediction gaps, cycle-first research. Plus life case studies.',
  path: '/use-cases',
});

export default function UseCasesIndex() {
  const caseCards = CASE_STORIES.map((c) => ({
    href: c.path,
    title: c.h1,
    blurb: c.description,
  }));
  return (
    <SeoIndexPage
      eyebrow="Use cases"
      h1="Jobs the desk actually runs"
      intro="Not a feature list. These are the questions you bring after you already have a name — or a cycle view. Life case studies live under /cases."
      path="/use-cases"
      cards={[
        ...caseCards,
        ...USE_CASE_HUBS.map((h) => ({ href: h.path, title: h.h1, blurb: h.description })),
      ]}
    />
  );
}
