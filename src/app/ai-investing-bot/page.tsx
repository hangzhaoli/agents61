import AiInvestingBotLanding from '@/components/seo/AiInvestingBotLanding';
import { pageMeta } from '@/lib/seo/meta';

export const metadata = pageMeta({
  title: 'AI Investing Bot — 61 Investing Masters Research Desk',
  description:
    'AI investing bot with 61 investing masters. Dig logic, hunt news opportunities, write a Mandate, Build rules, prove on a $100k paper book. Research that helps you make more money. Not a buy button.',
  path: '/ai-investing-bot',
  keywords: [
    'ai investing bot',
    'AI investing bot',
    'best AI investing bot',
    'AI investment bot',
    'AI investing agent',
    '61 investing masters',
    'AI stock investing bot',
  ],
});

export default function Page() {
  return <AiInvestingBotLanding />;
}
