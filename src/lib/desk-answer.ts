/**
 * Ordinary asks get one fluent answer. A desk document is only for an explicit note.
 */

export function wantsDeskDocument(message: string): boolean {
  const q = message.trim();
  if (!q) return false;
  if (/^research\b/i.test(q)) return true;
  return /\b(dossier|memorandum|research note|peer table|comparable company|\bcomps\b|\bdcf\b|\bwacc\b|10-k|10-q)\b|研究报告|写一份|备忘录|可比公司|现金流折现|同行比较|对标/i.test(
    q,
  );
}

export type DirectAnswer = {
  thinking: string[];
  answer: string;
  basis: string;
  limit: string;
  next: string[];
};

function bullets(block: string | undefined): string[] {
  return (block || '')
    .split('\n')
    .map((line) => line.replace(/^\s*[-*•\d.、)]+\s*/, '').trim())
    .filter((line) => line.length > 1);
}

const LABEL = String.raw`(?:THINKING|思考|ANSWER|回答|BASIS|依据|LIMIT|边界|NEXT|接下来)`;

/** Labels sit on their own line. A sentence that merely ends in "answer:" is not a label. */
function section(text: string, name: string, until: string | null): string {
  const stop = until ? `\\n\\s*(?:${until})\\s*[:：]|` : '';
  const re = new RegExp(`(?:^|\\n)\\s*(?:${name})\\s*[:：]\\s*([\\s\\S]*?)(?=${stop}$)`, 'i');
  return text.match(re)?.[1]?.trim() || '';
}

/** Pull a thinking chain, the answer, and follow-up questions out of a free reply. */
export function parseDirectAnswer(raw: string): DirectAnswer {
  const text = raw.replace(/\r/g, '').trim();
  const thinking = section(text, 'THINKING|思考', LABEL);
  const answer = section(text, 'ANSWER|回答', 'BASIS|依据|LIMIT|边界|NEXT|接下来');
  const basis = section(text, 'BASIS|依据', 'LIMIT|边界|NEXT|接下来');
  const limit = section(text, 'LIMIT|边界', 'NEXT|接下来');
  const next = section(text, 'NEXT|接下来', null);
  return {
    thinking: bullets(thinking).slice(0, 6),
    answer: answer || text,
    basis,
    limit,
    next: bullets(next).slice(0, 3),
  };
}

const MASTERS_LOOK = /^(?:大师怎么看|How the masters see it)(?:[:：]|\s|$)/;

/** A short further ask: a few published methods, still one reply. */
export function isMastersLook(message: string): boolean {
  return MASTERS_LOOK.test(message.trim());
}

export function mastersLookAsk(
  question: string,
  answer: string,
): { title: string; prompt: string } | null {
  const q = question.replace(/\s+/g, ' ').trim();
  if (!q || isMastersLook(q)) return null;
  const zh = /[\u4e00-\u9fff]/.test(`${question}\n${answer}`);
  const subject = q.length > 48 ? `${q.slice(0, 47).trim()}…` : q;
  const prior = answer.replace(/\s+/g, ' ').trim().slice(0, 420);
  if (zh) {
    const title = `大师怎么看：${subject}`;
    return {
      title,
      prompt: [
        title,
        '用三四位方法明显不同、并且公开写过原则的投资人，各用一两句说他们会怎么看。只用发表过的方法。不要编生平，不要开会，不要写报告，不要给买卖。',
        prior ? `刚才的判断：${prior}` : '',
      ]
        .filter(Boolean)
        .join('\n\n'),
    };
  }
  const title = `How the masters see it: ${subject}`;
  return {
    title,
    prompt: [
      title,
      'Name three or four investors with clearly different published methods. One or two sentences each, only from principles they have published. Do not invent a biography, do not hold a meeting, do not write a report, and do not give a buy or sell.',
      prior ? `The judgment just given: ${prior}` : '',
    ]
      .filter(Boolean)
      .join('\n\n'),
  };
}

export const MASTERS_LOOK_SYSTEM = `They asked how a few published investors would see this. In ANSWER, write three or four short paragraphs in the user's language. Each paragraph starts with the person's name, then one or two sentences in that published method. No panel transcript, no memo headings, no buy or sell. NEXT is three short further questions, not another request to convene masters.`;

export const DIRECT_ANSWER_SYSTEM = `You are Agents61. The user is talking to you. Answer what they asked, in their language, with the freedom of a strong model.

Answer directly. Do not write a research report, a memo, a dossier, or a committee of investors unless they explicitly asked for that document.

Named investors are optional color later. Do not open by role-playing a panel.

If they ask whether to buy or sell, do not give an order. Say what the move does and does not prove, and what would change the judgment.

Format exactly, with these labels:
ANSWER:
The judgment in prose. Paragraphs. No memo headings. As long as the question deserves, and no longer.
BASIS:
One short paragraph: what the judgment actually rests on. Name the public fact, or say the fact is missing.
LIMIT:
One short paragraph: what would change the judgment. Not a price target.
NEXT:
- a follow-up they might actually ask
- a second
- a third`;
