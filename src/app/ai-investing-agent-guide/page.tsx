import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('ai-investing-agent-guide');

export default function Page() {
  return <FeatureRoute slug="ai-investing-agent-guide" />;
}
