import { FinanceChart } from './home-finance-charts';
import { pagesFor } from './home-finance-report-more';

type Point = { label: string; value: number };

type DemoDoc = {
  id: string;
  title: string;
  caption: string;
  prompt: string;
  author: string;
  take: number;
  unit: string;
  figure: string;
  points: Point[];
};

export default function HomeFinanceDocument({ demo }: { demo: DemoDoc }) {
  const pages = pagesFor(demo.id, Math.max(demo.take, 4));
  const total = demo.points.reduce((sum, point) => sum + point.value, 0) || 1;
  const toc = [
    ...pages.map((page, index) => ({ label: page.heading, page: index + 3 })),
    { label: 'Data registry', page: pages.length + 3 },
    { label: 'Figures', page: pages.length + 4 },
  ];

  return (
    <article className="home-doc">
      <header className="home-doc-cover">
        <p className="home-doc-class">Financial Industry Professional Report</p>
        <h2>{demo.title}</h2>
        <p className="home-doc-sub">{demo.caption}</p>
        <p className="home-doc-rule">Report date: February 2026</p>
        <p>Author: {demo.author} 人格代理</p>
        <p>Classification: Research only. Not a rating, not a live filing.</p>
      </header>

      <section className="home-doc-prompt">
        <h3>Prompt template</h3>
        <p>{demo.prompt}</p>
      </section>

      <section className="home-doc-section">
        <p className="home-doc-running">{demo.title} | February 2026</p>
        <h3>Table of Contents</h3>
        <ol className="home-doc-toc">
          {toc.map((item) => (
            <li key={item.label}>
              <span>{item.label}</span>
              <span>{item.page}</span>
            </li>
          ))}
        </ol>
      </section>

      {pages.map((page, index) => (
        <section key={page.heading} className="home-doc-section">
          <p className="home-doc-running">
            {demo.title} | February 2026
          </p>
          <h3>
            {index + 1}. {page.heading}
          </h3>
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </section>
      ))}

      <section className="home-doc-section">
        <p className="home-doc-running">{demo.title} | February 2026</p>
        <h3>Data registry</h3>
        <p>
          The registry is the worked example behind the figures. Shares are the mix of this illustration, not a market print and not a recommendation.
        </p>
        <table className="home-doc-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>{demo.unit}</th>
              <th>Share</th>
            </tr>
          </thead>
          <tbody>
            {demo.points.map((point) => (
              <tr key={point.label}>
                <td>{point.label}</td>
                <td>{point.value}</td>
                <td>{((point.value / total) * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="home-doc-caption">Table 1. {demo.caption}</p>
      </section>

      <section className="home-doc-section">
        <p className="home-doc-running">{demo.title} | February 2026</p>
        <h3>Figures</h3>
        <p>The same series is drawn twice so the level and the mix can be read separately.</p>
        <FinanceChart points={demo.points} kind="hbar" tall unit={demo.unit} />
        <p className="home-doc-caption">{demo.figure}. Values labeled at the end of each bar.</p>
        <FinanceChart points={demo.points} kind="donut" tall unit="Mix" />
        <p className="home-doc-caption">Figure 2. Mix of the same series. Center is the total of the illustration.</p>
      </section>

      <footer className="home-doc-end">
        <p>
          {demo.title}
          <br />
          Financial Industry Professional Report
          <br />
          February 2026
        </p>
        <p className="home-demo-sign">—— {demo.author} 人格代理</p>
      </footer>
    </article>
  );
}
