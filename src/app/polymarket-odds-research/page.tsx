import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('polymarket-odds-research');
export default function Page() {
  return <FeatureRoute slug="polymarket-odds-research" />;
}
