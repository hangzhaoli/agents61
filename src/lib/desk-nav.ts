/**
 * Research destinations in the left rail.
 * Default landing is Home — general entry + direct ask.
 */

export type WorkspaceEntry =
  | 'home'
  | 'run'
  | 'clerk'
  | 'discover'
  | 'analyze'
  | 'crypto'
  | 'us-quant'
  | 'lineup'
  | 'watchlist'
  | 'private'
  | 'quant'
  | 'paper'
  | 'mandate'
  | 'always-on'
  | 'proof'
  | 'build'
  | 'pred-gaps'
  | 'pred-scanner'
  | 'pred-watchlist'
  | 'pred-desk';

type DeskRailItem = {
  id: Exclude<WorkspaceEntry, 'clerk' | 'home' | 'run' | 'discover' | 'analyze' | 'lineup'>;
  title: string;
  subtitle: string;
};

/** H2–H4 investing loop — mandate → watch → proof → build */
export const LOOP_ENTRIES: DeskRailItem[] = [
  { id: 'mandate', title: 'Mandate', subtitle: 'How you invest · plain language' },
  { id: 'always-on', title: 'Always-on', subtitle: 'Watch news · prices · rules' },
  { id: 'proof', title: 'Proof', subtitle: 'Paper tape · past scores' },
  { id: 'build', title: 'Build strategy', subtitle: 'Idea → rules → paper' },
];

/** Prediction Markets functional modules (desk-embedded) */
export const PREDICTION_ENTRIES: DeskRailItem[] = [
  { id: 'pred-gaps', title: 'Top gaps', subtitle: 'Paste URL · analyze odds' },
  { id: 'pred-scanner', title: 'Market scanner', subtitle: 'Filter live Polymarket' },
  { id: 'pred-watchlist', title: 'Pred watchlist', subtitle: 'Saved markets' },
  { id: 'pred-desk', title: 'Pred trade desk', subtitle: 'Paper fills · gap rules' },
];

export const RESEARCH_CORE_ENTRIES: DeskRailItem[] = [
  { id: 'crypto', title: 'Crypto', subtitle: 'BTC / ETH board · paper perps' },
  { id: 'us-quant', title: 'US stock strategies', subtitle: 'Past scores · follow on paper' },
  { id: 'quant', title: 'Strategy lab', subtitle: 'Master templates · past scores · follow' },
  { id: 'paper', title: 'My $100k paper', subtitle: 'Follow a strategy · track paper P&L' },
  { id: 'private', title: 'Pre-IPO names', subtitle: 'Anduril · Stripe · OpenAI (research)' },
  { id: 'watchlist', title: 'Watchlist', subtitle: 'Names you are watching' },
];

/** Full research rail children when expanded */
export const RESEARCH_ENTRIES: DeskRailItem[] = [...PREDICTION_ENTRIES, ...RESEARCH_CORE_ENTRIES];

export const DESK_ENTRIES: DeskRailItem[] = [...LOOP_ENTRIES, ...RESEARCH_ENTRIES];

export function parseWorkspaceEntry(raw: string | null): WorkspaceEntry {
  // Ask masters + Find ideas + Lineup live on Home now.
  if (raw === 'discover' || raw === 'analyze' || raw === 'lineup') return 'home';
  if (raw === 'predictions') return 'pred-gaps';
  if (
    raw === 'home' ||
    raw === 'run' ||
    raw === 'crypto' ||
    raw === 'us-quant' ||
    raw === 'watchlist' ||
    raw === 'private' ||
    raw === 'quant' ||
    raw === 'paper' ||
    raw === 'clerk' ||
    raw === 'mandate' ||
    raw === 'always-on' ||
    raw === 'proof' ||
    raw === 'build' ||
    raw === 'pred-gaps' ||
    raw === 'pred-scanner' ||
    raw === 'pred-watchlist' ||
    raw === 'pred-desk'
  ) {
    return raw;
  }
  return 'home';
}
