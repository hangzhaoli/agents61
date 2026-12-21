import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('nvidia-stock-price');
export default function Page() {
  return <FeatureRoute slug="nvidia-stock-price" />;
}
