import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('anthropic-ai-outlook');
export default function Page() {
  return <FeatureRoute slug="anthropic-ai-outlook" />;
}
