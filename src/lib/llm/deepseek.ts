/**
 * Back-compat surface for desk seats.
 * Live calls go through provider.ts (DeepSeek / OpenRouter / MiniMax).
 */

export {
  DEEPSEEK_FLASH,
  DEEPSEEK_PRO,
  DEEPSEEK_BASE,
  hasDeepseekKey,
  modelForLane,
} from '@/lib/llm/providers/deepseek';

export { deepseekChat, deskModelBanner, hasLiveLlm, activeProvider } from '@/lib/llm/provider';

export type { ModelLane as DeepseekLane } from '@/lib/llm/types';
export type BriefEngine = 'deepseek-v4-flash' | 'deepseek-v4-pro' | 'template' | string;
