import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('finance-ai-agent');
export default function Page() {
  return <FeatureRoute slug="finance-ai-agent" />;
}
