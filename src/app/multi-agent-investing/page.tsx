import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('multi-agent-investing');
export default function Page() {
  return <FeatureRoute slug="multi-agent-investing" />;
}
