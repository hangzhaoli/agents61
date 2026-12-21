import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('prediction-market-paper-trading');
export default function Page() {
  return <FeatureRoute slug="prediction-market-paper-trading" />;
}
