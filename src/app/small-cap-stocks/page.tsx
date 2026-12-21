import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('small-cap-stocks');
export default function Page() {
  return <FeatureRoute slug="small-cap-stocks" />;
}
