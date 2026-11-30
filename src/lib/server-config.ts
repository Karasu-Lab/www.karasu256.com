import "server-only";

import { z } from "zod";

const serverConfigSchema = z.object({
  authUrl: z.url(),
  authApiUrl: z.url(),
  accountsUrl: z.url(),
  cdnUrl: z.url(),
  apiUrl: z.url(),
  oauthIssuerUrl: z.url(),
  internalApiSecret: z.string().min(1).optional(),
  vercelProtectionBypassSecret: z.string().min(1).optional(),
});

export type ServerConfig = z.infer<typeof serverConfigSchema>;

/**
 * The single place that reads the server-side connection settings from the environment.
 * Server-only: importing it from a Client Component fails the build, and it is not a
 * Server Action, so its values cannot be requested from the browser.
 */
export function getServerConfig(): ServerConfig {
  return serverConfigSchema.parse({
    authUrl: process.env.AUTH_URL,
    authApiUrl: process.env.AUTH_API_URL,
    accountsUrl: process.env.ACCOUNTS_URL,
    cdnUrl: process.env.CDN_URL,
    apiUrl: process.env.API_URL,
    oauthIssuerUrl: process.env.OAUTH_ISSUER_URL,
    internalApiSecret: process.env.INTERNAL_API_SECRET || undefined,
    vercelProtectionBypassSecret:
      process.env.VERCEL_PROTECTION_BYPASS_SECRET || undefined,
  });
}
