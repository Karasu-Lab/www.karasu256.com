import { NextResponse } from 'next/server';
import { getServerConfig } from '@/lib/server-config';

/** Settings live in accounts.karasu256.com, so every settings URL moves there. */
export function GET(): NextResponse {
  return NextResponse.redirect(new URL('/settings', getServerConfig().accountsUrl));
}
