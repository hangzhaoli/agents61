/**
 * Desk destinations that used to live in a second left column.
 * Default landing is Ask the committee (analyze). Clerk stays on the account cluster.
 */

export type WorkspaceEntry =
  | 'clerk'
  | 'discover'
  | 'analyze'
  | 'crypto'
  | 'us-quant'
  | 'lineup'
  | 'watchlist'
  | 'private'
  | 'quant'
  | 'paper';

export const DESK_ENTRIES: {
  id: Exclude<WorkspaceEntry, 'clerk'>;
  title: string;
  subtitle: string;
}[] = [
  { id: 'analyze', title: 'Ask the committee', subtitle: 'Question → committee briefs' },
  { id: 'discover', title: 'Opportunity board', subtitle: 'Trend · cycle · dual track' },
  { id: 'crypto', title: 'Blockchain assets', subtitle: 'On-chain board · paper perps' },
  { id: 'us-quant', title: 'US quant', subtitle: 'Equity paper contracts' },
  { id: 'private', title: 'Private desk', subtitle: 'Anduril · Stripe · OpenAI' },
  { id: 'quant', title: 'Quant Lab', subtitle: 'Master → Python backtest' },
  { id: 'paper', title: 'Paper $100k', subtitle: 'Strategy book · live marks' },
  { id: 'watchlist', title: 'Watchlist', subtitle: 'Alerts by plan tier' },
  { id: 'lineup', title: 'Lineup & screen', subtitle: 'Pick masters, then a market' },
];

export function parseWorkspaceEntry(raw: string | null): WorkspaceEntry {
  if (
    raw === 'analyze' ||
    raw === 'discover' ||
    raw === 'crypto' ||
    raw === 'us-quant' ||
    raw === 'lineup' ||
    raw === 'watchlist' ||
    raw === 'private' ||
    raw === 'quant' ||
    raw === 'paper'
  ) {
    return raw;
  }
  // Agent-platform default: Ask the committee (not Clerk / marketing home).
  return 'analyze';
}
