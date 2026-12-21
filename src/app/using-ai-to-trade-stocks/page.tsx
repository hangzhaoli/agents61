import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('using-ai-to-trade-stocks');
export default function Page() {
  return <FeatureRoute slug="using-ai-to-trade-stocks" />;
}
