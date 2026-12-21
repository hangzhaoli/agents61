import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('warren-buffett-ai-agent');
export default function Page() {
  return <FeatureRoute slug="warren-buffett-ai-agent" />;
}
