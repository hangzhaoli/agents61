type Point = { label: string; value: number };
export type ChartKind = 'bar' | 'line' | 'area' | 'dots' | 'range';
export type CoverKind = 'masthead' | 'split' | 'memo' | 'terminal' | 'poster' | 'ledger' | 'quote' | 'sheet';

export function FinanceChart({
  points,
  kind,
  tall,
  unit,
}: {
  points: Point[];
  kind: ChartKind;
  tall?: boolean;
  unit?: string;
}) {
  const max = Math.max(...points.map((p) => p.value), 1);
  const min = Math.min(...points.map((p) => p.value), 0);
  const peak = points.reduce((a, b) => (b.value > a.value ? b : a));
  const h = tall ? 220 : 78;
  const w = tall ? 560 : 280;
  const padL = kind === 'range' ? (tall ? 52 : 28) : tall ? 28 : 8;
  const padR = tall ? 28 : 8;
  const padT = tall ? 26 : 6;
  const padB = 20;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const step = points.length > 1 ? innerW / (points.length - 1) : innerW;
  const floor = Math.min(min, 0);
  const span = max - floor || 1;
  const yOf = (value: number) => padT + innerH - ((value - floor) / span) * innerH;
  const coords = points.map((p, i) => `${padL + i * step},${yOf(p.value)}`).join(' ');
  const area = `${padL},${padT + innerH} ${coords} ${padL + (points.length - 1) * step},${padT + innerH}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="home-demo-chart" role="img" aria-label={unit || kind}>
      {tall && unit ? (
        <text x="8" y="14" fontSize="11" fill="#64748b">
          {unit}
        </text>
      ) : null}
      {kind === 'range'
        ? points.map((p, i) => {
            const rowH = innerH / points.length;
            const y = padT + i * rowH + 3;
            const bw = Math.max(4, (p.value / max) * (innerW - 28));
            return (
              <g key={p.label}>
                <text x={padL - 6} y={y + rowH * 0.55} textAnchor="end" fontSize="10" fill="#64748b">
                  {p.label}
                </text>
                <rect x={padL} y={y} width={bw} height={Math.max(5, rowH - 7)} rx="2" fill="#0f172a" />
                {tall ? (
                  <text x={padL + bw + 4} y={y + rowH * 0.62} fontSize="10" fill="#334155">
                    {p.value}
                  </text>
                ) : null}
              </g>
            );
          })
        : null}
      {kind === 'area' || kind === 'line' ? (
        <>
          {kind === 'area' ? <polygon points={area} fill="rgba(15,23,42,0.14)" /> : null}
          <polyline points={coords} fill="none" stroke="#0f172a" strokeWidth={tall ? 2.4 : 1.8} />
          {points.map((p, i) => (
            <g key={p.label}>
              <circle cx={padL + i * step} cy={yOf(p.value)} r={tall ? 3.4 : 2.1} fill="#0f172a" />
              {tall ? (
                <text x={padL + i * step} y={yOf(p.value) - 8} textAnchor="middle" fontSize="11" fill="#334155">
                  {p.value}
                </text>
              ) : null}
              <text x={padL + i * step} y={h - 4} textAnchor="middle" fontSize="10" fill="#64748b">
                {p.label}
              </text>
            </g>
          ))}
        </>
      ) : null}
      {kind === 'dots'
        ? points.map((p, i) => {
            const cx = padL + (i + 0.5) * (innerW / points.length);
            const r = 3 + (p.value / max) * (tall ? 18 : 10);
            return (
              <g key={p.label}>
                <circle
                  cx={cx}
                  cy={padT + innerH * 0.48}
                  r={r}
                  fill={p.label === peak.label ? '#0f172a' : 'rgba(15,23,42,0.28)'}
                />
                {tall ? (
                  <text x={cx} y={padT + 10} textAnchor="middle" fontSize="11" fill="#334155">
                    {p.value}
                  </text>
                ) : null}
                <text x={cx} y={h - 4} textAnchor="middle" fontSize="10" fill="#64748b">
                  {p.label}
                </text>
              </g>
            );
          })
        : null}
      {kind === 'bar'
        ? points.map((p, i) => {
            const gap = tall ? 12 : 6;
            const barW = (innerW - gap * (points.length - 1)) / points.length;
            const bh = Math.max(3, (p.value / max) * innerH);
            const x = padL + i * (barW + gap);
            const y = padT + innerH - bh;
            return (
              <g key={p.label}>
                <rect x={x} y={y} width={barW} height={bh} rx="2" fill="#0f172a" />
                {tall ? (
                  <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="11" fill="#334155">
                    {p.value}
                  </text>
                ) : null}
                <text x={x + barW / 2} y={h - 4} textAnchor="middle" fontSize="10" fill="#64748b">
                  {p.label}
                </text>
              </g>
            );
          })
        : null}
    </svg>
  );
}

export function DemoCover({
  demo,
  pages,
}: {
  demo: {
    id: string;
    title: string;
    caption: string;
    author: string;
    cover: CoverKind;
    chart: ChartKind;
    layout: string;
    points: Point[];
  };
  pages: number;
}) {
  const chart = <FinanceChart points={demo.points} kind={demo.chart} />;
  if (demo.cover === 'masthead') {
    return (
      <span className="home-demo-cover home-demo-cover-mast">
        <span className="home-demo-cover-kicker">{demo.layout} · {pages} pages</span>
        <span className="home-demo-cover-title">{demo.title}</span>
        <span className="home-demo-cover-foot">{demo.author}</span>
      </span>
    );
  }
  if (demo.cover === 'terminal') {
    return (
      <span className="home-demo-cover home-demo-cover-term">
        <span className="home-demo-cover-kicker">note/{demo.id}</span>
        {demo.points.slice(0, 4).map((p) => (
          <span key={p.label} className="home-demo-cover-row">
            <span>{p.label}</span>
            <span>{p.value}</span>
          </span>
        ))}
        <span className="home-demo-cover-foot">{pages}p · {demo.chart}</span>
      </span>
    );
  }
  if (demo.cover === 'memo') {
    return (
      <span className="home-demo-cover home-demo-cover-memo">
        <span className="home-demo-cover-kicker">Memorandum</span>
        <span className="home-demo-cover-title">{demo.title}</span>
        <span className="home-demo-cover-foot">{pages} pages · {demo.author}</span>
      </span>
    );
  }
  if (demo.cover === 'quote') {
    return (
      <span className="home-demo-cover home-demo-cover-quote">
        <span className="home-demo-cover-title">{demo.caption}</span>
        <span className="home-demo-cover-foot">{demo.author} · {pages} pages</span>
      </span>
    );
  }
  if (demo.cover === 'poster') {
    const peak = demo.points.reduce((a, b) => (b.value > a.value ? b : a));
    return (
      <span className="home-demo-cover home-demo-cover-poster">
        <span className="home-demo-cover-stat">{peak.value}</span>
        <span className="home-demo-cover-title">{demo.title}</span>
        <span className="home-demo-cover-foot">{peak.label} · {pages} pages</span>
      </span>
    );
  }
  if (demo.cover === 'ledger') {
    return (
      <span className="home-demo-cover home-demo-cover-ledger">
        <span className="home-demo-cover-kicker">{demo.title}</span>
        {demo.points.slice(0, 4).map((p) => (
          <span key={p.label} className="home-demo-cover-row">
            <span>{p.label}</span>
            <span>{p.value}</span>
          </span>
        ))}
      </span>
    );
  }
  if (demo.cover === 'split') {
    return (
      <span className="home-demo-cover home-demo-cover-split">
        <span>
          <span className="home-demo-cover-kicker">{pages} pages</span>
          <span className="home-demo-cover-title">{demo.title}</span>
        </span>
        <span className="home-demo-cover-chart">{chart}</span>
      </span>
    );
  }
  return (
    <span className="home-demo-cover home-demo-cover-sheet">
      <span className="home-demo-cover-title">{demo.title}</span>
      {chart}
    </span>
  );
}
