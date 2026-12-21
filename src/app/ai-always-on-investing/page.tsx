import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('ai-always-on-investing');
export default function Page() {
  return <FeatureRoute slug="ai-always-on-investing" />;
}
