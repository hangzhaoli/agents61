/**
 * News / headline chat mode — plain-language questions + conversational master replies.
 * Distinct from equity IC research templates (FACTS, P/E checklists, source-pack bars).
 */

const NEWS_CHAT_RE =
  /\b(chat panel|three-master|3-master|3 seats?|news comment|headline comment|comment on this (headline|news|hot take)|人话评论|新闻评论|聊聊这条)\b/i;

/** True when the desk should use conversational news replies, not research memos. */
export function isNewsChatMessage(message: string): boolean {
  const q = message.trim();
  if (!q) return false;
  if (NEWS_CHAT_RE.test(q)) return true;
  // Live hot-news prompts start with plain “Talk about this headline”
  if (/^talk about this headline/i.test(q)) return true;
  if (/^news chat:/i.test(q)) return true;
  if (/^聊聊这条(新闻|头条)/i.test(q)) return true;
  return false;
}

/**
 * Turn a raw headline into a plain-language ask for three masters.
 * No research-template instructions (no P/E checklist, no “method lens” bureaucracy).
 */
export function newsPromptFromHeadline(title: string, blurb: string): string {
  const t = title.replace(/\s+/g, ' ').trim().slice(0, 180);
  const ctx = blurb.replace(/\s+/g, ' ').trim().slice(0, 280);
  return [
    'Talk about this headline in plain language (chat panel — 3 seats only).',
    `Headline: “${t}”`,
    ctx ? `Background: ${ctx}` : '',
    'Each master: reply like a sharp person at the dinner table who knows markets — short, clear, human.',
    'Say what this might mean, what would make you wrong, and one open question.',
    'Do NOT run a stock research template. Do NOT invent P/E, P/B, ROE checklists, or “0 passed / 7 unknown.”',
    'No buy or sell tip. Research chat only.',
  ]
    .filter(Boolean)
    .join(' ');
}
