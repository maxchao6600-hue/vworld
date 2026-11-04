"use client";

import { usePathname } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/locales";

const copy = {
  en: {
    title: "This page could not be displayed",
    body: "The request failed before the page could render. Try again, or return home.",
    retry: "Try again",
  },
  zh: {
    title: "这个页面无法显示",
    body: "请求在页面渲染之前失败。请重试，或返回首页。",
    retry: "重试",
  },
} as const;

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const pathname = usePathname() ?? "/en";
  const segment = pathname.split("/")[1] ?? "en";
  const locale: Locale = isLocale(segment) ? segment : "en";
  const text = copy[locale];

  return (
    <section className="mx-auto w-full max-w-[1120px] px-5 py-20 sm:px-8">
      <h1 className="max-w-xl font-display text-4xl font-semibold">{text.title}</h1>
      <p className="mt-5 max-w-lg text-base leading-7 text-muted">{text.body}</p>
      <button type="button" onClick={() => reset()} className="mt-8 rounded-full bg-brass px-5 py-3 text-sm font-semibold text-[#14120c]">
        {text.retry}
      </button>
    </section>
  );
}
