import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found · VWORLD",
  description: "This address is not a published VWORLD page.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-paper px-6 py-16 text-ink">
        <p className="text-[11px] tracking-[0.2em] text-brass uppercase">404</p>
        <div className="mt-8 grid max-w-3xl gap-10 md:grid-cols-2">
          <section lang="en">
            <h1 className="font-display text-4xl font-semibold">This page is not on the site</h1>
            <p className="mt-4 leading-7">The address does not match a published page.</p>
            <Link href="/en" className="mt-6 inline-flex underline decoration-brass underline-offset-4">
              English home
            </Link>
          </section>
          <section lang="zh-Hans">
            <h2 className="font-display text-4xl font-semibold">这个页面不在站内</h2>
            <p className="mt-4 leading-7">该地址没有对应的已发布页面。</p>
            <Link href="/zh" className="mt-6 inline-flex underline decoration-brass underline-offset-4">
              中文首页
            </Link>
          </section>
        </div>
      </body>
    </html>
  );
}
