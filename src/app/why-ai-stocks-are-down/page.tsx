import { FeatureRoute, featureMetadata } from '@/lib/seo/feature-page';

export const metadata = featureMetadata('why-ai-stocks-are-down');
export default function Page() {
  return <FeatureRoute slug="why-ai-stocks-are-down" />;
}
