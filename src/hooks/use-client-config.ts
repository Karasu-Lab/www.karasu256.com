'use client';

import { useEffect, useState } from 'react';
import { clientConfigSchema, type ClientConfig } from '@/lib/client-config';

let pending: Promise<ClientConfig> | null = null;

function loadClientConfig(): Promise<ClientConfig> {
  pending ??= fetch('/api/config/client', { cache: 'no-store' })
    .then(async (response) => {
      if (!response.ok) throw new Error(`/api/config/client responded ${response.status}`);
      return clientConfigSchema.parse(await response.json());
    })
    .catch((caught: unknown) => {
      pending = null;
      throw caught;
    });
  return pending;
}

export interface ClientConfigState {
  config: ClientConfig | null;
  error: Error | null;
}

/** Reads every connection host from `/api/config/client` once and shares the result across the page. */
export function useClientConfig(): ClientConfigState {
  const [state, setState] = useState<ClientConfigState>({ config: null, error: null });

  useEffect(() => {
    let active = true;
    loadClientConfig().then(
      (config) => active && setState({ config, error: null }),
      (caught: unknown) => active && setState({ config: null, error: caught instanceof Error ? caught : new Error(String(caught)) })
    );
    return () => {
      active = false;
    };
  }, []);

  return state;
}
