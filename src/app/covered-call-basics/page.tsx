import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('covered-call-basics');
export default function Page() {
  return <FeatureRoute slug="covered-call-basics" />;
}
