'use client';

import { useEffect, useState } from 'react';
import { BarChart3, FileText, Newspaper, Scale, X } from 'lucide-react';
import { DemoCover, FinanceChart, type ChartKind, type CoverKind } from './home-finance-charts';
import { pagesFor } from './home-finance-report-more';

type Point = { label: string; value: number };
type LayoutKind = 'dossier' | 'memo' | 'brief' | 'ledger' | 'dialogue';

type Demo = {
  id: string;
  title: string;
  caption: string;
  prompt: string;
  /** Persona who signs the finished note */
  author: string;
  cover: CoverKind;
  chart: ChartKind;
  layout: LayoutKind;
  /** How many pages this note shows. Not every note is the same length. */
  take: number;
  unit: string;
  figure: string;
  points: Point[];
};

type DemoLane = {
  id: string;
  label: string;
  demos: Demo[];
};

const LANES: DemoLane[] = [
  {
    id: 'research',
    label: 'Research',
    demos: [
      {
        id: 'aapl-compounder',
        title: 'AAPL — ten-year compounder',
        author: '沃伦·巴菲特',
        cover: 'masthead',
        chart: 'line',
        layout: 'dossier',
        take: 7,
        unit: 'Owner earnings index',
        caption: 'Owner earnings vs buybacks',
        prompt:
          'Research AAPL as a ten-year compounder. Separate product cash flow from buybacks. Write what would falsify the hold. Research only — no buy or sell.',
        figure: 'Figure 1. Illustrative owner-earnings bridge',
        points: [
          { label: '2021', value: 92 },
          { label: '2022', value: 99 },
          { label: '2023', value: 97 },
          { label: '2024', value: 108 },
          { label: '2025', value: 112 },
        ],
      },
      {
        id: 'msft-invert',
        title: 'Invert MSFT before the cheer',
        author: '查理·芒格',
        cover: 'terminal',
        chart: 'line',
        layout: 'memo',
        take: 4,
        unit: 'Cloud growth, %',
        caption: 'What would break the cloud story',
        prompt:
          'Invert MSFT. What is priced as permanent in cloud and Copilot, and what would falsify it? Kill-conditions only. Research only.',
        figure: 'Figure 1. Illustrative cloud growth path',
        points: [
          { label: 'FY22', value: 22 },
          { label: 'FY23', value: 18 },
          { label: 'FY24', value: 24 },
          { label: 'FY25', value: 19 },
          { label: 'FY26', value: 15 },
        ],
      },
      {
        id: 'brk-release',
        title: 'BRK.B after the Buffett release',
        author: '沃伦·巴菲特',
        cover: 'quote',
        chart: 'dots',
        layout: 'dossier',
        take: 6,
        unit: 'Earnings mix, index',
        caption: 'Facts versus the tape',
        prompt:
          'Research BRK.B after Berkshire’s December 1, 2026 announcement that Warren Buffett died at 96. Restate only the release. Mark cause and portfolio changes unknown. Two kill-conditions. No buy or sell.',
        figure: 'Figure 1. Illustrative operating-earnings mix',
        points: [
          { label: 'Ins.', value: 28 },
          { label: 'Rail', value: 12 },
          { label: 'Energy', value: 9 },
          { label: 'Other', value: 18 },
          { label: 'Invest', value: 22 },
        ],
      },
      {
        id: 'cost-quality',
        title: 'COST — membership quality',
        author: '查理·芒格',
        cover: 'memo',
        chart: 'area',
        layout: 'brief',
        take: 3,
        unit: 'Renewal rate, %',
        caption: 'Renewal versus merchandise',
        prompt:
          'Research COST as a membership compounder. What would falsify renewal and traffic? Research only, no rating.',
        figure: 'Figure 1. Illustrative renewal rate',
        points: [
          { label: '2021', value: 91 },
          { label: '2022', value: 92 },
          { label: '2023', value: 92 },
          { label: '2024', value: 93 },
          { label: '2025', value: 92 },
        ],
      },
    ],
  },
  {
    id: 'earnings',
    label: 'Earnings',
    demos: [
      {
        id: 'meta-print',
        title: 'META earnings split',
        author: '菲利普·费雪',
        cover: 'split',
        chart: 'area',
        layout: 'dialogue',
        take: 6,
        unit: 'Segment index',
        caption: 'Ads versus Reality Labs',
        prompt:
          'Analyze META earnings: ads versus Reality Labs, margins, and what the print does not prove. No invented quarters. Research only.',
        figure: 'Figure 1. Illustrative segment contrast',
        points: [
          { label: 'Ads', value: 38 },
          { label: 'Other', value: 4 },
          { label: 'RL', value: 16 },
          { label: 'Opex', value: 22 },
          { label: 'FCF', value: 18 },
        ],
      },
      {
        id: 'nvda-print',
        title: 'NVDA — scarcity or cycle',
        author: '斯坦利·德鲁肯米勒',
        cover: 'poster',
        chart: 'line',
        layout: 'dossier',
        take: 7,
        unit: 'Data-center index',
        caption: 'Data-center print versus capex',
        prompt:
          'Read an NVDA earnings print as scarcity versus cycle. What would the data-center line have to do to break the story? Research only.',
        figure: 'Figure 1. Illustrative data-center mix',
        points: [
          { label: '2022', value: 15 },
          { label: '2023', value: 32 },
          { label: '2024', value: 58 },
          { label: '2025', value: 72 },
          { label: '2026', value: 64 },
        ],
      },
      {
        id: 'jpm-nii',
        title: 'JPM — net interest',
        author: '沃伦·巴菲特',
        cover: 'ledger',
        chart: 'range',
        layout: 'ledger',
        take: 4,
        unit: 'Income mix, index',
        caption: 'NII versus credit cost',
        prompt:
          'Earnings read for JPM: net interest versus credit cost. What would make this a credit story instead of a rate story? Research only.',
        figure: 'Figure 1. Illustrative NII versus credit cost',
        points: [
          { label: 'NII', value: 22 },
          { label: 'Fees', value: 12 },
          { label: 'Credit', value: 6 },
          { label: 'Costs', value: 14 },
          { label: 'Earn', value: 16 },
        ],
      },
      {
        id: 'amzn-split',
        title: 'AMZN — retail versus AWS',
        author: '彼得·林奇',
        cover: 'split',
        chart: 'bar',
        layout: 'memo',
        take: 6,
        unit: 'Profit mix, index',
        caption: 'Which engine paid for the quarter',
        prompt:
          'Split AMZN earnings between retail and AWS. Which engine actually carried the quarter, and what would falsify AWS as the profit pool? Research only.',
        figure: 'Figure 1. Illustrative profit mix',
        points: [
          { label: 'Retail', value: 8 },
          { label: 'AWS', value: 26 },
          { label: 'Ads', value: 11 },
          { label: 'Other', value: 4 },
          { label: 'Capex', value: 19 },
        ],
      },
    ],
  },
  {
    id: 'valuation',
    label: 'Valuation',
    demos: [
      {
        id: 'msft-dcf',
        title: 'MSFT DCF skeleton',
        author: '赛斯·卡拉曼',
        cover: 'terminal',
        chart: 'line',
        layout: 'dossier',
        take: 6,
        unit: 'Value index vs WACC',
        caption: 'WACC and terminal as assumptions',
        prompt:
          'Build a transparent DCF skeleton for MSFT. List growth, margin, WACC, and terminal as assumptions. Show a range. No single fair-value buy line.',
        figure: 'Figure 1. Illustrative value versus WACC',
        points: [
          { label: '7%', value: 42 },
          { label: '8%', value: 36 },
          { label: '9%', value: 31 },
          { label: '10%', value: 27 },
          { label: '11%', value: 23 },
        ],
      },
      {
        id: 'googl-sens',
        title: 'GOOGL sensitivity',
        author: '赛斯·卡拉曼',
        cover: 'masthead',
        chart: 'range',
        layout: 'brief',
        take: 3,
        unit: 'Case index',
        caption: 'Search margin versus capex',
        prompt:
          'Valuation skeleton for GOOGL: search margin versus AI capex. Sensitivity only. No target price.',
        figure: 'Figure 1. Illustrative margin cases',
        points: [
          { label: 'Low', value: 24 },
          { label: 'Base', value: 31 },
          { label: 'High', value: 37 },
          { label: 'Capex', value: 18 },
          { label: 'FCF', value: 22 },
        ],
      },
      {
        id: 'v-fcf',
        title: 'V — cash, not a story',
        author: '沃伦·巴菲特',
        cover: 'poster',
        chart: 'area',
        layout: 'memo',
        take: 4,
        unit: 'Free cash index',
        caption: 'Free cash versus volume',
        prompt:
          'Value V from free cash and payment volume, not from a narrative multiple. Show what would compress the take rate. Research only.',
        figure: 'Figure 1. Illustrative free-cash path',
        points: [
          { label: '2021', value: 14 },
          { label: '2022', value: 16 },
          { label: '2023', value: 18 },
          { label: '2024', value: 19 },
          { label: '2025', value: 21 },
        ],
      },
      {
        id: 'unh-margin',
        title: 'UNH — medical cost',
        author: '沃伦·巴菲特',
        cover: 'ledger',
        chart: 'line',
        layout: 'ledger',
        take: 5,
        unit: 'Medical cost ratio, %',
        caption: 'Margin versus cost trend',
        prompt:
          'Valuation questions for UNH: medical cost trend versus margin. What would falsify a stable cost ratio? No rating.',
        figure: 'Figure 1. Illustrative cost ratio',
        points: [
          { label: '2021', value: 82 },
          { label: '2022', value: 82 },
          { label: '2023', value: 83 },
          { label: '2024', value: 85 },
          { label: '2025', value: 86 },
        ],
      },
    ],
  },
  {
    id: 'comps',
    label: 'Comps',
    demos: [
      {
        id: 'mega-peers',
        title: 'Mega-cap peer table',
        author: '彼得·林奇',
        cover: 'split',
        chart: 'dots',
        layout: 'ledger',
        take: 4,
        unit: 'Earnings multiple',
        caption: 'AAPL MSFT GOOGL AMZN NVDA',
        prompt:
          'Comparable company analysis: AAPL versus MSFT, GOOGL, AMZN, and NVDA. Peer table, what drives the multiple gap, and what would falsify the peer set. No buy rating.',
        figure: 'Figure 1. Illustrative earnings multiple',
        points: [
          { label: 'AAPL', value: 28 },
          { label: 'MSFT', value: 32 },
          { label: 'GOOGL', value: 22 },
          { label: 'AMZN', value: 34 },
          { label: 'NVDA', value: 40 },
        ],
      },
      {
        id: 'nvda-avgo',
        title: 'NVDA versus AVGO',
        author: '斯坦利·德鲁肯米勒',
        cover: 'terminal',
        chart: 'dots',
        layout: 'brief',
        take: 3,
        unit: 'Growth index',
        caption: 'Custom silicon versus the GPU print',
        prompt:
          'Comps: NVDA versus AVGO. What is the same AI-capex exposure, and what is a different business? Research only.',
        figure: 'Figure 1. Illustrative growth contrast',
        points: [
          { label: 'NVDA', value: 46 },
          { label: 'AVGO', value: 24 },
          { label: 'Peers', value: 18 },
          { label: 'Soft', value: 12 },
          { label: 'Hard', value: 30 },
        ],
      },
      {
        id: 'banks',
        title: 'Money-center banks',
        author: '赛斯·卡拉曼',
        cover: 'ledger',
        chart: 'range',
        layout: 'dossier',
        take: 6,
        unit: 'Return on equity, %',
        caption: 'JPM BAC WFC',
        prompt:
          'Comps for JPM, BAC, and WFC: returns, credit, and what would make the peer set wrong. Research only.',
        figure: 'Figure 1. Illustrative return on equity',
        points: [
          { label: 'JPM', value: 17 },
          { label: 'BAC', value: 12 },
          { label: 'WFC', value: 11 },
          { label: 'C', value: 8 },
          { label: 'USB', value: 13 },
        ],
      },
      {
        id: 'payments',
        title: 'V versus MA',
        author: '沃伦·巴菲特',
        cover: 'masthead',
        chart: 'line',
        layout: 'memo',
        take: 4,
        unit: 'Net take index',
        caption: 'Volume, incentives, take rate',
        prompt:
          'Comps: V versus MA. Volume, incentives, and take rate. What would make them stop being peers? Research only.',
        figure: 'Figure 1. Illustrative net take',
        points: [
          { label: 'V', value: 20 },
          { label: 'MA', value: 22 },
          { label: 'AXP', value: 14 },
          { label: 'PYPL', value: 9 },
          { label: 'Other', value: 6 },
        ],
      },
    ],
  },
  {
    id: 'news',
    label: 'News',
    demos: [
      {
        id: 'buffett-news',
        title: 'Buffett release, plain language',
        author: '查理·芒格',
        cover: 'quote',
        chart: 'dots',
        layout: 'dossier',
        take: 7,
        unit: 'Known vs unknown',
        caption: 'What December 1 established',
        prompt:
          'News chat: Berkshire said on December 1, 2026 that Warren Buffett died at 96. What did the release establish, and what stays unknown? No buy or sell.',
        figure: 'Figure 1. What the release does and does not say',
        points: [
          { label: 'Death', value: 10 },
          { label: 'Age', value: 10 },
          { label: 'CEO', value: 10 },
          { label: 'Cause', value: 2 },
          { label: 'Book', value: 2 },
        ],
      },
      {
        id: 'fed-path',
        title: 'Fed path versus soft landing',
        author: '瑞·达利欧',
        cover: 'poster',
        chart: 'line',
        layout: 'memo',
        take: 5,
        unit: 'Policy rate, %',
        caption: 'Cuts priced as permanent',
        prompt:
          'News chat: Fed path versus the soft-landing narrative. What would make “cuts are permanent” look wrong? Research only.',
        figure: 'Figure 1. Illustrative path the market argues about',
        points: [
          { label: 'Now', value: 4.5 },
          { label: '+6m', value: 4.0 },
          { label: '+12m', value: 3.5 },
          { label: 'High', value: 4.8 },
          { label: 'Low', value: 3.0 },
        ],
      },
      {
        id: 'ai-capex',
        title: 'AI capex — who earns the return',
        author: '霍华德·马克斯',
        cover: 'split',
        chart: 'area',
        layout: 'dialogue',
        take: 6,
        unit: 'Spend index',
        caption: 'Spend versus ROIC',
        prompt:
          'News chat: AI capex hangover. Who still earns a return on power and systems, and what would break the scarcity story? Research only.',
        figure: 'Figure 1. Illustrative spend versus return',
        points: [
          { label: 'Chips', value: 40 },
          { label: 'Power', value: 18 },
          { label: 'Cloud', value: 24 },
          { label: 'Apps', value: 12 },
          { label: 'ROIC', value: 9 },
        ],
      },
      {
        id: 'oil-shock',
        title: 'Oil shock — spike or supply',
        author: '斯坦利·德鲁肯米勒',
        cover: 'terminal',
        chart: 'bar',
        layout: 'brief',
        take: 3,
        unit: 'Shock index',
        caption: 'Headline versus a lasting barrel',
        prompt:
          'News chat: an oil and geopolitics headline. Is it a lasting supply shock or a spike? What would you need to see in two weeks? Research only.',
        figure: 'Figure 1. Illustrative shock versus fade',
        points: [
          { label: 'Day1', value: 18 },
          { label: 'Wk1', value: 14 },
          { label: 'Wk2', value: 9 },
          { label: 'Spare', value: 6 },
          { label: 'Stock', value: 11 },
        ],
      },
    ],
  },
];

