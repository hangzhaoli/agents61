import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('ai-stocks-to-invest-in');
export default function Page() {
  return <FeatureRoute slug="ai-stocks-to-invest-in" />;
}
