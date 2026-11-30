"use client";

import { AccountMenu } from "@karasu-lab/ui";
import { useClientConfig } from "@/hooks/use-client-config";

type AccountMenuProps = React.ComponentProps<typeof AccountMenu>;

/** Account menu whose sign-out goes to accounts.karasu256.com's sign-out page, resolved from the client config. */
export function HeaderAccountMenu(props: Omit<AccountMenuProps, "onSignOut">) {
  const { config } = useClientConfig();

  function handleSignOut() {
    if (!config) return;
    window.location.assign(new URL("/sign-out", config.accountsUrl).toString());
  }

  return <AccountMenu {...props} onSignOut={handleSignOut} />;
}
