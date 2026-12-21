import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('ai-build-strategy');
export default function Page() {
  return <FeatureRoute slug="ai-build-strategy" />;
}
