import { z } from 'zod';

export const clientConfigSchema = z.object({
  authUrl: z.url(),
  authApiUrl: z.url(),
  accountsUrl: z.url(),
  cdnUrl: z.url(),
});

export type ClientConfig = z.infer<typeof clientConfigSchema>;
