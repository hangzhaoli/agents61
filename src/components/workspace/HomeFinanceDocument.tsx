import { FinanceChart, type ChartKind } from './home-finance-charts';
import { pagesFor, type ReportPage } from './home-finance-report-more';
import DemoCloserRead from './DemoCloserRead';

type Point = { label: string; value: number };
type LayoutKind = 'dossier' | 'memo' | 'brief' | 'ledger' | 'dialogue';

type DemoDoc = {
  id: string;
  title: string;
  caption: string;
  prompt: string;
  author: string;
  chart: ChartKind;
  layout: LayoutKind;
  take: number;
  unit: string;
  figure: string;
  points: Point[];
};

function signOff(author: string) {
  return `— ${author}, persona agent`;
}

function Prose({ pages, chart, points, unit, figure }: {
  pages: ReportPage[];
  chart: ChartKind;
  points: Point[];
  unit: string;
  figure: string;
}) {
  return (
    <>
      {pages.map((page) => (
        <section key={page.heading} className="home-doc-section">
          <h3>{page.heading}</h3>
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
          {page.figure ? (
            <>
              <FinanceChart points={points} kind={chart} tall unit={unit} />
              <p className="home-doc-caption">{figure}. Illustration for this ask, not a live filing.</p>
            </>
          ) : null}
        </section>
      ))}
    </>
  );
}

export default function HomeFinanceDocument({ demo }: { demo: DemoDoc }) {
  const pages = pagesFor(demo.id, demo.take);
  const signed = signOff(demo.author);

  if (demo.layout === 'brief') {
    const [first, ...rest] = pages;
    return (
      <article className="home-doc">
        <header className="home-doc-cover">
          <h2>{demo.title}</h2>
          <p className="home-doc-sub">{demo.prompt}</p>
        </header>
        {first ? (
          <section className="home-doc-section">
            <p className="home-doc-lead">{first.paragraphs[0]}</p>
            {first.paragraphs.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
            {first.figure ? (
              <>
                <FinanceChart points={demo.points} kind={demo.chart} tall unit={demo.unit} />
                <p className="home-doc-caption">{demo.figure}</p>
              </>
            ) : null}
          </section>
        ) : null}
        <Prose pages={rest} chart={demo.chart} points={demo.points} unit={demo.unit} figure={demo.figure} />
        <DemoCloserRead id={demo.id} title={demo.title} prompt={demo.prompt} />
        <p className="home-demo-sign">{signed}</p>
      </article>
    );
  }

  if (demo.layout === 'dialogue') {
    return (
      <article className="home-doc">
        <header className="home-doc-cover">
          <h2>{demo.title}</h2>
          <p className="home-doc-sub">{demo.prompt}</p>
        </header>
        {pages.map((page, index) => (
          <section key={page.heading} className="home-doc-section">
            <h3>Q{index + 1}. {page.heading}</h3>
            {page.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
            {page.figure ? (
              <>
                <FinanceChart points={demo.points} kind={demo.chart} tall unit={demo.unit} />
                <p className="home-doc-caption">{demo.figure}</p>
              </>
            ) : null}
          </section>
        ))}
        <DemoCloserRead id={demo.id} title={demo.title} prompt={demo.prompt} />
        <p className="home-demo-sign">{signed}</p>
      </article>
    );
  }

  if (demo.layout === 'ledger') {
    return (
      <article className="home-doc">
        <header className="home-doc-cover">
          <h2>{demo.title}</h2>
          <p className="home-doc-sub">{demo.prompt}</p>
        </header>
        <section className="home-doc-section">
          <table className="home-doc-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>{demo.unit}</th>
              </tr>
            </thead>
            <tbody>
              {demo.points.map((point) => (
                <tr key={point.label}>
                  <td>{point.label}</td>
                  <td>{point.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="home-doc-caption">{demo.figure}. Worked rows for this comparison, not a live tape.</p>
          <FinanceChart points={demo.points} kind={demo.chart} tall unit={demo.unit} />
        </section>
        <Prose pages={pages.filter((page) => !page.figure)} chart={demo.chart} points={demo.points} unit={demo.unit} figure={demo.figure} />
        <DemoCloserRead id={demo.id} title={demo.title} prompt={demo.prompt} />
        <p className="home-demo-sign">{signed}</p>
      </article>
    );
  }

  if (demo.layout === 'memo') {
    return (
      <article className="home-doc">
        <header className="home-doc-cover">
          <p className="home-doc-class">Memorandum</p>
          <h2>{demo.title}</h2>
          <p className="home-doc-sub">{demo.prompt}</p>
        </header>
        <Prose pages={pages} chart={demo.chart} points={demo.points} unit={demo.unit} figure={demo.figure} />
        <DemoCloserRead id={demo.id} title={demo.title} prompt={demo.prompt} />
        <p className="home-demo-sign">{signed}</p>
      </article>
    );
  }

  return (
    <article className="home-doc">
      <header className="home-doc-cover">
        <h2>{demo.title}</h2>
        <p className="home-doc-sub">{demo.prompt}</p>
        {pages.length > 3 ? (
          <ol className="home-doc-toc">
            {pages.map((page) => (
              <li key={page.heading}>
                <span>{page.heading}</span>
              </li>
            ))}
          </ol>
        ) : null}
      </header>
      <Prose pages={pages} chart={demo.chart} points={demo.points} unit={demo.unit} figure={demo.figure} />
      <DemoCloserRead id={demo.id} title={demo.title} prompt={demo.prompt} />
      <p className="home-demo-sign">{signed}</p>
    </article>
  );
}
