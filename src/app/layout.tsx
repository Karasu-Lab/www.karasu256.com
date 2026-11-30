import React from 'react';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { geistSans, geistMono, notoSansJP } from '@karasu-lab/ui/fonts';
import { getSessionUser } from '@karasu-lab/utils/server';
import { FeatureFlagsProvider } from '@karasu-lab/flags/server';
import './globals.css';
import { AppProviders } from '@/components/app-providers';
import Header from '@/components/Header';
import { appFlags, appFlagsSchema } from '@/lib/flags';
import { getServerConfig } from '@/lib/server-config';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations('Metadata');
  const siteTitle = t('siteTitle');
  const siteDescription = t('siteDescription');

  return {
    metadataBase: new URL('https://karasu256.com'),
    title: { default: siteTitle, template: '%s' },
    description: siteDescription,
    icons: {
      icon: '/icons/kara_su.png',
      shortcut: '/icons/kara_su.png',
      apple: '/icons/kara_su.png',
    },
    openGraph: {
      title: siteTitle,
      description: siteDescription,
      siteName: 'Karasu Lab',
      locale,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: siteTitle,
      description: siteDescription,
    },
  };
}

/** Root layout with Geist fonts and full-height flex column. */
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();
  const sessionUser = await getSessionUser(getServerConfig().authApiUrl);
  const initialUser = sessionUser
    ? { uid: sessionUser.uid, iconUrl: sessionUser.image, displayName: sessionUser.name, email: sessionUser.email }
    : null;

  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable} ${notoSansJP.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased" style={{ '--sidebar-top': '3rem' } as React.CSSProperties}>
        <NextIntlClientProvider messages={messages}>
          <FeatureFlagsProvider flags={appFlags} schema={appFlagsSchema}>
            <AppProviders initialUser={initialUser}>
              <Header />
              <main className="flex-1 flex flex-col">{children}</main>
            </AppProviders>
          </FeatureFlagsProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
