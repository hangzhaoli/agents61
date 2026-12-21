import type { NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/update-session';

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    // Let the CDN serve public brand pages directly when there is no session to refresh.
    { source: '/', has: [{ type: 'header', key: 'cookie' }] },
    { source: '/:page(privacy|terms)', has: [{ type: 'header', key: 'cookie' }] },
    '/((?!$|privacy/?$|terms/?$|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|txt)$).*)',
  ],
};
