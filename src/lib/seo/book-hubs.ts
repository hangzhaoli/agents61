import type { BookCategory, BookRec } from '@/lib/seo/book-catalog';
import { booksByCategory, BOOK_CATALOG } from '@/lib/seo/book-catalog';
import type { SeoLink } from '@/lib/seo/hub-types';

export type BookHub = {
  slug: string;
  path: string;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  bullets: string[];
  categories: BookCategory[];
  related: SeoLink[];
  ctaTitle?: string;
  ctaBody?: string;
};

export const BOOK_HUBS: BookHub[] = [
  {
    slug: 'best-finance-books',
    path: '/best-finance-books',
    keyword: 'best finance books',
    title: 'Best Finance Books — Investing, Stocks, Economics | Agents61',
    description:
      'Best finance books we recommend beside Agents61 research: investing classics, stock market books, economics textbooks, and valuation texts. Educational reading lists — not advice.',
    h1: 'Best finance books for investors who still do the homework',
    eyebrow: 'Guides · Best finance books',
    intro:
      'A short shelf — not a dump of 200 titles. Classics that sharpen Mandate language, falsifiers, and valuation habits. Pair them with the Agents61 desk; books alone are not a buy button.',
    bullets: [
      'Investing classics (Graham, Lynch, Marks, Bogle).',
      'Stock market & timing books (O’Neil, Lefèvre, Siegel).',
      'Economics + finance textbooks (Mankiw, Bodie, Hull, Damodaran).',
      'Behavioral checks (Kahneman, Taleb, Housel).',
    ],
    categories: ['investing', 'stocks', 'economics', 'finance-textbook', 'behavioral'],
    related: [
      { label: 'Best investing books', href: '/best-investing-books' },
      { label: 'Best stock market books', href: '/best-stock-market-books' },
      { label: 'Best economics textbooks', href: '/best-economics-textbooks' },
      { label: 'Best finance textbooks', href: '/best-finance-textbooks' },
      { label: 'AI investing bot', href: '/ai-investing-bot' },
      { label: '61 investing masters', href: '/61-investing-masters' },
    ],
    ctaTitle: 'Register and open Agents61',
    ctaBody:
      'Create an account, unlock master seats, write a Mandate, and dig logic on a ticker. Books teach the method — the desk rehearses it.',
  },
  {
    slug: 'best-investing-books',
    path: '/best-investing-books',
    keyword: 'best investing books',
    title: 'Best Investing Books — Graham, Lynch, Marks | Agents61',
    description:
      'Best investing books for intermediate investors: The Intelligent Investor, One Up On Wall Street, The Most Important Thing, and more. Educational shelf + Amazon links. Not advice.',
    h1: 'Best investing books — margin of safety before tips',
    eyebrow: 'Guides · Investing books',
    intro:
      'Start with how you think about risk and price. These investing books are the public-source DNA behind many Agents61 master seats — unaffiliated simulations, not endorsements.',
    bullets: [
      'Graham / Fisher / Lynch / Marks / Bogle core.',
      'Intro → intermediate progression.',
      'Read a falsifier chapter before you size.',
    ],
    categories: ['investing'],
    related: [
      { label: 'Best finance books', href: '/best-finance-books' },
      { label: 'Best stock books', href: '/best-stock-market-books' },
      { label: 'Value masters', href: '/value-investing-ai-masters' },
      { label: 'Mandate', href: '/ai-mandate-investing' },
    ],
    ctaTitle: 'Register — then write your Mandate',
    ctaBody:
      'Create an Agents61 account, turn “how I invest” into desk rules, then Ask masters on a name you know.',
  },
  {
    slug: 'best-stock-market-books',
    path: '/best-stock-market-books',
    keyword: 'best stock market books',
    title: 'Best Stock Market Books — O’Neil, Lefèvre, Siegel | Agents61',
    description:
      'Best stock market books: How to Make Money in Stocks, Reminiscences of a Stock Operator, Stocks for the Long Run, and more. Research reading list — not trade signals.',
    h1: 'Best stock market books — history, timing, and long-run evidence',
    eyebrow: 'Guides · Stock books',
    intro:
      'Stock books teach tape psychology and long-run framing. Use them with paper rehearsal on Agents61 — never as a live order script.',
    bullets: [
      'Operator psychology + CAN SLIM vocabulary.',
      'Long-run equity evidence (Siegel).',
      'Reflexivity (Soros) for advanced readers.',
      'Pair with /options-trading-basics for risk framing.',
    ],
    categories: ['stocks', 'behavioral'],
    related: [
      { label: 'Best investing books', href: '/best-investing-books' },
      { label: 'AI investing bot for US stocks', href: '/ai-investing-bot-for-us-stocks' },
      { label: 'US quant paper', href: '/research/us-quant' },
      { label: 'Options basics', href: '/options-trading-basics' },
    ],
    ctaTitle: 'Create account — paper a US name',
    ctaBody:
      'Register on Agents61, Ask masters, Follow on the $100k paper book, then decide at your broker.',
  },
  {
    slug: 'best-economics-textbooks',
    path: '/best-economics-textbooks',
    keyword: 'best economics textbooks',
    title: 'Best Economics Textbooks — Mankiw, Varian, Blanchard | Agents61',
    description:
      'Best economics textbooks and readable econ books for investors: Mankiw, Varian, Blanchard, plus Why Nations Fail and The Ascent of Money. Educational — not advice.',
    h1: 'Best economics textbooks (and readable companions)',
    eyebrow: 'Guides · Economics',
    intro:
      'Investors who skip econ still trade cycles. These textbooks and narrative companions give vocabulary for inflation, institutions, and policy risk — then bring a ticker to the desk.',
    bullets: [
      'Undergrad staples: Mankiw, Varian, Blanchard.',
      'Narrative: Ferguson, Acemoglu & Robinson.',
      'Useful before EM / macro seats.',
    ],
    categories: ['economics'],
    related: [
      { label: 'Best finance textbooks', href: '/best-finance-textbooks' },
      { label: 'Macro masters', href: '/macro-investing-ai-masters' },
      { label: 'Prediction Markets', href: '/predictions' },
      { label: 'Best finance books', href: '/best-finance-books' },
    ],
    ctaTitle: 'Register and staff macro seats',
    ctaBody:
      'Create an Agents61 account. Vocabulary first — then Ask with cycle context in the question.',
  },
  {
    slug: 'best-finance-textbooks',
    path: '/best-finance-textbooks',
    keyword: 'best finance textbooks',
    title: 'Best Finance Textbooks — Bodie, Brealey, Hull, Damodaran | Agents61',
    description:
      'Best finance textbooks: Investments (Bodie/Kane/Marcus), Principles of Corporate Finance, Hull on derivatives, Damodaran on valuation. Study shelf for serious investors.',
    h1: 'Best finance textbooks for valuation and markets',
    eyebrow: 'Guides · Finance textbooks',
    intro:
      'When chat answers feel thin, open a textbook. Portfolio theory, corporate finance, derivatives, and valuation — then stress a live ticker with Agents61 seats.',
    bullets: [
      'Investments — Bodie, Kane, Marcus.',
      'Corporate finance — Brealey/Myers or Ross/Westerfield/Jaffe.',
      'Derivatives — Hull (before options size).',
      'Valuation — Damodaran.',
    ],
    categories: ['finance-textbook'],
    related: [
      { label: 'Best economics textbooks', href: '/best-economics-textbooks' },
      { label: 'Options risk basics', href: '/options-risk-basics' },
      { label: 'AI Quant Lab', href: '/ai-quant-lab' },
      { label: 'Best finance books', href: '/best-finance-books' },
    ],
    ctaTitle: 'Register — then open Quant Lab',
    ctaBody:
      'Create an Agents61 account. Paper rules beat memorized formulas alone — Hull and Bodie still wait on the shelf.',
  },
];

export function getBookHub(slug: string): BookHub | undefined {
  return BOOK_HUBS.find((h) => h.slug === slug);
}

export function booksForHub(hub: BookHub): BookRec[] {
  if (hub.slug === 'best-finance-books') return BOOK_CATALOG;
  return booksByCategory(hub.categories);
}
