/**
 * Desk compute credits — user-facing meter with all-in margin.
 *
 * 1 credit = $0.01 of list price charged to the user.
 * Cost tables use peak / cache-miss DeepSeek rates (conservative).
 *
 * CREDIT_MARKUP = 8 is NOT “API margin only”. It is an all-in cover:
 *   ~1.0×  model / API COGS (DeepSeek peak · OpenRouter/MiniMax headroom)
 *   ~3.0×  ads / CAC buffer (paid acquisition)
 *   ~0.6×  Vercel + Tavily + misc infra
 *   ~0.4×  payment rails + refunds cushion
 *   ~3.0×  contribution (product / ops / profit)
 * → model is ~12.5% of list; ~87.5% left after API for ads + server + profit.
 *
 * Research simulation only — never a brokerage fee.
 */

export const CREDIT_USD = 0.01;

/**
 * All-in multiplier on provider COGS before converting to credits.
 * Was 4 (API-only). Raised so ad spend + infra still clear contribution.
 */
export const CREDIT_MARKUP = 8;

/** Human-readable stack (sums to CREDIT_MARKUP). */
export const CREDIT_MARKUP_STACK = {
  modelApi: 1,
  adsCac: 3,
  infra: 0.6,
  payments: 0.4,
  contribution: 3,
} as const;

/** New email gets this once (≈1.5–2 full Observer research runs at current estimate). */
export const STARTER_CREDITS = 250;

export type ModelRateCard = {
  id: string;
  provider: 'deepseek' | 'openrouter' | 'minimax';
  /** USD per 1M input tokens (cache miss / list). */
  inputPerM: number;
  /** USD per 1M output tokens (list). */
  outputPerM: number;
};

/** Conservative peak / miss rates — leave headroom for provider swaps. */
export const MODEL_RATES: Record<string, ModelRateCard> = {
  'deepseek-v4-flash': {
    id: 'deepseek-v4-flash',
    provider: 'deepseek',
    inputPerM: 0.3,
    outputPerM: 1.2,
  },
  'deepseek-flash': {
    id: 'deepseek-flash',
    provider: 'deepseek',
    inputPerM: 0.3,
    outputPerM: 1.2,
  },
  'deepseek-v4-pro': {
    id: 'deepseek-v4-pro',
    provider: 'deepseek',
    inputPerM: 1.32,
    outputPerM: 3.96,
  },
  // OpenRouter — conservative blends. Unknown OpenRouter ids fall back here, NOT to Flash.
  'openrouter/auto': {
    id: 'openrouter/auto',
    provider: 'openrouter',
    inputPerM: 1.5,
    outputPerM: 6,
  },
  'deepseek/deepseek-chat': {
    id: 'deepseek/deepseek-chat',
    provider: 'openrouter',
    inputPerM: 0.3,
    outputPerM: 1.2,
  },
  // OpenRouter list, Dec 2026: deepseek/deepseek-v4.1-flash
  'deepseek/deepseek-v4.1-flash': {
    id: 'deepseek/deepseek-v4.1-flash',
    provider: 'openrouter',
    inputPerM: 0.05,
    outputPerM: 0.48,
  },
  // OpenRouter list: deepseek/deepseek-v4-pro is below direct peak.
  'deepseek/deepseek-v4-pro': {
    id: 'deepseek/deepseek-v4-pro',
    provider: 'openrouter',
    inputPerM: 0.8,
    outputPerM: 1.57,
  },
  'minimax/minimax-m4': {
    id: 'minimax/minimax-m4',
    provider: 'openrouter',
    inputPerM: 0.8,
    outputPerM: 3.1,
  },
  'anthropic/claude-sonnet-4': {
    id: 'anthropic/claude-sonnet-4',
    provider: 'openrouter',
    // Ballpark list; refresh when you lock the production route.
    inputPerM: 3,
    outputPerM: 15,
  },
  // Official MiniMax API (international): $0.80 in / $3.10 out / $0.05 cache read per 1M.
  // Domestic CNY list is about ¥5 / ¥20 / ¥0.3. Highspeed tier is 2×.
  'minimax-m4': {
    id: 'minimax-m4',
    provider: 'minimax',
    inputPerM: 0.8,
    outputPerM: 3.1,
  },
  'MiniMax-M4': {
    id: 'MiniMax-M4',
    provider: 'minimax',
    inputPerM: 0.8,
    outputPerM: 3.1,
  },
};

