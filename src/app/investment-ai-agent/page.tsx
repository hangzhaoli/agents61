import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('investment-ai-agent');
export default function Page() {
  return <FeatureRoute slug="investment-ai-agent" />;
}
