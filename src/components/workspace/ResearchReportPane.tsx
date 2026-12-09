'use client';

import { X } from 'lucide-react';
import type { ResearchReport } from '@/lib/research-report';

export default function ResearchReportPane({
  report,
  onClose,
}: {
  report: ResearchReport;
  onClose?: () => void;
}) {
  return (
    <aside className="research-report" aria-label="Research report preview">
      <div className="research-report-bar">
        <span className="research-report-file" title={report.fileName}>
          {report.fileName}
        </span>
        {onClose ? (
          <button type="button" className="research-report-x" aria-label="Close report" onClick={onClose}>
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        ) : null}
      </div>

      <div className="research-report-scroll">
        <header className="research-report-hero">
          <h1>{report.title}</h1>
          <p>{report.subtitle}</p>
        </header>

        <section className="research-report-card research-report-tldr">
          <div className="research-report-verdict">{report.verdict}</div>
          <div className="research-report-tags">
            {report.tags.map((tag) => (
              <span key={tag.label} className={`research-report-tag research-report-tag-${tag.tone}`}>
                {tag.label}
              </span>
            ))}
          </div>
          {report.lead.map((line, index) => (
            <p key={`${index}-${line.slice(0, 24)}`}>{line}</p>
          ))}
          {report.kpis.length ? (
            <div className="research-report-kpis">
              {report.kpis.map((kpi) => (
                <div key={kpi.label} className="research-report-kpi">
                  <div className="research-report-kpi-label">{kpi.label}</div>
                  <div className="research-report-kpi-val">{kpi.value}</div>
                  {kpi.note ? <div className="research-report-kpi-note">{kpi.note}</div> : null}
                </div>
              ))}
            </div>
          ) : null}
        </section>

        {report.sections.map((section, index) => (
          <section key={`${section.heading}-${index}`} className="research-report-card">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={`${index}-${paragraphIndex}`}>{paragraph}</p>
            ))}
            {section.bullets?.length ? (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {report.openQuestions.length ? (
          <section className="research-report-card">
            <h2>Open questions</h2>
            <ul>
              {report.openQuestions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="research-report-card research-report-disc">
          <strong>Disclaimer.</strong> {report.disclaimer}
        </section>
      </div>
    </aside>
  );
}
