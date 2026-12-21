import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('options-risk-basics');
export default function Page() {
  return <FeatureRoute slug="options-risk-basics" />;
}
