/**
 * OpenRouter (OpenAI-compatible). Enable with LLM_PROVIDER=openrouter.
 * Card: OPENROUTER_MODEL_CARD (default deepseek/deepseek-v4.1-flash).
 * Verdict: OPENROUTER_MODEL_VERDICT (default minimax/minimax-m4).
 * OPENROUTER_MODEL forces every lane onto one model.
 */

import type { DeskModelTierId } from '@/lib/llm/model-tier';
import { deskModelTier } from '@/lib/llm/model-tier';
import type { ChatMessage, ChatResult, ModelLane } from '@/lib/llm/types';

const OPENROUTER_BASE = 'https://openrouter.ai/api/v1';

export function hasOpenrouterKey(): boolean {
  return Boolean(process.env.OPENROUTER_API_KEY?.trim());
}

/** User tier wins. Otherwise card = Flash, stronger lanes = MiniMax M4. */
export function openrouterModelForLane(lane: ModelLane, tier?: DeskModelTierId): string {
  const all = process.env.OPENROUTER_MODEL?.trim();
  if (all) return all;
  if (tier) return deskModelTier(tier).model;
  if (lane === 'card') {
    return process.env.OPENROUTER_MODEL_CARD?.trim() || 'deepseek/deepseek-v4.1-flash';
  }
  return process.env.OPENROUTER_MODEL_VERDICT?.trim() || 'minimax/minimax-m4';
}

type CompletionMessage = {
  content?: string | null | Array<{ text?: string; content?: string }>;
  reasoning?: string | null;
  reasoning_content?: string | null;
  reasoning_details?: Array<{ text?: string; summary?: string }>;
};

type CompletionJson = {
  model?: string;
  choices?: Array<{ finish_reason?: string | null; message?: CompletionMessage }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
};

/** M4 sometimes leaves the answer in the reasoning field and content empty. */
function messageText(message: CompletionMessage | undefined): string {
  const content = message?.content;
  const fromContent = Array.isArray(content)
    ? content.map((part) => part.text || part.content || '').join('\n')
    : typeof content === 'string'
      ? content
      : '';
  if (fromContent.trim()) return fromContent.trim();
  if (typeof message?.reasoning === 'string' && message.reasoning.trim()) return message.reasoning.trim();
  if (typeof message?.reasoning_content === 'string' && message.reasoning_content.trim()) {
    return message.reasoning_content.trim();
  }
  return (
    message?.reasoning_details
      ?.map((part) => part.text || part.summary || '')
      .join('\n')
      .trim() || ''
  );
}

export async function openrouterChatRaw(opts: {
  lane: ModelLane;
  messages: ChatMessage[];
  thinking: boolean;
  effort?: 'low' | 'high' | 'max';
  tier?: DeskModelTierId;
  timeoutMs: number;
  maxTokens: number;
  temperature?: number;
}): Promise<ChatResult> {
  const key = process.env.OPENROUTER_API_KEY?.trim();
  if (!key) throw new Error('OPENROUTER_API_KEY missing');

  const model = openrouterModelForLane(opts.lane, opts.tier);
  const body: Record<string, unknown> = {
    model,
    messages: opts.messages,
    stream: false,
    max_tokens: opts.maxTokens,
  };
  if (opts.temperature != null) body.temperature = opts.temperature;
  // M4 cannot turn reasoning off, and its default effort is max, which consumes the whole
  // completion budget and returns an empty answer. Other desk models accept effort "none".
  const minimax = model.includes('minimax');
  if (opts.thinking) {
    body.reasoning = { effort: opts.effort === 'max' ? 'high' : opts.effort || 'low' };
  } else if (minimax) {
    body.reasoning = { effort: 'low', exclude: true };
  } else {
    body.reasoning = { effort: 'none' };
  }

  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), opts.timeoutMs);
  try {
    const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://agents61.com',
        'X-Title': 'Agents61',
      },
      body: JSON.stringify(body),
      signal: ac.signal,
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`OpenRouter HTTP ${res.status}${detail ? `: ${detail.slice(0, 240)}` : ''}`);
    }
    const json = (await res.json()) as CompletionJson;
    const choice = json.choices?.[0];
    const content = messageText(choice?.message);
    if (!content) {
      const keys = choice?.message ? Object.keys(choice.message).join(',') : 'none';
      throw new Error(`Empty OpenRouter content finish=${choice?.finish_reason || '?'} keys=${keys}`);
    }
    const promptTokens = json.usage?.prompt_tokens ?? 0;
    const completionTokens = json.usage?.completion_tokens ?? 0;
    return {
      content,
      model: json.model?.trim() || model,
      provider: 'openrouter',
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
