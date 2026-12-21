/**
 * Multi-provider chat surface for desk seats.
 * DeepSeek is live; OpenRouter + MiniMax flip via LLM_PROVIDER.
 */

import type { DeskModelTierId } from '@/lib/llm/model-tier';
import type { ChatMessage, ChatResult, ModelLane, ProviderId } from '@/lib/llm/types';
import { deepseekChatRaw, hasDeepseekKey } from '@/lib/llm/providers/deepseek';
import { openrouterChatRaw, hasOpenrouterKey } from '@/lib/llm/providers/openrouter';
import { minimaxChatRaw, hasMinimaxKey } from '@/lib/llm/providers/minimax';

export type { ChatMessage, ChatResult, ModelLane, ProviderId };

export function activeProvider(): ProviderId {
  const raw = (process.env.LLM_PROVIDER || 'deepseek').trim().toLowerCase();
  if (raw === 'openrouter') return 'openrouter';
  if (raw === 'minimax') return 'minimax';
  return 'deepseek';
}

export function hasLiveLlm(): boolean {
  const p = activeProvider();
  if (p === 'openrouter') return hasOpenrouterKey();
  if (p === 'minimax') return hasMinimaxKey();
  return hasDeepseekKey();
}

export function deskModelBanner(): { live: boolean; modelNote: string } {
  if (hasLiveLlm()) {
    const p = activeProvider();
    return {
      live: true,
      modelNote:
        p === 'deepseek'
          ? 'A top bench is researching and working this for you. A seat that times out falls back to its own method.'
          : `Live desk via ${p}. A seat that times out falls back to its own method.`,
    };
  }
  return {
    live: false,
    modelNote: 'Methodology cards only — live Agents61 AI is not configured on this desk.',
  };
}

export async function providerChat(opts: {
  lane: ModelLane;
  messages: ChatMessage[];
  thinking: boolean;
  effort?: 'low' | 'high' | 'max';
  tier?: DeskModelTierId;
  timeoutMs: number;
  maxTokens: number;
  temperature?: number;
}): Promise<ChatResult> {
  const provider = activeProvider();
  if (provider === 'openrouter') {
    if (!hasOpenrouterKey()) throw new Error('OPENROUTER_API_KEY missing');
    return openrouterChatRaw(opts);
  }
  if (provider === 'minimax') {
    if (!hasMinimaxKey()) throw new Error('MINIMAX_API_KEY missing');
    return minimaxChatRaw(opts);
  }
  if (!hasDeepseekKey()) throw new Error('DEEPSEEK_API_KEY missing');
  return deepseekChatRaw(opts);
}

/** Seat writers call this — routes through the active provider. */
export async function deepseekChat(opts: {
  lane: ModelLane;
  messages: ChatMessage[];
  thinking: boolean;
  effort?: 'low' | 'high' | 'max';
  tier?: DeskModelTierId;
  timeoutMs: number;
  maxTokens: number;
  temperature?: number;
}): Promise<{ content: string; model: string; usage: import('@/lib/billing/credit-pricing').TokenUsage }> {
  const r = await providerChat(opts);
  return { content: r.content, model: r.model, usage: r.usage };
}

export { hasDeepseekKey };
