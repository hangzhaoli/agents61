/**
 * Server-signed desk entitlement. PLAN_COOKIE alone is display-only / forgeable;
 * generation APIs must verify this token (or demo / unpaid trial).
 */

import { createHmac, timingSafeEqual } from 'crypto';
import type { PaidPlanId } from '@/lib/tiers';
import { isPaidPlan } from '@/lib/tiers';

export const ENTITLEMENT_COOKIE = 'agents61_ent';

export type EntitlementPayload = {
  v: 1;
  plan: PaidPlanId;
  email: string;
  /** Unix seconds */
  exp: number;
  /** UTC calendar month YYYY-MM for report quota */
  ym: string;
  /** Reports consumed in ym */
  used: number;
};

function entitlementSecret(): string | null {
  const s =
    process.env.DESK_ENTITLEMENT_SECRET?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.USDT_SIGNING_SECRET?.trim() ||
    '';
  return s.length >= 16 ? s : null;
}

export function entitlementSigningReady(): boolean {
  return Boolean(entitlementSecret());
}

export function utcYearMonth(d = new Date()): string {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

function b64url(buf: Buffer | string): string {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf, 'utf8');
  return b.toString('base64url');
}

function signRaw(payloadB64: string): string {
  const secret = entitlementSecret();
  if (!secret) throw new Error('DESK_ENTITLEMENT_SECRET missing');
  return createHmac('sha256', secret).update(payloadB64).digest('base64url');
}

export function mintEntitlementToken(
  input: Omit<EntitlementPayload, 'v'> & { v?: 1 }
): string | null {
  if (!entitlementSigningReady()) return null;
  if (!isPaidPlan(input.plan)) return null;
  const email = input.email.trim().toLowerCase();
  if (!email.includes('@')) return null;
  const payload: EntitlementPayload = {
    v: 1,
    plan: input.plan,
    email,
    exp: input.exp,
    ym: input.ym,
    used: Math.max(0, Math.floor(input.used)),
  };
  const payloadB64 = b64url(JSON.stringify(payload));
  return `${payloadB64}.${signRaw(payloadB64)}`;
}

export function verifyEntitlementToken(raw: string | undefined | null): EntitlementPayload | null {
  if (!raw || !entitlementSigningReady()) return null;
  const parts = raw.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  let expected: string;
  try {
    expected = signRaw(payloadB64);
  } catch {
    return null;
  }
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  } catch {
    return null;
  }
  try {
    const json = Buffer.from(payloadB64, 'base64url').toString('utf8');
    const parsed = JSON.parse(json) as Partial<EntitlementPayload>;
    if (parsed.v !== 1 || !isPaidPlan(parsed.plan) || typeof parsed.email !== 'string') return null;
    if (typeof parsed.exp !== 'number' || parsed.exp * 1000 < Date.now()) return null;
    const ym = typeof parsed.ym === 'string' && /^\d{4}-\d{2}$/.test(parsed.ym) ? parsed.ym : utcYearMonth();
    const used = typeof parsed.used === 'number' && parsed.used >= 0 ? Math.floor(parsed.used) : 0;
    return {
      v: 1,
      plan: parsed.plan,
      email: parsed.email.trim().toLowerCase(),
      exp: parsed.exp,
      ym,
      used,
    };
  } catch {
    return null;
  }
}
