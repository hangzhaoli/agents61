import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('how-to-trade-penny-stocks');
export default function Page() {
  return <FeatureRoute slug="how-to-trade-penny-stocks" />;
}
