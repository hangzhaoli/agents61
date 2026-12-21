import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('options-trading-basics');
export default function Page() {
  return <FeatureRoute slug="options-trading-basics" />;
}
