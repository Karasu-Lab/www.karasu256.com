import { NextResponse } from 'next/server';

import { getSessionUser, type SessionUser } from '@karasu-lab/utils/server';
import { getServerConfig } from '@/lib/server-config';

type SessionResult = { user: SessionUser; error: null } | { user: null; error: NextResponse };

/**
 * Reads and verifies the session (checked remotely against
 * api-auth.karasu256.com's better-auth instance).
 * Returns the session user on success, or a 401 NextResponse on failure.
 * All Route Handlers that require authentication must call this first.
 */
export async function requireSession(): Promise<SessionResult> {
  const user = await getSessionUser(getServerConfig().authApiUrl);
  if (!user) {
    return {
      user: null,
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }
  return { user, error: null };
}
