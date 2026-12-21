import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('value-investing-ai-masters');
export default function Page() {
  return <FeatureRoute slug="value-investing-ai-masters" />;
}
