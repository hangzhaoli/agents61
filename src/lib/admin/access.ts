import { syncUserEmail } from '@/lib/sync/session';

function configuredAdminEmails(): Set<string> {
  const raw = [process.env.ADMIN_EMAILS, process.env.ADMIN_EMAIL].filter(Boolean).join(',');
  return new Set(
    raw
      .split(',')
      .map((email) => email.trim().toLowerCase())
      .filter((email) => email.includes('@')),
  );
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return configuredAdminEmails().has(email.trim().toLowerCase());
}

export function adminConfigured(): boolean {
  return configuredAdminEmails().size > 0;
}

export async function getAdminIdentity(): Promise<{ email: string | null; allowed: boolean }> {
  const email = await syncUserEmail();
  return { email, allowed: isAdminEmail(email) };
}
