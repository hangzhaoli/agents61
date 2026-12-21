import { pagesFor } from './home-finance-report-more';
import { paperMetaFor, type PaperMeta } from './home-finance-paper';
import { PaperCharts, PaperSpread } from './PaperExhibits';

type DemoDoc = {
  id: string;
  title: string;
  caption: string;
  prompt: string;
  author: string;
  take: number;
  unit: string;
  figure: string;
  chart: string;
  points: { label: string; value: number }[];
};

function metaOrFallback(id: string, pages: { heading: string; paragraphs: string[] }[]): PaperMeta {
  const stored = paperMetaFor(id);
  if (stored) return stored;
  const first = pages[0]?.paragraphs[0] || '';
  const last = pages[pages.length - 1];
  return {
    dek: first,
    judgment: pages[1]?.paragraphs[0] || first,
    falsifiers: last?.paragraphs.slice(0, 2) || [],
    unknowns: [],
    sources: ['Company filings and releases. This note does not invent a time series.'],
  };
}

export default function HomeFinanceDocument({ demo }: { demo: DemoDoc }) {
  const pages = pagesFor(demo.id, demo.take);
  const meta = metaOrFallback(demo.id, pages);

  return (
    <article className="paper">
      <header className="paper-mast">
        <p className="paper-kicker">Sample report · {demo.author} framework · AI interpretation</p>
        <h2>{demo.title}</h2>
        <p className="paper-dek">{meta.dek}</p>
      </header>

      <p className="report-disclosure">
        Illustrative figures for this example. Check the underlying filings before using any figures.
      </p>
      <PaperCharts figure={demo.figure} unit={demo.unit} kind={demo.chart} points={demo.points} />

      {meta.judgment ? (
        <section className="paper-judgment">
          <h3>Judgment</h3>
          <p>{meta.judgment}</p>
        </section>
      ) : null}

      <PaperSpread id={demo.id} pages={pages} />

      {pages.length > 1 ? (
        <ol className="paper-toc">
          {pages.map((page, index) => (
            <li key={page.heading}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <a
                href={`#paper-${demo.id}-${index}`}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById(`paper-${demo.id}-${index}`)
                    ?.scrollIntoView({ block: 'start' });
                }}
              >
                {page.heading}
              </a>
            </li>
          ))}
        </ol>
      ) : null}

      {pages.map((page, index) => (
        <section key={page.heading} className="paper-section" id={`paper-${demo.id}-${index}`}>
          <p className="paper-no">{String(index + 1).padStart(2, '0')}</p>
          <h3>{page.heading}</h3>
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </section>
      ))}

      {meta.falsifiers.length ? (
        <section className="paper-box">
          <h3>What would falsify this</h3>
          <ul>
            {meta.falsifiers.map((item) => (
              <li key={item.slice(0, 48)}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {meta.unknowns.length ? (
        <section className="paper-box paper-box-quiet">
          <h3>Not established here</h3>
          <ul>
            {meta.unknowns.map((item) => (
              <li key={item.slice(0, 48)}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <footer className="paper-sources">
        <h3>Sources</h3>
        <ul>
          {meta.sources.map((item) => (
            <li key={item.slice(0, 48)}>{item}</li>
          ))}
        </ul>
        <p>Research only. Not a buy or sell order.</p>
      </footer>
    </article>
  );
}
