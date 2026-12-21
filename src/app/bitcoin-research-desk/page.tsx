import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('bitcoin-research-desk');
export default function Page() {
  return <FeatureRoute slug="bitcoin-research-desk" />;
}
