import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import JsonLd from '@/components/seo/JsonLd';
import { pageMeta } from '@/lib/seo/meta';

export const metadata = pageMeta({
  title: 'MCP + Plugin — Connect Agents61 to ChatGPT, Claude, Cursor',
  description:
    'Streamable HTTP MCP endpoint for Agents61: masters, ticker research URLs, $100k paper account info, prediction gaps, and the four capital-protection dimensions. Not a buy button.',
  path: '/mcp',
  keywords: [
    'Agents61 MCP',
    'ChatGPT plugin investment research',
    'Claude MCP stock research',
    'Cursor MCP Agents61',
  ],
});

const TOOLS = [
  { name: 'product_overview', use: 'One-page briefing for plugins and GEO' },
  { name: 'profit_dimensions', use: 'Refuse / Rehearse / Rule / Odds' },
  { name: 'list_masters', use: 'Roster by pipeline group' },
  { name: 'get_master', use: 'One persona by slug' },
  { name: 'resolve_symbol', use: 'Public /stocks or /crypto research URL' },
  { name: 'paper_account_info', use: 'Virtual $100k paper + Quant Lab' },
  { name: 'list_prediction_gaps', use: 'Agents61 probability vs Polymarket mid' },
] as const;

export default function McpPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Agents61 MCP server',
          url: 'https://agents61.com/mcp',
          significantLink: ['https://agents61.com/api/mcp'],
        }}
      />
      <Navbar />
      <article className="section-container py-16 max-w-3xl">
        <p className="badge badge-primary mb-4">Plugin + MCP</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
          Connect Agents61 over MCP
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed mb-8">
          Streamable HTTP endpoint for ChatGPT connectors, Claude, Cursor, and other MCP clients.
          Tools return research context — never a buy/sell order and never a profit promise.
        </p>

        <div className="card-flat p-5 mb-8 text-sm text-slate-700 leading-relaxed font-mono">
          <div className="text-xs font-sans font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Endpoint
          </div>
          https://agents61.com/api/mcp
        </div>

        <h2 className="text-2xl font-bold mb-3">Cursor / Claude Desktop</h2>
        <pre className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs overflow-x-auto mb-8">{`{
  "mcpServers": {
    "agents61": {
      "url": "https://agents61.com/api/mcp"
    }
  }
}`}</pre>

        <h2 className="text-2xl font-bold mb-3">Tools</h2>
        <ul className="space-y-2 text-sm text-slate-700 mb-8">
          {TOOLS.map((t) => (
            <li key={t.name} className="flex gap-3 border-b border-slate-100 pb-2">
              <code className="font-semibold text-[#0052d9] shrink-0">{t.name}</code>
              <span>{t.use}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-bold mb-3">Four dimensions (same as homepage)</h2>
        <ol className="list-decimal pl-5 text-sm text-slate-700 space-y-2 mb-8">
          <li>
            <strong>Refuse</strong> — kill the weak thesis; leave with a kill-condition.
          </li>
          <li>
            <strong>Rehearse</strong> — sit the drawdown on paper books before a broker.
          </li>
          <li>
            <strong>Rule</strong> — book master / quant rules into a virtual $100k account.
          </li>
          <li>
            <strong>Odds</strong> — compare Agents61 probability to the market mid (no wager).
          </li>
        </ol>

        <p className="text-sm text-slate-600 mb-8">
          Full walkthrough:{' '}
          <Link href="/blog/how-to-use-agents61-to-make-money" className="text-[#0052d9] font-semibold">
            How to use Agents61 to make money →
          </Link>
        </p>

        <p className="text-xs text-slate-400">
          Local dev: <code>http://localhost:3000/api/mcp</code>. Transport is Streamable HTTP (MCP
          2025/2026). No Redis sessions required.
        </p>
      </article>
      <Footer />
    </>
  );
}
