import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('stocks-to-invest-in');
export default function Page() {
  return <FeatureRoute slug="stocks-to-invest-in" />;
}
