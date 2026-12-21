/**
 * MiniMax M4 (OpenAI-compatible). Enable with LLM_PROVIDER=minimax.
 * Docs vary by region — override MINIMAX_BASE_URL / MINIMAX_MODEL when ready.
 */

import type { ChatMessage, ChatResult, ModelLane } from '@/lib/llm/types';

const DEFAULT_BASE = 'https://api.minimax.chat/v1';

export function hasMinimaxKey(): boolean {
  return Boolean(process.env.MINIMAX_API_KEY?.trim());
}

function modelForLane(lane: ModelLane): string {
  const override = process.env.MINIMAX_MODEL?.trim();
  if (override) return override;
  // Product target: MiniMax M4. Confirm the exact id when the key is live.
  return lane === 'card' ? 'MiniMax-M4' : 'MiniMax-M4';
}

type CompletionJson = {
  choices?: Array<{ message?: { content?: string | null } }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
};

export async function minimaxChatRaw(opts: {
  lane: ModelLane;
  messages: ChatMessage[];
  thinking: boolean;
  effort?: 'low' | 'high' | 'max';
  timeoutMs: number;
  maxTokens: number;
  temperature?: number;
}): Promise<ChatResult> {
  const key = process.env.MINIMAX_API_KEY?.trim();
  if (!key) throw new Error('MINIMAX_API_KEY missing');

  const model = modelForLane(opts.lane);
  const base = (process.env.MINIMAX_BASE_URL?.trim() || DEFAULT_BASE).replace(/\/$/, '');
  const body: Record<string, unknown> = {
    model,
    messages: opts.messages,
    stream: false,
    max_tokens: opts.maxTokens,
  };
  if (opts.temperature != null) body.temperature = opts.temperature;

  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), opts.timeoutMs);
  try {
    const res = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify(body),
      signal: ac.signal,
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`MiniMax HTTP ${res.status}${detail ? `: ${detail.slice(0, 240)}` : ''}`);
    }
    const json = (await res.json()) as CompletionJson;
    const content = json.choices?.[0]?.message?.content?.trim() || '';
    if (!content) throw new Error('Empty MiniMax content');
    const promptTokens = json.usage?.prompt_tokens ?? 0;
    const completionTokens = json.usage?.completion_tokens ?? 0;
    return {
      content,
      model: 'minimax-m4',
      provider: 'minimax',
      usage: {
        promptTokens,
        completionTokens,
        totalTokens: json.usage?.total_tokens ?? promptTokens + completionTokens,
      },
    };
  } finally {
    clearTimeout(timer);
  }
}
