"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/wordmark";
import { localeMeta, locales, type Locale } from "@/i18n/locales";

export type HeaderLink = {
  href: string;
  label: string;
};

export function SiteHeader({
  locale,
  labels,
  links,
  login,
  register,
}: {
  locale: Locale;
  labels: {
    menu: string;
    close: string;
    language: string;
    primaryNav: string;
  };
  links: HeaderLink[];
  login: HeaderLink;
  register: HeaderLink;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const rest = pathname.replace(/^\/(en|zh)(?=\/|$)/, "");

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-[#07090d]/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1240px] items-center gap-4 px-4 py-3 sm:px-6">
        <Link href={`/${locale}`} aria-label="VWORLD" className="shrink-0">
          <Wordmark />
        </Link>
        <nav aria-label={labels.primaryNav} className="hidden min-w-0 flex-1 items-center justify-center gap-x-4 gap-y-1 xl:flex">
          {links.map((link) => (
            <NavAnchor key={link.href} href={link.href} current={pathname === link.href}>
              {link.label}
            </NavAnchor>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitch locale={locale} label={labels.language} rest={rest} />
          <Link href={login.href} className="hidden rounded-full border border-line px-3 py-2 text-xs font-semibold tracking-wide text-ink hover:border-brass sm:inline-flex">
            {login.label}
          </Link>
          <Link href={register.href} className="hidden rounded-full bg-brass px-3.5 py-2 text-xs font-semibold tracking-wide text-[#14120c] hover:bg-[#f0cb78] sm:inline-flex">
            {register.label}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
            <span className="sr-only">{open ? labels.close : labels.menu}</span>
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-navigation" aria-label={labels.primaryNav} className="max-h-[70vh] overflow-y-auto border-t border-line bg-[#0c1016] xl:hidden">
          <ul className="mx-auto w-full max-w-[1240px] px-4 py-2 sm:px-6">
            {links.map((link) => (
              <li key={link.href} className="border-b border-line/70">
                <Link href={link.href} className="block py-3 text-base font-medium" aria-current={pathname === link.href ? "page" : undefined}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="flex gap-3 py-4">
              <Link href={login.href} className="rounded-full border border-line px-4 py-2 text-sm">
                {login.label}
              </Link>
              <Link href={register.href} className="rounded-full bg-brass px-4 py-2 text-sm font-semibold text-[#14120c]">
                {register.label}
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function NavAnchor({ href, current, children }: { href: string; current: boolean; children: string }) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`text-[13px] font-medium ${current ? "text-brass" : "text-muted hover:text-ink"}`}
    >
      {children}
    </Link>
  );
}

function LanguageSwitch({ locale, label, rest }: { locale: Locale; label: string; rest: string }) {
  return (
    <nav aria-label={label} className="flex items-center rounded-full border border-line p-0.5 text-[11px] font-semibold">
      {locales.map((item) => {
        const active = item === locale;
        return (
          <Link
            key={item}
            href={`/${item}${rest}`}
            hrefLang={localeMeta[item].htmlLang}
            lang={localeMeta[item].htmlLang}
            aria-current={active ? "true" : undefined}
            className={`rounded-full px-2 py-1 ${active ? "bg-ink text-[#14120c]" : "text-muted"}`}
          >
            {localeMeta[item].shortLabel}
          </Link>
        );
      })}
    </nav>
  );
}
