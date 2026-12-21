import { hasLiveLlm, activeProvider } from '@/lib/llm/provider';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { waffoConfigured, waffoTestUnlock } from '@/lib/waffo';
import { waffoLedgerReady } from '@/lib/billing/waffo-ledger';
import { WAFFO_SKUS, waffoProductId, type WaffoInterval } from '@/lib/waffo';
import { adminConfigured } from './access';

export type AdminCheck = {
  key: string;
  label: string;
  status: 'ready' | 'warning' | 'blocked';
  detail: string;
};

async function countRows(table: string): Promise<number | null> {
  const db = supabaseAdmin();
  if (!db) return null;
  const result = await db.from(table).select('*', { count: 'exact', head: true });
  return result.error ? null : result.count ?? 0;
}

export async function getAdminSnapshot() {
  const db = supabaseAdmin();
  const skuCoverage = WAFFO_SKUS.map((sku) => ({
    sku,
    monthly: sku === 'founding' ? true : Boolean(waffoProductId(sku, 'monthly' as WaffoInterval)),
    yearly: Boolean(waffoProductId(sku, 'yearly' as WaffoInterval)),
  }));
  const missingProducts = skuCoverage.filter((item) => !item.yearly || (item.sku !== 'founding' && !item.monthly));
  const [billingEvents, creditRows, watchlistRows, vaultRows, productEvents] = await Promise.all([
    countRows('desk_billing_waffo'),
    countRows('desk_compute_ledger'),
    countRows('desk_watchlist_items'),
    countRows('desk_strategy_vault'),
    countRows('desk_product_events'),
  ]);

  const checks: AdminCheck[] = [
    {
      key: 'model',
      label: 'Production model',
      status: hasLiveLlm() ? 'ready' : 'blocked',
      detail: hasLiveLlm() ? `Live provider configured · ${activeProvider()}` : 'No active model key detected. Runs will use the local fallback.',
    },
    {
      key: 'supabase',
      label: 'Supabase server access',
      status: db ? 'ready' : 'blocked',
      detail: db ? 'Service role client available for server operations.' : 'Server client is unavailable. Persistence and billing ledger checks will fail.',
    },
    {
      key: 'waffo',
      label: 'Waffo production checkout',
      status: waffoConfigured() && !waffoTestUnlock() ? 'ready' : waffoConfigured() ? 'warning' : 'blocked',
      detail: !waffoConfigured()
        ? 'Merchant credentials or product IDs are incomplete.'
        : waffoTestUnlock()
          ? 'Configured, but test-mode unlock is enabled. Disable WAFFO_TEST_UNLOCK in production.'
          : 'Merchant credentials and at least one production product are configured.',
    },
    {
      key: 'products',
      label: 'Waffo SKU coverage',
      status: missingProducts.length === 0 ? 'ready' : 'warning',
      detail: missingProducts.length === 0
        ? `${skuCoverage.length} SKU groups have monthly/yearly mapping.`
        : `Missing product mapping for ${missingProducts.map((item) => item.sku).join(', ')}.`,
    },
    {
      key: 'webhook',
      label: 'Webhook ledger',
      status: waffoLedgerReady() ? 'ready' : 'warning',
      detail: waffoLedgerReady() ? 'Verified webhook events can be recorded with duplicate protection.' : 'Supabase is not available for webhook ledger writes.',
    },
    {
      key: 'admin',
      label: 'Admin access',
      status: adminConfigured() ? 'ready' : 'blocked',
      detail: adminConfigured() ? 'ADMIN_EMAIL or ADMIN_EMAILS is configured.' : 'Set ADMIN_EMAIL or ADMIN_EMAILS before using the admin console.',
    },
  ];

  return {
    generatedAt: new Date().toISOString(),
    checks,
    skuCoverage,
    counts: { billingEvents, creditRows, watchlistRows, vaultRows, productEvents },
  };
}
