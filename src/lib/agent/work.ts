import { extractTicker } from '@/lib/extract-ticker';
import { isPopularTicker } from '@/lib/popular-tickers';
import { detectSpecialistTask } from '@/lib/desk-harness';
import { parseAgentTaskId } from '@/lib/agent-tasks';

export type Evidence = { title: string; rows: string[][]; method: string; url?: string };
export type ContextTurn = { question: string; answer: string };
export function priorTurns(value: unknown): ContextTurn[] {
  if (!Array.isArray(value)) return [];
  return value
    .slice(-5)
    .flatMap((v) =>
      typeof v?.question === 'string' && typeof v.answer === 'string'
        ? [{ question: v.question.slice(0, 900), answer: v.answer.slice(0, 2300) }]
        : []
    );
}
const aliases: Record<string, string> = {
  nvidia: 'NVDA',
  英伟达: 'NVDA',
  apple: 'AAPL',
  苹果: 'AAPL',
  microsoft: 'MSFT',
  微软: 'MSFT',
  amazon: 'AMZN',
  亚马逊: 'AMZN',
  tesla: 'TSLA',
  特斯拉: 'TSLA',
  谷歌: 'GOOGL',
  google: 'GOOGL',
  alphabet: 'GOOGL',
  meta: 'META',
  netflix: 'NFLX',
  berkshire: 'BRK-B',
};
export function symbols(text: string) {
  const result = new Set<string>();
  for (const part of text.match(
    /英伟达|微软|苹果|特斯拉|亚马逊|谷歌|\$?\b[A-Za-z]+(?:[.-][A-Za-z])?\b/g
  ) ?? []) {
    const raw = part.replace(/^\$/, '').replace('.', '-'),
      s = raw.toUpperCase();
    const alias = Object.hasOwn(aliases, raw.toLowerCase()) ? aliases[raw.toLowerCase()] : undefined;
    if (alias) result.add(alias);
    else if (
      /^[A-Z]{1,5}(-[A-Z])?$/.test(s) &&
      !/^(DCF|FCF|WACC|ROIC|ROA|EBIT|EBITDA|PEG|YOY|QOQ|AI|ETF|CSV|IPO|USD|USA|EPS|PDF|PPT|PPTX|XLSX|PE|VS|CFO|FY|ADR|NAV|IRR|RISK|TAM|GDP|DCA|CAGR|ESG|LTM|TTM|NEWS|SHEET|EV|BTC|ETH|SOL)$/.test(
        s
      ) &&
      (part.startsWith('$') ||
        (((s === raw && s.length > 1) ||
          (isPopularTicker(s) &&
            s.length > 1 &&
            !/^(COST|CAT|COIN|SPY|DIS|BA|MA|MU|HD|PG|KO|GE|CRM)$/.test(s))) &&
          extractTicker(s) === s))
    )
      result.add(s);
  }
  return [...result].slice(0, 3);
}
export function planWork(
  question: string,
  taskId: unknown,
  prior: ContextTurn[],
  hasFiles: boolean,
  master?: string
) {
  const task = master
    ? null
    : detectSpecialistTask(question, parseAgentTaskId(typeof taskId === 'string' ? taskId : null));
  const ids = symbols(question);
  const marketNews = /market (news|headlines?|update|today)|市场新闻|大盘消息|今日市场/i.test(question);
  const news =
    marketNews ||
    /\b(news|headlines?|latest developments)\b|新闻|最新消息|有什么消息/i.test(question) ||
    (ids.length > 0 && /\btoday\b|今天/i.test(question));
  const crypto = /\b(BTC|bitcoin|ETH|ethereum|SOL|solana)\b|比特币|以太坊/i.test(question);
  const follow = prior.length > 0 && !ids.length;
  const finance =
    /earnings|filing|revenue|profit|cash flow|10-[kq]|margin|fundamental|财报|营收|利润|估值|现金流|股价|最新/i.test(
      question
    );
  const inherited =
    follow && !marketNews && (finance || news)
      ? prior
          .slice()
          .reverse()
          .map((t) =>
            t.answer.startsWith('Illustrative fictional sample.') ? [] : symbols(t.question)
          )
          .find((v) => v.length)
      : null;
  const tickers = crypto || master || (hasFiles && !finance) ? [] : ids.length ? ids : inherited ?? [];
  return {
    task,
    tickers,
    marketNews,
    news: news && !master && !hasFiles,
    crypto: crypto && !master && !hasFiles,
    follow,
  };
}

// A conservative two-period check. Never infer missing numbers, units or periods.
function numberCell(v: string) {
  const t = v
    .trim()
    .replace(/^"|"$/g, '')
    .replace(/[$,]/g, '')
    .replace(/^\((.*)\)$/, '-$1');
  return /^-?\d+(\.\d+)?$/.test(t) && Number.isFinite(+t) ? +t : null;
}
export function epsCheck(source: string): Evidence | null {
  if (
    !source ||
    source.includes('truncated') ||
    source.split('## Sheet:').length > 2 ||
    source.split('--- ATTACHMENT').length > 2
  )
    return null;
  const lines = source
    .split(/\r?\n/)
    .filter((v) => v.includes(','))
    .map((v) => v.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((c) => c.trim().replace(/^"|"$/g, '')));
  const header = lines[0];
  if (!header || header.length !== 3 || header[1] === header[2] || !header[1] || !header[2])
    return null;
  const profit = lines.filter((r) => /^(net income|net profit|净利润)\s*(\([^)]*\))?$/i.test(r[0]));
  const shares = lines.filter((r) =>
    /^(diluted (weighted average )?shares( outstanding)?|稀释股数|摊薄股数)\s*(\([^)]*\))?$/i.test(r[0])
  );
  if (profit.length !== 1 || shares.length !== 1 || profit[0].length !== 3 || shares[0].length !== 3)
    return null;
  const scale = (s: string) =>
    (s.match(/\((.*)\)/)?.[1] ?? '').toLowerCase().replace(/usd|\$|元|股|\s/g, '');
  if (scale(profit[0][0]) !== scale(shares[0][0])) return null;
  const [a, b, c, d] = [profit[0][1], profit[0][2], shares[0][1], shares[0][2]].map(numberCell);
  if (a == null || b == null || c == null || d == null || c <= 0 || d <= 0) return null;
  const f = (v: number) => v.toFixed(4);
  return {
    title: 'EPS reconciliation',
    rows: [
      ['Metric', header[1], header[2]],
      profit[0],
      shares[0],
      ['EPS', f(a / c), f(b / d)],
      ['Profit effect', '', f((b - a) / c)],
      ['Share count effect', '', f(b / d - b / c)],
    ],
    method:
      'Uploaded data in column order. EPS = net income / diluted shares. Profit changes first at the initial share count, followed by the share change. Assumes consistent units.',
  };
}
