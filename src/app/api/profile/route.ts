import { NextResponse } from 'next/server';
import { z } from 'zod';
import { APIKeyRoute, OauthAppRoute, RequirePermission } from '@/lib/api/route-auth';
import { fetchUserProfile, updateUserProfile } from '@/lib/api/user-profile';
import { getServerConfig } from '@/lib/server-config';

const patchBodySchema = z.object({ name: z.string().nullable() });

/** The OAuth client test in accounts' developer settings calls `/api/profile` cross-origin with a Bearer token. */
function corsHeaders(): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': getServerConfig().accountsUrl,
    'Access-Control-Allow-Methods': 'GET, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    Vary: 'Origin',
  };
}

function withCors<Args extends unknown[]>(handler: (...args: Args) => Response | Promise<Response>): (...args: Args) => Promise<Response> {
  return async (...args) => {
    const response = await handler(...args);
    for (const [name, value] of Object.entries(corsHeaders())) response.headers.set(name, value);
    return response;
  };
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export const GET = withCors(
  APIKeyRoute()(
    OauthAppRoute()(
      RequirePermission('users:profile.read')(async (_request, _ctx, auth) => {
        const profile = await fetchUserProfile(auth.userId);
        if (!profile) return NextResponse.json({ error: 'not_found' }, { status: 404 });

        return NextResponse.json(profile);
      })
    )
  )
);

export const PATCH = withCors(
  APIKeyRoute()(
    OauthAppRoute()(
      RequirePermission('users:profile.write')(async (request, _ctx, auth) => {
        const parsed = patchBodySchema.safeParse(await request.json());
        if (!parsed.success) {
          return NextResponse.json({ error: 'invalid_request' }, { status: 400 });
        }

        const updated = await updateUserProfile(auth.userId, parsed.data.name);
        if (!updated) return NextResponse.json({ error: 'not_found' }, { status: 404 });
        return NextResponse.json(updated);
      })
    )
  )
);
