"use client";

import { useRouter } from "next/navigation";
import { Header as UiHeader } from "@karasu-lab/ui";

type UiHeaderProps = React.ComponentProps<typeof UiHeader>;

/**
 * `Header` that re-renders the server components after the locale changes, so the
 * new UI language shows immediately without a full page reload.
 */
export function RefreshingHeader({ onLocaleChange, ...props }: UiHeaderProps) {
  const router = useRouter();

  async function handleLocaleChange(
    ...args: Parameters<NonNullable<UiHeaderProps["onLocaleChange"]>>
  ) {
    await onLocaleChange?.(...args);
    router.refresh();
  }

  return <UiHeader {...props} onLocaleChange={handleLocaleChange} />;
}
