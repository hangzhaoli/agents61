import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('ai-investing-proof');
export default function Page() {
  return <FeatureRoute slug="ai-investing-proof" />;
}
