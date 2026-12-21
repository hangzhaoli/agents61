/**
 * Desk-facing model menu. Vendor ids stay on the server.
 * Multipliers are output list price vs advanced (MiniMax M4, $3.10 / 1M),
 * rounded like a usage meter: fast 0.15x, auto 0.50x, advanced 1.00x.
 */

export const DESK_MODEL_TIERS = [
  {
    id: 'auto',
    label: 'auto',
    multiplier: 0.5,
    model: 'deepseek/deepseek-v4-pro',
  },
  {
    id: 'fast',
    label: 'fast',
    multiplier: 0.15,
    model: 'deepseek/deepseek-v4.1-flash',
  },
  {
    id: 'advanced',
    label: 'advanced',
    multiplier: 1,
    model: 'minimax/minimax-m4',
  },
] as const;

export type DeskModelTierId = (typeof DESK_MODEL_TIERS)[number]['id'];

export const DESK_MODEL_TIER_KEY = 'agents61_model_tier';

export function parseDeskModelTier(raw: string | null | undefined): DeskModelTierId {
  if (raw === 'fast' || raw === 'auto' || raw === 'advanced') return raw;
  return 'auto';
}

export function deskModelTier(id: DeskModelTierId) {
  return DESK_MODEL_TIERS.find((tier) => tier.id === id) ?? DESK_MODEL_TIERS[0];
}

export function tierLabelForModel(modelId: string): 'fast' | 'auto' | 'advanced' {
  const id = modelId.toLowerCase();
  if (id.includes('flash')) return 'fast';
  if (id.includes('minimax') || id.includes('m4')) return 'advanced';
  return 'auto';
}

export function formatTierMultiplier(multiplier: number): string {
  return `${multiplier.toFixed(2)}x`;
}

export function readDeskModelTier(): DeskModelTierId {
  if (typeof window === 'undefined') return 'auto';
  try {
    return parseDeskModelTier(localStorage.getItem(DESK_MODEL_TIER_KEY));
  } catch {
    return 'auto';
  }
}

export function writeDeskModelTier(id: DeskModelTierId): void {
  try {
    localStorage.setItem(DESK_MODEL_TIER_KEY, id);
  } catch {
    /* private mode */
  }
}
