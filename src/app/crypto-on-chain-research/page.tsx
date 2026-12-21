import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('crypto-on-chain-research');
export default function Page() {
  return <FeatureRoute slug="crypto-on-chain-research" />;
}
