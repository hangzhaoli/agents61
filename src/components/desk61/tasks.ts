import type { AgentStep } from '@/lib/agent/steps';
import type { Evidence } from '@/lib/agent/work';
import type { ParsedAttachment } from '@/lib/desk-attachment';

export type Turn = {
  question: string;
  answer: string;
  master?: string;
  task?: string;
  steps: AgentStep[];
  evidence: Evidence[];
  basis?: string;
  limit?: string;
  next?: string[];
  error?: string;
  sample?: number;
  title?: string;
};
export type Task = {
  id: string;
  name: string;
  files: ParsedAttachment[];
  turns: Turn[];
  pending?: boolean;
};
export function createTask(
  question: string,
  files: ParsedAttachment[] = [],
  master?: string,
  task?: string
): Task {
  return {
    id: crypto.randomUUID(),
    name: question.slice(0, 78),
    files,
    pending: true,
    turns: [{ question, master, task, steps: [], answer: '', evidence: [] }],
  };
}
export function readTasks(owner: string): Task[] {
  try {
    return JSON.parse(sessionStorage.getItem('a61.tasks.' + owner) || '[]');
  } catch {
    return [];
  }
}
export function saveTasks(owner: string, list: Task[]) {
  try {
    sessionStorage.setItem('a61.tasks.' + owner, JSON.stringify(list.slice(0, 30)));
    window.dispatchEvent(new Event('a61.tasks'));
    return true;
  } catch {
    return false;
  }
}
export function saveTask(owner: string, t: Task) {
  return saveTasks(owner, [t, ...readTasks(owner).filter((v) => v.id !== t.id)]);
}
export const samples: Turn[] = [
  {
    sample: 0,
    question:
      'Break down ACME’s EPS growth. How much came from higher profit and how much from fewer shares?',
    title: 'Fewer shares explain 66% of the increase.',
    basis:
      'Divide net income by weighted average diluted shares. Profit increased by $6m on the original 100m shares, contributing $0.06. At the new profit level, reducing the denominator from 100m to 90m adds another $0.1178. The two effects sum to $0.1778.',
    limit:
      'A lower average share count does not establish a repurchase. Compare the share roll-forward, new issuance and repurchase cost with free cash flow.',
    next: [
      'What if diluted shares had fallen by only 5%?',
      'Which equity disclosures would confirm buybacks?',
    ],
    answer:
      'EPS rose 17.8% while net income grew 6%. Holding the share count flat puts EPS at $1.06. The lower share count takes it to $1.18. Check the equity note before attributing the decline to buybacks.',
    steps: [],
    evidence: [
      {
        title: 'Earnings per share',
        method:
          'Change earnings first, then share count. Contributions use unrounded EPS. Reversing the order changes the split.',
        rows: [
          ['Metric', 'FY 24', 'FY 25', 'Change'],
          ['Net income ($m)', '100', '106', '+6.0%'],
          ['Diluted shares (m)', '100', '90', '−10.0%'],
          ['Diluted EPS ($)', '1.00', '1.18', '+17.8%'],
          ['EPS at FY 24 share count ($)', '1.00', '1.06', '+6.0%'],
        ],
      },
    ],
  },
  {
    sample: 1,
    question: 'Compare Orchard and Grove. Which company converts more sales to free cash flow?',
    title: 'Orchard now leads by 4 percentage points.',
    basis:
      'Both firms recorded $100m of sales in each year. Orchard gained 3 percentage points and Grove lost 3. The spread moved from −2 to +4 points, a 6-point swing.',
    limit:
      'If Orchard deferred $4m of normal investment, its adjusted free cash flow would fall to $18m, eliminating the lead. Compare capital spending and working capital over several years.',
    next: [
      'Normalize both companies for $2m of extra capital spending.',
      'What would confirm the improvement is recurring?',
    ],
    answer:
      'Orchard kept $22 of every $100 in sales as free cash flow, up from $19. Grove slipped from $21 to $18. Check whether working capital or lower investment drove the change.',
    steps: [],
    evidence: [
      {
        title: 'Free cash flow margin',
        method:
          'Free cash flow equals operating cash flow less capital spending. Divide it by sales to calculate the margin.',
        rows: [
          ['Metric ($m)', 'FY 24', 'FY 25'],
          ['Orchard sales', '100', '100'],
          ['Orchard operating cash flow', '26', '30'],
          ['Orchard capital spending', '7', '8'],
          ['Orchard FCF', '19', '22'],
          ['Orchard margin', '19%', '22%'],
          ['Grove sales', '100', '100'],
          ['Grove operating cash flow', '29', '28'],
          ['Grove capital spending', '8', '10'],
          ['Grove FCF', '21', '18'],
          ['Grove margin', '21%', '18%'],
        ],
      },
    ],
  },
  {
    sample: 2,
    question: 'Renewals are steady, so I think customer loyalty is strong. What might I be missing?',
    title: 'Stable renewals can hide weaker demand.',
    basis:
      'Average spend per visit rose from $10.00 to $10.22 because visits declined faster than spend. The drop in frequency is the first signal to investigate, even with renewals unchanged.',
    limit:
      'The averages may reflect a change in customer mix. Follow the same customers in both quarters, split automatic and voluntary renewals, then compare visits and spending within each group.',
    next: [
      'Design a cohort table for testing this thesis.',
      'What could explain fewer visits without a loss of loyalty?',
    ],
    answer:
      'Renewals held at 90%, yet visits fell 10% and spending per customer fell 8%. Check whether automatic renewals mask a drop in active use. The file lacks a split by renewal type.',
    steps: [],
    evidence: [
      {
        title: 'Customer engagement',
        method:
          'Compare voluntary renewals with automatic renewals. Track spending within each group across quarters.',
        rows: [
          ['Metric', 'Q1', 'Q2'],
          ['Renewal rate', '90%', '90%'],
          ['Visits per user', '10', '9'],
          ['Spend per user ($)', '100', '92'],
          ['Spend per visit ($)', '10.00', '10.22'],
        ],
      },
    ],
  },
];
export const sampleNames = [
  'What drove EPS growth?',
  'Whose FCF margin is higher?',
  'Where could my thesis fail?',
];
export const sampleSteps = [
  [
    'Read net income and share counts',
    'Recalculated diluted EPS for both years',
    'Reconciled both effects to the change in EPS',
  ],
  ['Aligned fiscal periods', 'Divided free cash flow by sales', 'Compared changes in margin'],
  [
    'Read the customer data',
    'Compared renewals, visits and spend',
    'Identified the missing cohort breakdown',
  ],
];
export const sampleFiles = ['ACME_financials.xlsx', 'Peer_cash_flow.xlsx', 'Customer_metrics.xlsx'];
export const reviews = [
  [
    'Would the business still look as strong if the share count stayed flat? I’d check how much cash it earns after reinvestment, then examine the price of any repurchases.',
    'Could the earnings improvement disappear if share issuance picked up again? Check dilution and the cost of offsetting it.',
  ],
  [
    'Which business can keep generating cash after reinvesting enough to protect its competitive position?',
    'Suppose Orchard’s lead vanishes next year. Did it postpone capital spending?',
  ],
  [
    'If a competitor cut prices tomorrow, what would keep these customers coming back?',
    'What would stay high even as customers drift away? An automatic renewal rate. I’d check visits between renewals first.',
  ],
];
export function download(turn: Turn) {
  const csv = turn.evidence.length > 0;
  const data = csv
    ? turn.evidence
        .map((e) =>
          [[e.title], ...e.rows, [e.method], ...(e.url ? [[e.url]] : [])]
            .map((r) =>
              r
                .map((cell) => {
                  const safe =
                    /^[\s\u0000-\u001f]*[=+@-]/.test(cell) && !/^[-+]\d+(\.\d+)?%?$/.test(cell)
                      ? "'" + cell
                      : cell;
                  return '"' + safe.replaceAll('"', '""') + '"';
                })
                .join(',')
            )
            .join('\r\n')
        )
        .join('\r\n\r\n')
    : [turn.question, turn.answer, turn.basis, turn.limit].filter(Boolean).join('\n\n');
  const url = URL.createObjectURL(
    new Blob(['\uFEFF' + data], { type: csv ? 'text/csv' : 'text/plain' })
  );
  const a = document.createElement('a');
  a.href = url;
  a.download =
    'Agents61-' + (turn.sample != null ? 'sample-' : '') + (csv ? 'evidence.csv' : 'answer.txt');
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
