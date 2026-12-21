import Link from 'next/link';
import { ArrowRight, CirclePlay } from 'lucide-react';
import AuthGateLink from '@/components/auth/AuthGateLink';
import MasterAvatar from '@/components/masters/MasterAvatar';
import { getMasterBySlug } from '@/lib/masters';
import BrandLogo from '@/components/brand/BrandLogo';
import './brand.css';
export default function BrandHero() {
  return (
    <section className="hero61">
      <div className="hero61-inner">
        <div>
          <small>Financial intelligence</small>
          <h1>
            One Agent.
            <br />
            <em>61 Perspectives.</em>
          </h1>
          <p>
            Research markets, analyze financial statements and turn your findings into work you can
            share. Get a second opinion from 61 investing perspectives whenever you need one.
          </p>
          <div className="hero61-actions">
            <AuthGateLink href="/dashboard" guestHref="/register?next=%2Fdashboard">
              Start a task <ArrowRight />
            </AuthGateLink>
            <Link href="/dashboard?entry=run&example=0">
              <CirclePlay />
              See it in action
            </Link>
          </div>
        </div>
        <div className="hero61-art">
          <svg aria-hidden="true" viewBox="0 0 820 650">
            {Array.from({ length: 61 }, (_, i) => (
              <path
                key={i}
                d={'M0 290 C320 ' + (630 + i * 7) + ' 475 ' + (-220 + i * 6) + ' 840 ' + (82 + i * 5)}
                stroke="#d2def0"
                fill="none"
                strokeWidth=".7"
              />
            ))}
          </svg>
          <Link className="hero61-card" href="/dashboard?entry=run&example=0">
            <header>
              <BrandLogo />
              Agents61 <small>Sample analysis</small>
            </header>
            <h2>What drove EPS growth?</h2>
            <p>ACME　 /　 FY 2024 – 2025　 /　 Diluted EPS</p>
            <div>
              <strong>$1.18</strong>
              <b>+17.8%</b>from $1.00 a year earlier
            </div>
            <footer>
              <span>Higher profit</span>
              <span>Fewer shares</span>
            </footer>
            <i />
            <footer>
              <b>+$0.06　/　34%</b>
              <b>+$0.12　/　66%</b>
            </footer>
          </Link>
          <Link className="hero61-note" href="/dashboard?tab=masters#explore">
            <MasterAvatar master={getMasterBySlug('warren-buffett')!} size="lg" />
            <span>
              <small>Buffett’s framework · AI perspective</small>Would the business still look as strong
              if the share count stayed flat?
            </span>
          </Link>
        </div>
      </div>
      <nav>
        {['Analyze a spreadsheet', 'Compare companies', 'Challenge an idea'].map((v, i) => (
          <Link key={v} href={'/dashboard?entry=run&example=' + i}>
            {v}
            <ArrowRight />
            <span>
              {
                [
                  'Separate profit growth from changes in share count.',
                  'Compare free cash flow per dollar of sales.',
                  'Find the weak link in an investment thesis.',
                ][i]
              }
            </span>
          </Link>
        ))}
      </nav>
    </section>
  );
}
