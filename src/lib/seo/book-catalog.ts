/**
 * Book recommendations — image plate + text intro.
 * Outbound store links intentionally omitted for now.
 */

export type BookCategory =
  | 'investing'
  | 'stocks'
  | 'economics'
  | 'finance-textbook'
  | 'behavioral';

export type BookRec = {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  /** Short label for lists */
  why: string;
  /** Longer intro shown on the hub page */
  intro: string;
  level: 'intro' | 'intermediate' | 'advanced';
};

export const BOOK_CATALOG: BookRec[] = [
  {
    id: 'intelligent-investor',
    title: 'The Intelligent Investor',
    author: 'Benjamin Graham',
    category: 'investing',
    level: 'intro',
    why: 'Margin of safety and Mr. Market.',
    intro:
      'Graham’s constitution for the defensive and enterprising investor: margin of safety, Mr. Market as a manic partner, and the discipline to separate price from value. Read it before you trust any tip — including fluent AI. On Agents61, value seats still echo this frame when they dig logic on a ticker.',
  },
  {
    id: 'security-analysis',
    title: 'Security Analysis',
    author: 'Benjamin Graham & David Dodd',
    category: 'investing',
    level: 'advanced',
    why: 'Balance-sheet discipline before narratives.',
    intro:
      'The deep cut behind Graham: how to read statements, bond and equity analysis, and why narrative without numbers is theater. Dense, but it trains the muscle that kills weak theses early — the same job Agents61 debate seats are built for.',
  },
  {
    id: 'essays-warren-buffett',
    title: 'The Essays of Warren Buffett',
    author: 'Lawrence A. Cunningham (ed.)',
    category: 'investing',
    level: 'intermediate',
    why: 'Owner earnings and circle of competence.',
    intro:
      'Shareholder-letter themes arranged as essays: owner earnings, capital allocation, circle of competence, and what would change your mind. Useful context for the Buffett seat on Agents61 — an unaffiliated methodology card, not an endorsement.',
  },
  {
    id: 'common-stocks-uncommon-profits',
    title: 'Common Stocks and Uncommon Profits',
    author: 'Philip A. Fisher',
    category: 'investing',
    level: 'intermediate',
    why: 'Scuttlebutt and growth quality.',
    intro:
      'Fisher’s scuttlebutt method and fifteen points for growth quality. It teaches you to ask people who know the business — not only the spreadsheet. Pair with isolated growth seats when you dig a name you already follow.',
  },
  {
    id: 'one-up-on-wall-street',
    title: 'One Up On Wall Street',
    author: 'Peter Lynch',
    category: 'investing',
    level: 'intro',
    why: 'Know-what-you-buy classification.',
    intro:
      'Lynch’s taxonomy — stalwarts, cyclicals, fast growers, turnarounds — and the habit of investing in what you understand from daily life. A readable intro before you staff Lynch-style seats on the desk.',
  },
  {
    id: 'most-important-thing',
    title: 'The Most Important Thing',
    author: 'Howard Marks',
    category: 'investing',
    level: 'intermediate',
    why: 'Second-level thinking and cycles.',
    intro:
      'Marks on second-level thinking, risk as what you paid, and the pendulum of cycles. Excellent Mandate language: write what “risky” means for you before Always-on Scan watches breaches.',
  },
  {
    id: 'little-book-common-sense',
    title: 'The Little Book of Common Sense Investing',
    author: 'John C. Bogle',
    category: 'investing',
    level: 'intro',
    why: 'Costs compound too.',
    intro:
      'Bogle’s case for low-cost indexing as a falsifier for overtrading. Even if you research single names on Agents61, this book keeps costs and humility on the page.',
  },
  {
    id: 'random-walk',
    title: 'A Random Walk Down Wall Street',
    author: 'Burton G. Malkiel',
    category: 'investing',
    level: 'intro',
    why: 'Why tips usually lose to costs and luck.',
    intro:
      'A guided tour of market history and efficient-market skepticism. Use it to stress-test any “sure thing” narrative before you Ask masters or Follow a paper strategy.',
  },
  {
    id: 'against-the-gods',
    title: 'Against the Gods',
    author: 'Peter L. Bernstein',
    category: 'investing',
    level: 'intermediate',
    why: 'History of risk.',
    intro:
      'How humans invented risk measurement — from dice to portfolios. It reframes Mandate and falsifiers as tools, not vibes, which is the Agents61 posture toward fluent tips.',
  },
  {
    id: 'how-to-make-money-in-stocks',
    title: 'How to Make Money in Stocks',
    author: 'William J. O\'Neil',
    category: 'stocks',
    level: 'intermediate',
    why: 'CAN SLIM timing vocabulary.',
    intro:
      'O’Neil’s CAN SLIM framework and chart vocabulary. On Agents61, timing language belongs in paper rehearsal and Quant Lab scores — not as a live order script.',
  },
  {
    id: 'reminiscences-stock-operator',
    title: 'Reminiscences of a Stock Operator',
    author: 'Edwin Lefèvre',
    category: 'stocks',
    level: 'intro',
    why: 'Tape psychology and size that kills.',
    intro:
      'The classic operator novel: when to sit out, when hope becomes a position, and how size destroys edge. Read it before you treat any bot as a Roomba with your capital.',
  },
  {
    id: 'stocks-for-the-long-run',
    title: 'Stocks for the Long Run',
    author: 'Jeremy J. Siegel',
    category: 'stocks',
    level: 'intermediate',
    why: 'Long equity history and real returns.',
    intro:
      'Siegel’s long-run equity evidence and real-return framing. Context for patience — then dig single names with masters when you still want active homework.',
  },
  {
    id: 'alchemy-of-finance',
    title: 'The Alchemy of Finance',
    author: 'George Soros',
    category: 'stocks',
    level: 'advanced',
    why: 'Reflexivity — prices change fundamentals.',
    intro:
      'Soros on reflexivity: prices reshape the fundamentals that “justify” them. Advanced reading for macro and debate seats when narratives and tape feed each other.',
  },
  {
    id: 'technical-analysis-murphy',
    title: 'Technical Analysis of the Financial Markets',
    author: 'John J. Murphy',
    category: 'stocks',
    level: 'intermediate',
    why: 'Chart vocabulary for timing desks.',
    intro:
      'A reference for chart language — trends, volume, indicators. Keep it subordinate to falsifiers; Agents61 still refuses to turn a pattern into a buy ticket.',
  },
  {
    id: 'beat-the-dealer',
    title: 'Beat the Dealer',
    author: 'Edward O. Thorp',
    category: 'stocks',
    level: 'advanced',
    why: 'Edge, bankroll, Kelly thinking.',
    intro:
      'Thorp on edge and bankroll — the root of Kelly-style sizing. Useful before you fantasize about size on paper or at a broker. Pair with Quant Lab discipline, not vibes.',
  },
  {
    id: 'thinking-fast-and-slow',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    category: 'behavioral',
    level: 'intro',
    why: 'System 1 fluency vs System 2 homework.',
    intro:
      'Why fluent stories feel true and slow homework feels hard. Isolation on Agents61 exists so System 1 chat cannot average the room into a fake consensus.',
  },
  {
    id: 'fooled-by-randomness',
    title: 'Fooled by Randomness',
    author: 'Nassim Nicholas Taleb',
    category: 'behavioral',
    level: 'intermediate',
    why: 'Survivorship and luck.',
    intro:
      'Taleb on luck, survivorship, and silent evidence. Read it before you trust a green paper curve — then open Proof and ask what would kill the thesis.',
  },
  {
    id: 'psychology-of-money',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'behavioral',
    level: 'intro',
    why: 'Behavior beats spreadsheets for most households.',
    intro:
      'Plain-English stories about behavior, savings, and enough. Excellent Mandate drafts in human language before you Ask any master seat.',
  },
  {
    id: 'mankiw-principles',
    title: 'Principles of Economics',
    author: 'N. Gregory Mankiw',
    category: 'economics',
    level: 'intro',
    why: 'Undergrad gate for markets and policy.',
    intro:
      'The standard intro: supply and demand, elasticity, market failure, open-economy basics. Vocabulary you need before macro seats or prediction-market odds research.',
  },
  {
    id: 'varian-intermediate-micro',
    title: 'Intermediate Microeconomics',
    author: 'Hal R. Varian',
    category: 'economics',
    level: 'intermediate',
    why: 'Consumer and producer theory without drowning first.',
    intro:
      'Varian’s path through consumer choice, firm behavior, and market structure. Helps you read competitive dynamics without inventing a fake P/E on every narrative.',
  },
  {
    id: 'blanchard-macro',
    title: 'Macroeconomics',
    author: 'Olivier Blanchard',
    category: 'economics',
    level: 'intermediate',
    why: 'Cycles, inflation, and policy tools.',
    intro:
      'IS-LM / AS-AD era tools for short-run fluctuations, inflation, and policy. Bring that context when you Ask Dalio-style or prediction seats about the cycle.',
  },
  {
    id: 'samuelson-nordhaus',
    title: 'Economics',
    author: 'Paul A. Samuelson & William D. Nordhaus',
    category: 'economics',
    level: 'intro',
    why: 'Classic survey of how the field taught itself.',
    intro:
      'A historic survey text — useful if you want the old map of the field before modern specialized books. Context, not a trading system.',
  },
  {
    id: 'why-nations-fail',
    title: 'Why Nations Fail',
    author: 'Daron Acemoglu & James A. Robinson',
    category: 'economics',
    level: 'intro',
    why: 'Institutions vs geography.',
    intro:
      'Inclusive vs extractive institutions as a lens on prosperity. Helpful framing for EM ADRs and policy risk — then stress a specific name on the desk.',
  },
  {
    id: 'ascent-of-money',
    title: 'The Ascent of Money',
    author: 'Niall Ferguson',
    category: 'economics',
    level: 'intro',
    why: 'Banks, bonds, bubbles, insurance as history.',
    intro:
      'Narrative history of finance: credit, bonds, bubbles, and insurance. Readable companion before you open crypto or equities boards with clearer institutional context.',
  },
  {
    id: 'bodie-kane-marcus',
    title: 'Investments',
    author: 'Zvi Bodie, Alex Kane & Alan J. Marcus',
    category: 'finance-textbook',
    level: 'intermediate',
    why: 'Portfolio theory and performance language.',
    intro:
      'MBA/undergrad staple: diversification, CAPM, efficient markets, performance measurement. The formal backbone behind paper books and Quant Lab language on Agents61.',
  },
  {
    id: 'brealey-myers',
    title: 'Principles of Corporate Finance',
    author: 'Richard A. Brealey, Stewart C. Myers & Franklin Allen',
    category: 'finance-textbook',
    level: 'intermediate',
    why: 'NPV, capital structure, payout.',
    intro:
      'How firms should think about cash, WACC, and financing. Read chapters before you Ask seats about capital allocation or owner earnings on a name.',
  },
  {
    id: 'hull-options',
    title: 'Options, Futures, and Other Derivatives',
    author: 'John C. Hull',
    category: 'finance-textbook',
    level: 'advanced',
    why: 'Derivatives vocabulary before size.',
    intro:
      'The standard derivatives text. Pair with our options risk basics: max loss before Greeks, then keep live chains at your broker — Agents61 does not route options.',
  },
  {
    id: 'damodaran-valuation',
    title: 'Investment Valuation',
    author: 'Aswath Damodaran',
    category: 'finance-textbook',
    level: 'advanced',
    why: 'DCF and relative valuation without magical multiples.',
    intro:
      'Damodaran’s valuation toolkit — DCF, relatives, and when multiples lie. Use it to demand numbers; Agents61 seats stay inconclusive when filings are missing.',
  },
  {
    id: 'ross-corporate-finance',
    title: 'Corporate Finance',
    author: 'Stephen A. Ross, Randolph W. Westerfield & Jeffrey Jaffe',
    category: 'finance-textbook',
    level: 'intermediate',
    why: 'Another standard path for WACC and projects.',
    intro:
      'Ross/Westerfield/Jaffe as an alternate corporate-finance path: project appraisal, leverage, and payout. Same job as Brealey/Myers — pick one and finish it.',
  },
];

export function booksByCategory(cat: BookCategory | BookCategory[]): BookRec[] {
  const set = new Set(Array.isArray(cat) ? cat : [cat]);
  return BOOK_CATALOG.filter((b) => set.has(b.category));
}

export function bookById(id: string): BookRec | undefined {
  return BOOK_CATALOG.find((b) => b.id === id);
}
