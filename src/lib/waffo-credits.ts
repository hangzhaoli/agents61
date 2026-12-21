/**
 * One-time Waffo SKUs for desk compute credit packs.
 * Seat subscriptions stay on WaffoSku. These packs never unlock seats.
 */

import {
  CREDIT_PACKS,
  creditPackById,
  parseCreditPack,
  type CreditPackId,
} from '@/lib/billing/credit-pricing';
import { grantCreditPack } from '@/lib/billing/desk-credits';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { waffoClient } from '@/lib/waffo';

export type WaffoCreditSku = CreditPackId;

const PRODUCT_ENV: Record<WaffoCreditSku, string> = {
  'credits-500': 'WAFFO_PRODUCT_CREDITS_500',
  'credits-2000': 'WAFFO_PRODUCT_CREDITS_2000',
  'credits-5000': 'WAFFO_PRODUCT_CREDITS_5000',
};

export { parseCreditPack };

export function parseWaffoCreditSku(raw: string | null | undefined): WaffoCreditSku | null {
  return parseCreditPack(raw);
}

export function creditPackBySku(sku: WaffoCreditSku) {
  return creditPackById(sku);
}

export function waffoCreditProductId(sku: WaffoCreditSku): string | null {
  return process.env[PRODUCT_ENV[sku]]?.trim() || null;
}

export function waffoCreditsConfigured(): boolean {
  return Boolean(
    waffoClient() &&
      waffoCreditProductId('credits-500') &&
      waffoCreditProductId('credits-2000') &&
      waffoCreditProductId('credits-5000')
  );
}

export function waffoCreditExternalRef(email: string, sku: WaffoCreditSku): string {
  return `a61:${sku}:once:${email.trim().toLowerCase()}`.slice(0, 128);
}

export function parseWaffoCreditRef(
  ref: string | null | undefined
): { sku: WaffoCreditSku; email: string } | null {
  if (!ref || !ref.startsWith('a61:')) return null;
  const parts = ref.split(':');
  if (parts.length < 4) return null;
  const sku = parseWaffoCreditSku(parts[1]);
  if (!sku || parts[2] !== 'once') return null;
  const email = parts.slice(3).join(':').trim().toLowerCase();
  if (!email.includes('@')) return null;
  return { sku, email };
}

export function waffoCreditSuccessUrl(sku: WaffoCreditSku): string {
  const base = process.env.WAFFO_SUCCESS_URL?.trim() || 'https://agents61.com/checkout/waffo';
  return `${base}?paid=1&sku=${sku}`;
}

export async function createWaffoCreditCheckout(opts: {
  sku: WaffoCreditSku;
  email?: string;
}): Promise<string> {
  const waffo = waffoClient();
  const productId = waffoCreditProductId(opts.sku);
  if (!waffo || !productId) {
    throw new Error('This credit pack is not mapped to a Waffo product yet.');
  }
  const pack = creditPackBySku(opts.sku);
  const email = opts.email?.trim().toLowerCase();
  const session = await waffo.checkout.createSession({
    productId,
    currency: 'USD',
    ...(email ? { buyerEmail: email } : {}),
    orderMerchantExternalId: waffoCreditExternalRef(email || 'guest', opts.sku),
    metadata: {
      a61_sku: opts.sku,
      a61_interval: 'once',
      a61_credits: String(pack.credits),
    },
    successUrl: waffoCreditSuccessUrl(opts.sku),
  });
  if (!session.checkoutUrl) throw new Error('Waffo did not return a checkout URL.');
  return session.checkoutUrl;
}

const GRANT_EVENTS = new Set(['order.completed']);

/** Latest paid credit-pack row from the Waffo webhook ledger. */
export async function findPaidWaffoCreditLedger(opts: {
  email: string;
  sku?: WaffoCreditSku | null;
  allowTest: boolean;
}): Promise<{ sku: WaffoCreditSku; email: string; orderId: string | null } | null> {
  const db = supabaseAdmin();
  const email = opts.email.trim().toLowerCase();
  if (!db || !email.includes('@')) return null;

  const { data, error } = await db
    .from('desk_billing_waffo')
    .select('event_type, sku, mode, order_id, created_at')
    .eq('buyer_email', email)
    .order('created_at', { ascending: false })
    .limit(100);
  if (error || !data) return null;

  for (const row of data as Array<{
    event_type: string;
    sku: string | null;
    mode: string;
    order_id: string | null;
  }>) {
    const sku = parseWaffoCreditSku(row.sku);
    if (!sku) continue;
    if (opts.sku && sku !== opts.sku) continue;
    if (row.mode === 'test' && !opts.allowTest) continue;
    if (!GRANT_EVENTS.has(row.event_type)) continue;
    return { sku, email, orderId: row.order_id };
  }
  return null;
}

/** Grant ledger credits after a paid pack (idempotent on orderId when provided). */
export async function fulfillCreditPackPurchase(opts: {
  email: string;
  sku: WaffoCreditSku;
  orderId?: string | null;
}): Promise<{ credits: number; balance: number } | null> {
  const pack = creditPackBySku(opts.sku);
  const granted = await grantCreditPack(opts.email, pack.credits, {
    sku: opts.sku,
    orderId: opts.orderId ?? null,
    source: 'waffo',
  });
  if (!granted) return null;
  return { credits: pack.credits, balance: granted.balance };
}

export { CREDIT_PACKS };
