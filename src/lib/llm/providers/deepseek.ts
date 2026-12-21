/**
 * DeepSeek V4 OpenAI-compatible client.
 * Model IDs: deepseek-v4-flash / deepseek-flash, deepseek-v4-pro.
 */

import type { ChatMessage, ChatResult, ModelLane } from '@/lib/llm/types';

export const DEEPSEEK_FLASH = 'deepseek-v4-flash';
export const DEEPSEEK_PRO = 'deepseek-v4-pro';
export const DEEPSEEK_BASE = 'https://api.deepseek.com';

export function hasDeepseekKey(): boolean {
  return Boolean(process.env.DEEPSEEK_API_KEY?.trim());
}

export function modelForLane(lane: ModelLane): typeof DEEPSEEK_FLASH | typeof DEEPSEEK_PRO {
  return lane === 'card' ? DEEPSEEK_FLASH : DEEPSEEK_PRO;
}

type CompletionJson = {
  choices?: Array<{
    message?: {
      content?: string | null;
      reasoning_content?: string | null;
    };
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
};

export async function deepseekChatRaw(opts: {
  lane: ModelLane;
  messages: ChatMessage[];
  thinking: boolean;
  effort?: 'low' | 'high' | 'max';
  timeoutMs: number;
  maxTokens: number;
  temperature?: number;
}): Promise<ChatResult> {
  const key = process.env.DEEPSEEK_API_KEY?.trim();
  if (!key) throw new Error('DEEPSEEK_API_KEY missing');

  const model = modelForLane(opts.lane);
  const base = (process.env.DEEPSEEK_BASE_URL?.trim() || DEEPSEEK_BASE).replace(/\/$/, '');
  const body: Record<string, unknown> = {
    model,
    messages: opts.messages,
    stream: false,
    max_tokens: opts.maxTokens,
    thinking: { type: opts.thinking ? 'enabled' : 'disabled' },
  };
  if (opts.thinking) {
    body.reasoning_effort = opts.effort ?? 'high';
  } else if (opts.temperature != null) {
    body.temperature = opts.temperature;
  }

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
      throw new Error(`DeepSeek HTTP ${res.status}${detail ? `: ${detail.slice(0, 240)}` : ''}`);
    }
    const json = (await res.json()) as CompletionJson;
    const message = json.choices?.[0]?.message;
    const content =
      message?.content?.trim() || message?.reasoning_content?.trim() || '';
    if (!content) throw new Error('Empty DeepSeek content');
    const promptTokens = json.usage?.prompt_tokens ?? 0;
    const completionTokens = json.usage?.completion_tokens ?? 0;
    return {
      content,
      model,
      provider: 'deepseek',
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
