import type { ReactNode } from 'react';

type Page = { heading: string; paragraphs: string[] };

function clip(text: string, max = 148) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max).replace(/\s+\S*$/, '')}…`;
}

function Exhibit({
  kicker,
  title,
  note,
  children,
}: {
  kicker: string;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <figure className="paper-exhibit">
      <figcaption>
        <span>{kicker}</span>
        <strong>{title}</strong>
      </figcaption>
      {children}
      <p className="paper-exhibit-note">{note}</p>
    </figure>
  );
}

function EnginePlate() {
  const columns = [
    {
      title: 'Operating engine',
      steps: ['Installed base', 'Product and services cash', 'Free cash flow'],
    },
    {
      title: 'Per-share engine',
      steps: ['Cash after the business', 'Repurchases, net of issuance', 'Claim per remaining share'],
    },
  ];
  return (
    <div className="paper-engines">
      {columns.map((column) => (
        <div key={column.title} className="paper-engine">
          <p>{column.title}</p>
          <ol>
            {column.steps.map((step, index) => (
              <li key={step}>
                <span>{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

function ReadingTable({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="paper-table-wrap">
      <table className="paper-table">
        <thead>
          <tr>
            <th>Open</th>
            <th>Read</th>
            <th>The test fails if</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td key={`${row[0]}-${index}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SplitPlate({
  left,
  right,
}: {
  left: { heading: string; body: string };
  right: { heading: string; body: string };
}) {
  return (
    <div className="paper-engines">
      {[left, right].map((side) => (
        <div key={side.heading} className="paper-engine">
          <p>{side.heading}</p>
          <span className="paper-engine-body">{side.body}</span>
        </div>
      ))}
    </div>
  );
}

const AAPL_ROWS: [string, string, string][] = [
  ['Cash flow statement', 'Operating cash flow, capex, working capital', 'Earnings rise while cash conversion fades'],
  ['Segment note', 'Products versus Services, growth and margin', 'Services only track device units'],
  ['Equity note', 'Diluted shares and stock-based pay', 'Issuance offsets the repurchase'],
  ['Capital return', 'Buyback spend against free cash flow', 'Retirement is the only remaining growth'],
];

