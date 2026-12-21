import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('what-is-a-probability-gap');
export default function Page() {
  return <FeatureRoute slug="what-is-a-probability-gap" />;
}