/** Resolve a provider model id to a rate card without under-billing expensive routes. */
export function rateCardForModel(modelId: string): ModelRateCard {
  const direct = MODEL_RATES[modelId];
  if (direct) return direct;
  const id = modelId.toLowerCase();
  if (id.includes('minimax')) return MODEL_RATES['minimax/minimax-m4'];
  if (id.includes('v4.1-flash') || id.includes('v4-flash')) {
    return MODEL_RATES['deepseek/deepseek-v4.1-flash'];
  }
  if (id.includes('claude') || id.includes('gpt') || id.includes('gemini')) {
    return MODEL_RATES['anthropic/claude-sonnet-4'];
  }
  if (id.includes('deepseek') && id.includes('pro')) {
    return MODEL_RATES['deepseek-v4-pro'];
  }
  if (id.includes('deepseek') && id.includes('/')) {
    return MODEL_RATES['deepseek/deepseek-v4.1-flash'];
  }
  if (id.includes('openrouter') || id.includes('/')) {
    return MODEL_RATES['openrouter/auto'];
  }
  // Native DeepSeek ids we do not recognize — still bill at Pro peak, not Flash.
  return MODEL_RATES['deepseek-v4-pro'];
}

export type TokenUsage = {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
};

export function costUsdForUsage(modelId: string, usage: TokenUsage): number {
  const rate = rateCardForModel(modelId);
  const inCost = (usage.promptTokens / 1_000_000) * rate.inputPerM;
  const outCost = (usage.completionTokens / 1_000_000) * rate.outputPerM;
  return inCost + outCost;
}

/** COGS → billed credits (ceil), never below 1 when any tokens moved. */
export function creditsForUsage(modelId: string, usage: TokenUsage): number {
  const cost = costUsdForUsage(modelId, usage);
  if (cost <= 0 && usage.totalTokens <= 0) return 0;
  const billed = cost * CREDIT_MARKUP;
  return Math.max(1, Math.ceil(billed / CREDIT_USD));
}

export type RunCreditEstimate = {
  seats: number;
  credits: number;
  /** Rough USD the user pays at list. */
  listUsd: number;
  /** Rough provider COGS before markup. */
  costUsd: number;
};

/**
 * Pre-flight estimate before convene (aligned with CREDIT_MARKUP = 8).
 * Flash seats ~20 credits; Pro ~45; clerk assembly ~40.
 */
export function estimateConveneCredits(opts: {
  seatCount: number;
  newsChat?: boolean;
  forcePro?: boolean;
}): RunCreditEstimate {
  const seats = Math.max(1, opts.seatCount);
  if (opts.newsChat) {
    const credits = Math.max(24, seats * 12);
    return {
      seats,
      credits,
      listUsd: credits * CREDIT_USD,
      costUsd: (credits * CREDIT_USD) / CREDIT_MARKUP,
    };
  }
  const perSeat = opts.forcePro ? 45 : 20;
  const clerk = 40;
  const credits = seats * perSeat + clerk;
  return {
    seats,
    credits,
    listUsd: credits * CREDIT_USD,
    costUsd: (credits * CREDIT_USD) / CREDIT_MARKUP,
  };
}

/**
 * Recharge packs — priced near credit face value; margin lives in burn (MARKUP),
 * not in packing a discount. Slight volume discount only on larger packs.
 */
export const CREDIT_PACKS = [
  {
    id: 'credits-500',
    name: '500 credits',
    credits: 500,
    priceUsd: 5.99,
    blurb: '~3–4 research runs · covers ads + API + infra in the burn rate',
  },
  {
    id: 'credits-2000',
    name: '2,000 credits',
    credits: 2000,
    priceUsd: 21.99,
    blurb: '~12–15 research runs · better unit price',
  },
  {
    id: 'credits-5000',
    name: '5,000 credits',
    credits: 5000,
    priceUsd: 49.99,
    blurb: 'Heavy desk · lowest credit price',
  },
] as const;

export type CreditPackId = (typeof CREDIT_PACKS)[number]['id'];

export function parseCreditPack(raw: string | null | undefined): CreditPackId | null {
  if (raw === 'credits-500' || raw === 'credits-2000' || raw === 'credits-5000') return raw;
  return null;
}

export function creditPackById(id: CreditPackId) {
  return CREDIT_PACKS.find((p) => p.id === id) ?? CREDIT_PACKS[0];
}

/** Monthly included credits for paid desks (seat unlock still on the plan). */
export function monthlyIncludedCredits(plan: string): number {
  if (plan === 'partners') return 12_000;
  if (plan === 'committee') return 5_000;
  if (plan === 'principal') return 3_500;
  if (plan === 'associate') return 2_500;
  if (plan === 'analyst') return 1_600;
  return 0;
}

export const CREDITS_FORBIDDEN = {
  error: 'Not enough compute credits. Top up to keep the masters writing.',
  code: 'credits_exhausted' as const,
};