export function PaperSpread({ id, pages }: { id: string; pages: Page[] }) {
  const capsules = pages.slice(0, 3).map((page) => ({
    title: page.heading,
    body: clip(page.paragraphs[0] || '', 110),
  }));
  const apple = id === 'aapl-compounder';
  const left = pages[0];
  const right = pages[1] || pages[pages.length - 1];

  return (
    <div className="paper-spread">
      {capsules.length ? (
        <div className="paper-capsules">
          {capsules.map((item, index) => (
            <article key={item.title} className="paper-capsule">
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      ) : null}

      {apple ? (
        <>
          <Exhibit
            kicker="Exhibit 2"
            title="Two engines. Do not add them."
            note="A rising per-share line can come from either column. Only the left column is the business."
          >
            <EnginePlate />
          </Exhibit>
          <Exhibit
            kicker="Exhibit 3"
            title="What a reader opens"
            note="The disclosure is the evidence. The right-hand column is the falsifier, not a forecast."
          >
            <ReadingTable rows={AAPL_ROWS} />
          </Exhibit>
        </>
      ) : left && right ? (
        <>
          <Exhibit
            kicker="Exhibit 1"
            title="The split the note is built to keep"
            note="Left is what the source establishes. Right is the next question, not a conclusion pasted from the left."
          >
            <SplitPlate
              left={{ heading: left.heading, body: clip(left.paragraphs[0] || '', 220) }}
              right={{ heading: right.heading, body: clip(right.paragraphs[0] || '', 220) }}
            />
          </Exhibit>
          <Exhibit
            kicker="Exhibit 2"
            title="Reading order"
            note="Each row is a section of this note. The last column is the sentence the section is willing to stand on."
          >
            <ReadingTable
              rows={pages.slice(0, 4).map((page) => [page.heading, clip(page.paragraphs[0] || '', 90), clip(page.paragraphs[1] || page.paragraphs[0] || '', 90)])}
            />
          </Exhibit>
        </>
      ) : null}
    </div>
  );
}

type SeriesPoint = { label: string; value: number };

function SeriesChart({ points, mode }: { points: SeriesPoint[]; mode: 'line' | 'bar' | 'area' }) {
  const w = 560;
  const h = 248;
  const padL = 42;
  const padR = 14;
  const padT = 28;
  const padB = 32;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const max = Math.max(...points.map((point) => point.value));
  const min = Math.min(0, ...points.map((point) => point.value));
  const span = max - min || 1;
  const yOf = (value: number) => padT + innerH - ((value - min) / span) * innerH;
  const slot = innerW / points.length;
  const coords = points.map((point, index) => ({
    ...point,
    x: padL + slot * index + slot / 2,
    y: yOf(point.value),
  }));
  const line = coords.map((point) => `${point.x},${point.y}`).join(' ');
  const ticks = Array.from({ length: 5 }, (_, index) => min + (span * index) / 4);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="paper-svg" role="img" aria-label={mode}>
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1={padL} x2={w - padR} y1={yOf(tick)} y2={yOf(tick)} stroke="#e7e5e4" />
          <text x={padL - 8} y={yOf(tick) + 4} textAnchor="end" fontSize="11" fill="#78716c">
            {Math.round(tick)}
          </text>
        </g>
      ))}
      {mode !== 'bar' ? (
        <>
          {mode === 'area' ? (
            <polygon
              points={`${coords[0].x},${yOf(min)} ${line} ${coords[coords.length - 1].x},${yOf(min)}`}
              fill="rgba(28,25,23,0.14)"
            />
          ) : null}
          <polyline points={line} fill="none" stroke="#1c1917" strokeWidth="2.5" />
        </>
      ) : null}
      {coords.map((point) => (
        <g key={point.label}>
          {mode === 'bar' ? (
            <rect
              x={point.x - slot * 0.28}
              y={point.y}
              width={slot * 0.56}
              height={Math.max(1, yOf(min) - point.y)}
              rx="3"
              fill="#1c1917"
            />
          ) : (
            <circle cx={point.x} cy={point.y} r="4.5" fill="#fff" stroke="#1c1917" strokeWidth="2" />
          )}
          <text x={point.x} y={point.y - 9} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1c1917">
            {point.value}
          </text>
          <text x={point.x} y={h - 8} textAnchor="middle" fontSize="12" fill="#44403c">
            {point.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function MixChart({ points }: { points: SeriesPoint[] }) {
  const total = points.reduce((sum, point) => sum + point.value, 0) || 1;
  const colors = ['#1c1917', '#44403c', '#78716c', '#a8a29e', '#57534e'];
  const radius = 72;
  const circ = 2 * Math.PI * radius;
  let cursor = 0;
  return (
    <svg viewBox="0 0 560 248" className="paper-svg" role="img" aria-label="Mix">
      {points.map((point, index) => {
        const frac = point.value / total;
        const dash = frac * circ;
        const rot = cursor * 360 - 90;
        cursor += frac;
        return (
          <circle
            key={point.label}
            cx="118"
            cy="124"
            r={radius}
            fill="none"
            stroke={colors[index % colors.length]}
            strokeWidth="30"
            strokeDasharray={`${dash} ${circ - dash}`}
            transform={`rotate(${rot} 118 124)`}
          />
        );
      })}
      <text x="118" y="120" textAnchor="middle" fontSize="18" fontWeight="700" fill="#1c1917">
        {Math.round(total)}
      </text>
      <text x="118" y="140" textAnchor="middle" fontSize="11" fill="#78716c">
        total
      </text>
      {points.map((point, index) => (
        <g key={point.label}>
          <rect x="250" y={34 + index * 32} width="12" height="12" fill={colors[index % colors.length]} />
          <text x="272" y={45 + index * 32} fontSize="13" fill="#1c1917">
            {point.label}
          </text>
          <text x="500" y={45 + index * 32} textAnchor="end" fontSize="13" fontWeight="700" fill="#1c1917">
            {point.value} · {Math.round((point.value / total) * 100)}%
          </text>
        </g>
      ))}
    </svg>
  );
}

export function PaperCharts({
  figure,
  unit,
  kind,
  points,
}: {
  figure: string;
  unit: string;
  kind: string;
  points: SeriesPoint[];
}) {
  if (points.length < 2) return null;
  const mix = kind === 'dots' || kind === 'donut' || kind === 'hbar';
  const primary = kind === 'area' ? 'area' : kind === 'bar' || kind === 'range' ? 'bar' : 'line';
  return (
    <section className="paper-charts">
      <article className="paper-chart-card">
        <h3>{figure}</h3>
        <p>{unit}</p>
        {mix ? <MixChart points={points} /> : <SeriesChart points={points} mode={primary} />}
      </article>
      <article className="paper-chart-card">
        <h3>{mix ? 'Composition' : 'Same series, by period'}</h3>
        <p>{unit}</p>
        <SeriesChart points={points} mode={mix || primary === 'bar' ? 'line' : 'bar'} />
      </article>
    </section>
  );
}
