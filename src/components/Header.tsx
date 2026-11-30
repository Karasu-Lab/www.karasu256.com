import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { AccountMenu, type CountryCode } from "@karasu-lab/ui";
import {
  getSignInUrl,
  signOutAction,
  setLocaleAction,
} from "@karasu-lab/utils/server";
import { RefreshingHeader } from "@/components/refreshing-header";
import { locales } from "@/i18n/locales";
import { getServerConfig } from "@/lib/server-config";

const localeLabels: Record<
  (typeof locales)[number],
  { label: string; countryCode: CountryCode }
> = {
  ja: { label: "日本語", countryCode: "JP" },
  en: { label: "English", countryCode: "US" },
  cn: { label: "中文", countryCode: "CN" },
};

/**
 * Site-wide header. Shows an account menu (driven by the nearest
 * `SessionProvider`, see the root layout) when authenticated, or a sign-in
 * button when not, plus a language switcher.
 */
const Header = async () => {
  const signInUrl = await getSignInUrl(getServerConfig().authUrl);
  const t = await getTranslations("header");
  const currentLocale = await getLocale();

  return (
    <RefreshingHeader
      logo={
        <Link href="/" className="hover:text-gray-600 transition-colors">
          Karasu Lab
        </Link>
      }
      locales={localeLabels}
      currentLocale={currentLocale}
      onLocaleChange={setLocaleAction}
    >
      <AccountMenu
        signInHref={signInUrl}
        settingsHref="/settings"
        onSignOut={signOutAction}
        labels={{
          signIn: t("signIn"),
          settings: t("settings"),
          signOut: t("signOut"),
        }}
        triggerAriaLabel={t("accountMenuLabel")}
      />
    </RefreshingHeader>
  );
};

export default Header;
