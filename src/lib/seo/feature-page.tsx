import SeoHubPage from '@/components/seo/SeoHubPage';
import { getFeatureHub } from '@/lib/seo/feature-hubs';
import { pageMeta } from '@/lib/seo/meta';
import { notFound } from 'next/navigation';

export function featureMetadata(slug: string) {
  const hub = getFeatureHub(slug);
  if (!hub) return {};
  const overrides: Record<string, { title: string; description: string }> = {
    'what-is-a-probability-gap': {
      title: 'Probability Gap Explained: Market Odds vs Agents61 Research',
      description:
        'A Probability Gap is the difference between Agents61 research and a prediction market YES price. See the formula, a worked example, and why it is not a guaranteed edge.',
    },
    'bitcoin-price-usd': {
      title: 'Bitcoin Price USD: Where to Check BTC-USD and What Research Adds',
      description:
        'Check the live Bitcoin price in USD on a quote venue, then use Agents61 for custody, miner, ETF-flow, policy, and on-chain research. No price widget or buy button.',
    },
  };
  const override = overrides[slug];
  return pageMeta({
    title: override?.title ?? hub.title,
    description: override?.description ?? hub.description,
    path: hub.path,
    keywords: [hub.keyword],
  });
}

export function FeatureRoute({ slug }: { slug: string }) {
  const hub = getFeatureHub(slug);
  if (!hub) notFound();
  return <SeoHubPage hub={hub} />;
}
