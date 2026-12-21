import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('how-to-invest-in-ai-stocks');
export default function Page() {
  return <FeatureRoute slug="how-to-invest-in-ai-stocks" />;
}
