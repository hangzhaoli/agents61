'use client';

export function trackProductEvent(name: string, properties: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const cleanName = name.trim().slice(0, 64);
  if (!cleanName) return;
  const safeProperties = Object.fromEntries(
    Object.entries(properties)
      .filter(([, value]) => ['string', 'number', 'boolean'].includes(typeof value))
      .slice(0, 20),
  );
  void fetch('/api/analytics/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    body: JSON.stringify({ name: cleanName, properties: safeProperties }),
  }).catch(() => {
    // Product analytics must never interrupt the research workflow.
  });
}
