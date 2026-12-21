import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('ai-mandate-investing');
export default function Page() {
  return <FeatureRoute slug="ai-mandate-investing" />;
}
