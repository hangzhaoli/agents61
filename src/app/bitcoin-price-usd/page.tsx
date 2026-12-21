import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('bitcoin-price-usd');
export default function Page() {
  return <FeatureRoute slug="bitcoin-price-usd" />;
}
