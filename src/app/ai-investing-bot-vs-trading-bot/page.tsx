import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('ai-investing-bot-vs-trading-bot');
export default function Page() {
  return <FeatureRoute slug="ai-investing-bot-vs-trading-bot" />;
}
