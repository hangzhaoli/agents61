# Agents61 admin console

The read-only production console lives at `/admin`.

Set one of these Vercel environment variables for the owner account before opening it:

```text
ADMIN_EMAIL=your-google-login@example.com
```

For more than one operator, use a comma-separated list instead:

```text
ADMIN_EMAILS=owner@example.com,ops@example.com
```

The console uses the existing Supabase Auth session. It does not expose service-role keys in the browser. It reports model-provider configuration, Supabase access, Waffo production/test state, SKU mapping, webhook ledger readiness, and row counts for billing, credits, watchlists, and strategies.

Run `supabase/migrations/20261221_product_events.sql` once in the Supabase SQL editor to enable the product-event counter. The rest of the console still works if that table is not created yet.