export default function HomeFinanceDemos({ onTry }: { onTry: (prompt: string) => void }) {
  const [laneId, setLaneId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const lane = LANES.find((l) => l.id === laneId) ?? null;
  const open = lane?.demos.find((d) => d.id === openId) ?? null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="home-demo">
      <div className="home-demo-lanes" role="group" aria-label="Finance demos">
        {LANES.map((item) => {
          const on = item.id === laneId;
          const Icon = item.id === 'news' ? Newspaper : item.id === 'comps' ? Scale : item.id === 'valuation' ? BarChart3 : FileText;
          return (
            <button
              key={item.id}
              type="button"
              className={`home-demo-lane ${on ? 'home-demo-lane-on' : ''}`}
              aria-pressed={on}
              onClick={() => {
                setOpenId(null);
                setLaneId(on ? null : item.id);
              }}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2} />
              {item.label}
            </button>
          );
        })}
      </div>

      {lane ? (
        <div className="home-demo-showcase">
          <div className="home-demo-showcase-head">
            <span>Showcase</span>
            <button type="button" className="home-demo-x" aria-label="Close showcase" onClick={() => setLaneId(null)}>
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
          <div className="home-demo-row">
            {lane.demos.map((demo) => (
              <button key={demo.id} type="button" className={`home-demo-card home-demo-card-${demo.cover}`} onClick={() => setOpenId(demo.id)}>
                <DemoCover demo={demo} pages={pagesFor(demo.id, demo.take).length} />
                <span className="home-demo-card-label">{demo.title}</span>
                <span className="home-demo-card-pages">{pagesFor(demo.id, demo.take).length} pages · {demo.chart}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {open ? (
        <div className="home-demo-modal" role="dialog" aria-modal="true" aria-label={open.title}>
          <button type="button" className="home-demo-backdrop" aria-label="Close report" onClick={() => setOpenId(null)} />
          <div className="home-demo-report">
            <div className="home-demo-report-bar">
              <h2>{open.title}</h2>
              <div className="home-demo-report-actions">
                <button
                  type="button"
                  className="home-demo-try"
                  onClick={() => {
                    onTry(open.prompt);
                    setOpenId(null);
                  }}
                >
                  Try the same style
                </button>
                <button type="button" className="home-demo-x" aria-label="Close report" onClick={() => setOpenId(null)}>
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>
            </div>
            <div className={`home-demo-report-body home-demo-layout-${open.layout}`}>
              {(() => {
                const pages = pagesFor(open.id, open.take);
                return (
                  <>
                    <p className="home-demo-kicker">
                      {pages.length} pages · {open.layout} · {open.chart} figure · not a rating
                    </p>
                    {open.layout === 'dossier' ? (
                      <ol className="home-demo-toc">
                        {pages.map((page, i) => (
                          <li key={page.heading}>
                            Page {i + 1}. {page.heading}
                          </li>
                        ))}
                      </ol>
                    ) : null}
                    {open.layout === 'brief' ? (
                      <p className="home-demo-brief-lead">{open.caption}. Signed as a short desk note, not a rating.</p>
                    ) : null}
                    {pages.map((page, i) => (
                      <article key={page.heading} className="home-demo-page">
                        <p className="home-demo-page-no">
                          {open.layout === 'dialogue'
                            ? `Q${i + 1}`
                            : open.layout === 'ledger'
                              ? `Row ${i + 1}`
                              : open.layout === 'memo'
                                ? `§ ${i + 1}`
                                : `Page ${i + 1} of ${pages.length}`}
                        </p>
                        <h3>{page.heading}</h3>
                        {page.paragraphs.map((p, pi) => (
                          <p key={p.slice(0, 48)} className={open.layout === 'ledger' && pi === 0 ? 'home-demo-claim' : undefined}>
                            {p}
                          </p>
                        ))}
                        {page.figure ? (
                          <>
                            <FinanceChart points={open.points} kind={open.chart} tall unit={open.unit} />
                            <p className="home-demo-caption">
                              {open.figure}. {open.caption}. Illustrative {open.chart} figure inside the note, not a live filing.
                            </p>
                          </>
                        ) : null}
                      </article>
                    ))}
                    <p className="home-demo-sign">—— {open.author} 人格代理</p>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
