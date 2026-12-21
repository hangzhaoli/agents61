import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('how-to-use-ai-investing-bot');
export default function Page() {
  return <FeatureRoute slug="how-to-use-ai-investing-bot" />;
}
