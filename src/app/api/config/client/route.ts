import { NextResponse } from 'next/server';
import { clientConfigSchema } from '@/lib/client-config';
import { getServerConfig } from '@/lib/server-config';

/** The connection hosts the browser needs, gathered in one response. */
export function GET(): NextResponse {
  const { authUrl, authApiUrl, accountsUrl, cdnUrl } = getServerConfig();
  const config = clientConfigSchema.parse({ authUrl, authApiUrl, accountsUrl, cdnUrl });
  return NextResponse.json(config, { headers: { 'Cache-Control': 'no-store' } });
}
