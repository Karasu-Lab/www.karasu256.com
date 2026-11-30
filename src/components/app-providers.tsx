'use client';

import React from 'react';
import { PopUpMenuProvider, R2StorageProvider, SessionProvider } from '@karasu-lab/ui';
import { useClientConfig } from '@/hooks/use-client-config';

type InitialUser = { uid: string; iconUrl: string | null; displayName: string | null; email: string | null } | null;

/** Mounts the providers that need connection hosts once `useClientConfig` has loaded them. */
export function AppProviders({ initialUser, children }: { initialUser: InitialUser; children: React.ReactNode }) {
  const { config, error } = useClientConfig();
  if (error) throw error;
  if (!config) return null;

  return (
    <SessionProvider baseURL={config.authApiUrl} initialUser={initialUser}>
      <R2StorageProvider imageApiUrl={config.cdnUrl}>
        <PopUpMenuProvider>{children}</PopUpMenuProvider>
      </R2StorageProvider>
    </SessionProvider>
  );
}
