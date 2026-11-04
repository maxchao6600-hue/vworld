import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, localeMeta, locales, type Locale } from "@/i18n/locales";
import { localePath, pagePaths } from "@/lib/routes";
import { siteConfig } from "@/lib/site";
import { websiteJsonLd } from "@/lib/structured-data";
import "../globals.css";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const display = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07090d",
  colorScheme: "dark",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dict = getDictionary(safeLocale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: dict.meta.defaultTitle,
      template: `%s · ${siteConfig.name}`,
    },
    description: dict.meta.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    formatDetection: { email: false, telephone: false, address: false },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: localeMeta[safeLocale].ogLocale,
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return (
      <html lang="en" className={`${sans.variable} ${display.variable} h-full antialiased`}>
        <body className="flex min-h-full flex-col bg-paper px-6 py-16 text-ink">
          <h1 className="font-display text-4xl">This language is not available / 没有这个语言</h1>
          <p className="mt-4 max-w-lg leading-7">Choose English or Simplified Chinese. 请选择英文或简体中文。</p>
          <p className="mt-6 flex gap-4">
            <Link href="/en">English</Link>
            <Link href="/zh">简体中文</Link>
          </p>
        </body>
      </html>
    );
  }

  const dict = getDictionary(locale);
  const primary = [
    { href: localePath(locale, pagePaths.home), label: dict.nav.home },
    { href: localePath(locale, pagePaths.sports), label: dict.nav.sports },
    { href: localePath(locale, pagePaths.slots), label: dict.nav.slots },
    { href: localePath(locale, pagePaths.live), label: dict.nav.live },
    { href: localePath(locale, pagePaths.fishing), label: dict.nav.fishing },
    { href: localePath(locale, pagePaths.fastGames), label: dict.nav.fastGames },
    { href: localePath(locale, pagePaths.promotions), label: dict.nav.promotions },
    { href: localePath(locale, pagePaths.vip), label: dict.nav.vip },
    { href: localePath(locale, pagePaths.download), label: dict.nav.download },
  ];

  return (
    <html lang={localeMeta[locale].htmlLang} className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={websiteJsonLd()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
        >
          {dict.ui.skip}
        </a>
        <Suspense fallback={<div className="h-[88px] border-b border-line" />}>
          <SiteHeader
            locale={locale}
            labels={{
              menu: dict.ui.menu,
              close: dict.ui.close,
              language: dict.ui.language,
              primaryNav: dict.ui.primaryNav,
            }}
            links={primary}
            login={{ href: localePath(locale, `${pagePaths.getStarted}#login`), label: dict.nav.login }}
            register={{ href: localePath(locale, `${pagePaths.getStarted}#register`), label: dict.nav.register }}
          />
        </Suspense>
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter locale={locale} dict={dict} />
      </body>
    </html>
  );
}
