import Link from 'next/link';
import BrandLogo from '@/components/brand/BrandLogo';
import AuthGateLink from '@/components/auth/AuthGateLink';

const FOOTER_SECTIONS = [
  {
    title: 'Product',
    links: [
      { label: 'Committee Desk', href: '/dashboard' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: 'Best AI investing bot', href: '/best-ai-investing-bot' },
      { label: 'How to use AI investing bot', href: '/how-to-use-ai-investing-bot' },
      { label: 'Mandate', href: '/ai-mandate-investing' },
      { label: 'Always-on', href: '/ai-always-on-investing' },
      { label: 'Proof', href: '/ai-investing-proof' },
      { label: 'Build strategy', href: '/ai-build-strategy' },
      { label: 'Agents61', href: '/agents61' },
      { label: 'Agents61 AI', href: '/agents61-ai' },
      { label: 'Finance AI agent', href: '/finance-ai-agent' },
      { label: 'Investment AI agent', href: '/investment-ai-agent' },
      { label: 'Multi-agent investing', href: '/multi-agent-investing' },
      { label: 'Prediction Markets', href: '/predictions' },
      { label: 'Probability Gap', href: '/what-is-a-probability-gap' },
      { label: 'Polymarket odds research', href: '/polymarket-odds-research' },
      { label: '61 investing masters', href: '/61-investing-masters' },
      { label: 'AI investment committee', href: '/ai-investment-committee' },
      { label: 'AI stock research', href: '/ai-stock-research' },
      { label: 'Stock analysis AI', href: '/stock-analysis-ai' },
      { label: 'Research simulation', href: '/investment-research-simulation' },
      { label: 'AI Quant Lab', href: '/ai-quant-lab' },
      { label: 'Paper $100k account', href: '/paper-trading-account' },
      { label: 'Quant Lab', href: '/quant-lab' },
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Kernel demo', href: '/demo' },
      { label: '61 Masters directory', href: '/masters' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'All solutions', href: '/solutions' },
      { label: 'Individual investors', href: '/solutions/individual-investors' },
      { label: 'Newsletter writers', href: '/solutions/newsletter-writers' },
      { label: 'Family offices', href: '/solutions/family-offices' },
      { label: 'Crypto researchers', href: '/solutions/crypto-researchers' },
      { label: 'Pre-IPO watchers', href: '/solutions/pre-ipo-watchers' },
      { label: 'All use cases', href: '/use-cases' },
      { label: 'Case studies', href: '/cases' },
      { label: 'Priya · kindergarten + AI', href: '/cases/priya-kindergarten-ai' },
    ],
  },
  {
    title: 'Compare',
    links: [
      { label: 'All comparisons', href: '/compare' },
      { label: 'vs Public Agents', href: '/agents61-vs-public-agents' },
      { label: 'vs Robinhood Agents', href: '/agents61-vs-robinhood-agents' },
      { label: 'vs E*TRADE', href: '/agents61-vs-etrade' },
      { label: 'vs trading bot', href: '/ai-investing-bot-vs-trading-bot' },
      { label: 'vs ChatGPT', href: '/compare/chatgpt' },
      { label: 'vs Seeking Alpha', href: '/compare/seeking-alpha' },
      { label: 'vs Yahoo Finance', href: '/compare/yahoo-finance' },
      { label: 'vs Koyfin', href: '/compare/koyfin' },
      { label: 'vs GuruFocus', href: '/compare/gurufocus' },
      { label: 'vs DeepTicker', href: '/compare/deepticker' },
      { label: 'vs TipRanks', href: '/compare/tipranks' },
      { label: 'vs Polymarket', href: '/compare/polymarket' },
      { label: 'vs Perplexity', href: '/compare/perplexity' },
      { label: 'Alternatives index', href: '/alternatives' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'Learn', href: '/learn' },
      { label: 'Guides index', href: '/guides' },
      { label: 'How to invest in stocks', href: '/how-to-invest-in-stocks' },
      { label: 'Stocks to invest in', href: '/stocks-to-invest-in' },
      { label: 'How to invest in AI stocks', href: '/how-to-invest-in-ai-stocks' },
      { label: 'AI stocks to invest in', href: '/ai-stocks-to-invest-in' },
      { label: 'Using AI to trade stocks', href: '/using-ai-to-trade-stocks' },
      { label: 'NVIDIA stock price', href: '/nvidia-stock-price' },
      { label: 'Anthropic AI outlook', href: '/anthropic-ai-outlook' },
      { label: 'OpenAI future outlook', href: '/openai-future-outlook' },
      { label: 'Small cap stocks', href: '/small-cap-stocks' },
      { label: 'Bitcoin price USD', href: '/bitcoin-price-usd' },
      { label: 'Best finance books', href: '/best-finance-books' },
      { label: 'Best investing books', href: '/best-investing-books' },
      { label: 'Best stock market books', href: '/best-stock-market-books' },
      { label: 'Best economics textbooks', href: '/best-economics-textbooks' },
      { label: 'Best finance textbooks', href: '/best-finance-textbooks' },
      { label: 'Options trading basics', href: '/options-trading-basics' },
      { label: 'Covered call basics', href: '/covered-call-basics' },
      { label: 'Options risk basics', href: '/options-risk-basics' },
      { label: 'Blockchain investing basics', href: '/blockchain-investing-basics' },
      { label: 'Bitcoin research desk', href: '/bitcoin-research-desk' },
      { label: 'Crypto on-chain research', href: '/crypto-on-chain-research' },
      { label: 'First sitting', href: '/learn/first-sitting' },
      { label: 'How to use the desk', href: '/blog/how-to-use-agents61-to-make-money' },
      { label: 'Research a stock in 20 min', href: '/learn/research-a-stock-in-20-minutes' },
      { label: 'Invert a thesis', href: '/learn/invert-a-thesis' },
      { label: 'Run $100k paper desk', href: '/learn/run-paper-100k-desk' },
      { label: 'Blog', href: '/blog' },
      { label: 'Method notes', href: '/blog/category/method' },
      { label: 'Compare notes', href: '/blog/category/compare' },
      { label: 'MCP + Plugin', href: '/mcp' },
    ],
  },
  {
    title: 'Markets',
    links: [
      { label: 'US Stocks', href: '/markets' },
      { label: 'US quant', href: '/research/us-quant' },
      { label: 'Paper book a strategy', href: '/use-cases/paper-book-a-master-strategy' },
      { label: 'Blockchain research', href: '/research/crypto' },
      { label: 'Blockchain investing basics', href: '/blockchain-investing-basics' },
      { label: 'Emerging markets', href: '/research/emerging' },
      { label: 'Private / pre-IPO', href: '/research/private' },
      { label: 'US ETFs', href: '/stocks/qqq' },
      { label: 'Bitcoin desk', href: '/crypto/btc' },
      { label: 'A-Shares (later)', href: '/markets#a-shares' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Press & link kit', href: '/press' },
      { label: 'Contact', href: '/contact' },
      { label: 'Affiliate', href: '/affiliate' },
      { label: 'Product brief (GitHub)', href: 'https://github.com/hangzhaoli/agents61' },
      { label: 'llms.txt', href: '/llms.txt' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Disclaimer', href: '/disclaimer' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'AI Disclosure', href: '/ai-disclosure' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="section-container py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8">
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-slate-900 mb-4">{section.title}</h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.label === 'Committee Desk' ? (
                      <AuthGateLink
                        href={link.href}
                        className="text-sm text-slate-500 hover:text-[#0052d9] transition-colors"
                      >
                        {link.label}
                      </AuthGateLink>
                    ) : link.href.startsWith('http') ? (
                      <a
                        href={link.href}
                        className="text-sm text-slate-500 hover:text-[#0052d9] transition-colors"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-slate-500 hover:text-[#0052d9] transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2 h-8">
              <BrandLogo variant="wordmark" className="h-8" />
            </Link>
            <p className="text-xs text-slate-400 text-center max-w-lg">
              Agents61 is a research simulation and educational publication. Not investment advice.
              No buy button. Publisher’s own 1940 Act positioning.
              All reports are AI-generated and do not constitute personalized recommendations.
              Past performance does not guarantee future results.
            </p>
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} Agents61. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
