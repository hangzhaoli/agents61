import type { Persona } from '@/lib/personas/types';
import type { TokenUsage } from '@/lib/billing/credit-pricing';

export type ModelLane = Persona['modelLane'];
export type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };
export type ProviderId = 'deepseek' | 'openrouter' | 'minimax';

export type ChatResult = {
  content: string;
  model: string;
  provider: ProviderId;
  usage: TokenUsage;
};
