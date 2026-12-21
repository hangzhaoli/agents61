import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('openai-future-outlook');
export default function Page() {
  return <FeatureRoute slug="openai-future-outlook" />;
}
