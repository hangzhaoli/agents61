import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('blockchain-investing-basics');
export default function Page() {
  return <FeatureRoute slug="blockchain-investing-basics" />;
}
