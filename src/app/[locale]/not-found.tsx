"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/locales";

const copy = {
  en: {
    title: "This page is not on the site",
    body: "The address does not match a published page. Use the home page or the primary navigation to continue.",
    home: "Back to home",
  },
  zh: {
    title: "这个页面不在站内",
    body: "该地址没有对应的已发布页面。请从首页或主导航继续。",
    home: "返回首页",
  },
} as const;

export default function NotFound() {
  const pathname = usePathname() ?? "/en";
  const segment = pathname.split("/")[1] ?? "en";
  const locale: Locale = isLocale(segment) ? segment : "en";
  const text = copy[locale];

  return (
    <section className="mx-auto w-full max-w-[1120px] px-5 py-20 sm:px-8">
      <p className="text-[11px] tracking-[0.2em] text-brass uppercase">404</p>
      <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold">{text.title}</h1>
      <p className="mt-5 max-w-lg text-base leading-7 text-muted">{text.body}</p>
      <Link href={`/${locale}`} className="mt-8 inline-flex rounded-full bg-brass px-5 py-3 text-sm font-semibold text-[#14120c]">
        {text.home}
      </Link>
    </section>
  );
}
