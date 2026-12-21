/**
 * Home hub cards — Lovart / Clico layout with finance atmosphere posters.
 */

import type { WorkspaceEntry } from '@/lib/desk-nav';

export type HomeModuleId =
  | 'mandate'
  | 'always-on'
  | 'proof'
  | 'build'
  | 'predictions'
  | 'ai-bot'
  | 'strategies'
  | 'paper'
  | 'crypto'
  | 'private';

export type HomeModule = {
  id: HomeModuleId;
  label: string;
  cardTitle: string;
  blurb: string;
  entry: WorkspaceEntry;
  href?: string;
  face: string;
  agentLine: string;
  image: string;
  /** Master slugs shown as agent chips on the poster */
  agents: string[];
};

export const HOME_MODULES: HomeModule[] = [
  {
    id: 'mandate',
    label: 'Mandate',
    cardTitle: 'Mandate',
    blurb: 'Write how you invest — max size, cash floor, forbidden list.',
    entry: 'mandate',
    face: 'Your constitution',
    agentLine: 'Plain language · enforceable limits',
    image: '/home-cards/ideas.jpg',
    agents: ['warren-buffett', 'seth-klarman', 'ray-dalio'],
  },
  {
    id: 'always-on',
    label: 'Always-on',
    cardTitle: 'Always-on',
    blurb: 'Scan news, prices, stops, and mandate breaches into an inbox.',
    entry: 'always-on',
    face: 'Watch layer',
    agentLine: 'News · prices · rules',
    image: '/home-cards/ask.jpg',
    agents: ['stanley-druckenmiller', 'paul-tudor-jones', 'ed-seykota'],
  },
  {
    id: 'proof',
    label: 'Proof',
    cardTitle: 'Proof',
    blurb: 'Paper tape, past scores, loop checklist — show it works.',
    entry: 'proof',
    face: 'Show the tape',
    agentLine: 'Paper · templates · checklist',
    image: '/home-cards/paper.jpg',
    agents: ['ed-thorp', 'jim-simons', 'william-oneil'],
  },
  {
    id: 'build',
    label: 'Build',
    cardTitle: 'Build strategy',
    blurb: 'Idea → entry/exit/size → Quant Lab or Paper Follow.',
    entry: 'build',
    face: 'Idea to rules',
    agentLine: 'Agents61 AI · then rehearse',
    image: '/home-cards/strategies.jpg',
    agents: ['william-oneil', 'jesse-livermore', 'mark-minervini'],
  },
  {
    id: 'predictions',
    label: 'Predictions',
    cardTitle: 'Prediction Markets',
    blurb: 'Top gaps, scanner, watchlist, paper trade desk — inside the desk.',
    entry: 'pred-gaps',
    face: 'Odds vs mid',
    agentLine: 'Gaps · scanner · paper desk',
    image: '/home-cards/ideas.jpg',
    agents: ['ray-dalio', 'ed-thorp', 'stanley-druckenmiller'],
  },
  {
    id: 'ai-bot',
    label: '61 Masters',
    cardTitle: '61 investing masters',
    blurb: 'Dig logic · hunt opportunities — research that helps you make more money.',
    entry: 'home',
    face: '61 investing masters',
    agentLine: 'Buffett · Lynch · Wood · Dalio',
    image: '/home-cards/ask.jpg',
    agents: ['warren-buffett', 'peter-lynch', 'cathie-wood', 'ray-dalio'],
  },
  {
    id: 'strategies',
    label: 'Strategies',
    cardTitle: 'US strategies',
    blurb: 'Timing agents show past paper scores — then Follow.',
    entry: 'us-quant',
    face: 'Paper track record',
    agentLine: "O'Neil · Livermore · Seykota",
    image: '/home-cards/strategies.jpg',
    agents: ['william-oneil', 'jesse-livermore', 'ed-seykota'],
  },
  {
    id: 'paper',
    label: 'Paper $100k',
    cardTitle: 'Paper $100k',
    blurb: 'Book a master rule into virtual cash. Agents rehearse — you decide.',
    entry: 'paper',
    face: 'Virtual book',
    agentLine: 'Quant agents · live marks',
    image: '/home-cards/paper.jpg',
    agents: ['ed-thorp', 'william-oneil', 'mark-minervini'],
  },
  {
    id: 'crypto',
    label: 'Crypto',
    cardTitle: 'Crypto board',
    blurb: 'On-chain agents for BTC / ETH — no fake equity multiple.',
    entry: 'crypto',
    face: 'On-chain desk',
    agentLine: 'Crypto research agents',
    image: '/home-cards/crypto.jpg',
    agents: ['cathie-wood', 'stanley-druckenmiller', 'ed-thorp'],
  },
  {
    id: 'private',
    label: 'Pre-IPO',
    cardTitle: 'Pre-IPO research',
    blurb: 'Private-market agents on secondary marks — research only.',
    entry: 'private',
    face: 'Private marks',
    agentLine: 'Pre-IPO research agents',
    image: '/home-cards/private.jpg',
    agents: ['bill-ackman', 'seth-klarman', 'carl-icahn'],
  },
];

export const HOME_TABS = [
  { id: 'ideas', label: 'Research' },
  { id: 'news', label: 'News' },
  { id: 'masters', label: 'Masters' },
  { id: 'tools', label: 'Tools' },
] as const;

export type HomeTabId = (typeof HOME_TABS)[number]['id'];

export function modulesForTab(tab: HomeTabId): HomeModule[] {
  if (tab === 'ideas' || tab === 'news' || tab === 'masters') return [];
  return HOME_MODULES;
}
