import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('best-ai-investing-bot');
export default function Page() {
  return <FeatureRoute slug="best-ai-investing-bot" />;
}
