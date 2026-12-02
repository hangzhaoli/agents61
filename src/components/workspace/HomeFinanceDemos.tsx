'use client';

import { useEffect, useState } from 'react';
import { BarChart3, FileText, Newspaper, Scale, X } from 'lucide-react';

type Point = { label: string; value: number };

type Demo = {
  id: string;
  title: string;
  caption: string;
  prompt: string;
  paragraphs: string[];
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
        caption: 'Owner earnings vs buybacks',
        prompt:
          'Research AAPL as a ten-year compounder. Separate product cash flow from buybacks. Write what would falsify the hold. Research only — no buy or sell.',
        paragraphs: [
          'Sample desk note. Figures below are illustrative, not a live filing extract.',
          'The useful split is product cash versus the buyback. A ten-year hold fails if services growth and the installed base stop funding returns of capital, not if one quarter misses a whisper number.',
          'Falsifier: gross margin and services growth both roll over for two years while buybacks are the only earnings support.',
        ],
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
        caption: 'What would break the cloud story',
        prompt:
          'Invert MSFT. What is priced as permanent in cloud and Copilot, and what would falsify it? Kill-conditions only. Research only.',
        paragraphs: [
          'Sample inversion. Not a rating.',
          'The crowded assumption is that cloud growth and Copilot attach stay high together. The note asks what would make that pair look like a cycle.',
          'Falsifier: commercial bookings slow while capex stays elevated and attach stays a slide, not a dollar.',
        ],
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
        caption: 'Facts versus the tape',
        prompt:
          'Research BRK.B after Berkshire’s December 1, 2026 announcement that Warren Buffett died at 96. Restate only the release. Mark cause and portfolio changes unknown. Two kill-conditions. No buy or sell.',
        paragraphs: [
          'Sample news note tied to the company release, not a price call.',
          'The release names a death, a role, a chairman, and a CEO. It does not name a cause or a portfolio order. Those stay blank.',
          'Falsifier for “nothing changes”: a real shift in capital return or operating autonomy. Falsifier for “franchise broken”: operating earnings and float that were already running without his daily signature.',
        ],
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
        caption: 'Renewal versus merchandise',
        prompt:
          'Research COST as a membership compounder. What would falsify renewal and traffic? Research only, no rating.',
        paragraphs: [
          'Sample quality note.',
          'The business is the renewal, not the merchandise margin. A desk that only quotes a P/E has not started.',
          'Falsifier: renewal and traffic fade together for more than a year.',
        ],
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
        caption: 'Ads versus Reality Labs',
        prompt:
          'Analyze META earnings: ads versus Reality Labs, margins, and what the print does not prove. No invented quarters. Research only.',
        paragraphs: [
          'Sample earnings digest. Bars are a teaching chart, not the latest 10-Q.',
          'The print has to separate Family of Apps cash from Reality Labs spend. A beat that is only buybacks is not a thesis.',
          'Open question: does the loss line shrink because the bet works, or because the spend was cut?',
        ],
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
        caption: 'Data-center print versus capex',
        prompt:
          'Read an NVDA earnings print as scarcity versus cycle. What would the data-center line have to do to break the story? Research only.',
        paragraphs: [
          'Sample print note.',
          'One strong data-center quarter does not prove a decade. The note asks whether customers can earn a return on the systems they buy.',
          'Falsifier: orders slip while supply catches up and gross margin gives back the scarcity premium.',
        ],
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
        caption: 'NII versus credit cost',
        prompt:
          'Earnings read for JPM: net interest versus credit cost. What would make this a credit story instead of a rate story? Research only.',
        paragraphs: [
          'Sample bank note.',
          'Rate tailwinds and credit costs are different sentences. Mixing them into “the bank beat” hides the risk.',
          'Falsifier: charge-offs rise while deposit costs stay high.',
        ],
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
        caption: 'Which engine paid for the quarter',
        prompt:
          'Split AMZN earnings between retail and AWS. Which engine actually carried the quarter, and what would falsify AWS as the profit pool? Research only.',
        paragraphs: [
          'Sample segment note.',
          'Retail can look fine while AWS is the only profit pool that matters. Say which one you are underwriting.',
          'Falsifier: AWS growth and margin compress together.',
        ],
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
        caption: 'WACC and terminal as assumptions',
        prompt:
          'Build a transparent DCF skeleton for MSFT. List growth, margin, WACC, and terminal as assumptions. Show a range. No single fair-value buy line.',
        paragraphs: [
          'Sample model page. Every bar is an assumption, not a fact.',
          'The output is a range driven by margin and terminal growth. A single “fair value” is what this desk refuses.',
          'Break the model if capex stays high and growth does not.',
        ],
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
        caption: 'Search margin versus capex',
        prompt:
          'Valuation skeleton for GOOGL: search margin versus AI capex. Sensitivity only. No target price.',
        paragraphs: [
          'Sample sensitivity.',
          'The fight is whether AI capex is defense of search cash or a new profit pool. The grid has to show both.',
          'If capex rises and search margin falls, the high case is the one that breaks.',
        ],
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
        caption: 'Free cash versus volume',
        prompt:
          'Value V from free cash and payment volume, not from a narrative multiple. Show what would compress the take rate. Research only.',
        paragraphs: [
          'Sample cash note.',
          'Volume up and take rate down is a different business from volume up and take rate flat.',
          'Falsifier: incentives and regulation eat the take rate for two years.',
        ],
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
        caption: 'Margin versus cost trend',
        prompt:
          'Valuation questions for UNH: medical cost trend versus margin. What would falsify a stable cost ratio? No rating.',
        paragraphs: [
          'Sample cost-ratio note.',
          'A cheap multiple on a rising medical-cost ratio is not automatically a bargain.',
          'Falsifier: the cost ratio steps up and stays up.',
        ],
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
        caption: 'AAPL MSFT GOOGL AMZN NVDA',
        prompt:
          'Comparable company analysis: AAPL versus MSFT, GOOGL, AMZN, and NVDA. Peer table, what drives the multiple gap, and what would falsify the peer set. No buy rating.',
        paragraphs: [
          'Sample comps page. Multiples here are placeholders so the layout can be tried.',
          'The point of the table is dispersion: who is priced as a utility, who is priced as a cycle.',
          'Falsify the set if the profit engines are not actually comparable.',
        ],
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
        caption: 'Custom silicon versus the GPU print',
        prompt:
          'Comps: NVDA versus AVGO. What is the same AI-capex exposure, and what is a different business? Research only.',
        paragraphs: [
          'Sample pair note.',
          'Both sit on AI spend. One is a merchant GPU cycle, the other is broader custom and software mix. Do not paste one paragraph onto the other.',
          'Falsifier: treating a single capex headline as the same earnings path for both.',
        ],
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
        caption: 'JPM BAC WFC',
        prompt:
          'Comps for JPM, BAC, and WFC: returns, credit, and what would make the peer set wrong. Research only.',
        paragraphs: [
          'Sample bank comps.',
          'Same industry is not the same credit book. The table has to show returns and credit, not only a P/E.',
          'Falsifier: one name’s credit cost diverges and you still average them.',
        ],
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
        caption: 'Volume, incentives, take rate',
        prompt:
          'Comps: V versus MA. Volume, incentives, and take rate. What would make them stop being peers? Research only.',
        paragraphs: [
          'Sample payments comps.',
          'Both are networks. Incentives and mix still make the take rate a different argument.',
          'Falsifier: regulation or incentives hit one rail much harder.',
        ],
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
        caption: 'What December 1 established',
        prompt:
          'News chat: Berkshire said on December 1, 2026 that Warren Buffett died at 96. What did the release establish, and what stays unknown? No buy or sell.',
        paragraphs: [
          'Sample news chat turned into a one-page note.',
          'Established: the death, the age, Chairman Emeritus, Howard Buffett as Chairman, Greg Abel as CEO. Not established: cause, location, any portfolio change.',
          'The chart is only a way to see “known versus unknown,” not a market forecast.',
        ],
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
        caption: 'Cuts priced as permanent',
        prompt:
          'News chat: Fed path versus the soft-landing narrative. What would make “cuts are permanent” look wrong? Research only.',
        paragraphs: [
          'Sample macro note.',
          'The argument is whether easier policy is already treated as a fact. Inflation or labor data that refuses to cool is the falsifier.',
          'No rate forecast is a trade ticket.',
        ],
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
        caption: 'Spend versus ROIC',
        prompt:
          'News chat: AI capex hangover. Who still earns a return on power and systems, and what would break the scarcity story? Research only.',
        paragraphs: [
          'Sample capex note.',
          'Spend is not a return. The page has to name who gets paid after the chips are installed.',
          'Falsifier: utilization and pricing both fall while the build continues.',
        ],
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
        caption: 'Headline versus a lasting barrel',
        prompt:
          'News chat: an oil and geopolitics headline. Is it a lasting supply shock or a spike? What would you need to see in two weeks? Research only.',
        paragraphs: [
          'Sample energy note.',
          'A one-day move is not a supply curve. The note asks what inventory and spare capacity would have to do next.',
          'Falsifier: the barrel gives back the move and spare capacity was never tight.',
        ],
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

function MiniChart({ points, tall }: { points: Point[]; tall?: boolean }) {
  const max = Math.max(...points.map((p) => p.value), 1);
  const h = tall ? 180 : 92;
  const w = 320;
  const pad = 16;
  const gap = 8;
  const barW = (w - pad * 2 - gap * (points.length - 1)) / points.length;
  return (
    <svg viewBox={`0 0 ${w} ${h + 22}`} className="home-demo-chart" role="img" aria-label="Sample chart">
      {points.map((p, i) => {
        const bh = Math.max(4, (p.value / max) * (h - 28));
        const x = pad + i * (barW + gap);
        const y = h - bh;
        return (
          <g key={p.label}>
            <rect x={x} y={y} width={barW} height={bh} rx="3" fill="#0f172a" />
            {tall ? (
              <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="11" fill="#334155">
                {p.value}
              </text>
            ) : null}
            <text x={x + barW / 2} y={h + 16} textAnchor="middle" fontSize="11" fill="#64748b">
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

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
              <button key={demo.id} type="button" className="home-demo-card" onClick={() => setOpenId(demo.id)}>
                <span className="home-demo-sheet">
                  <span className="home-demo-sheet-title">{demo.title}</span>
                  <MiniChart points={demo.points} />
                </span>
                <span className="home-demo-card-label">{demo.title}</span>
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
            <div className="home-demo-report-body">
              {open.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <MiniChart points={open.points} tall />
              <p className="home-demo-caption">{open.figure}. {open.caption}. Sample figures for the demo — not a live filing and not a rating.</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
