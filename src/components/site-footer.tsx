import Link from "next/link";
import type { Locale } from "@/i18n/locales";
import type { Dictionary } from "@/i18n/types";
import { localePath, pagePaths } from "@/lib/routes";
import { Wordmark } from "@/components/wordmark";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const groups = [
    {
      title: dict.footer.products,
      items: [
        [dict.nav.slots, pagePaths.slots],
        [dict.nav.live, pagePaths.live],
        [dict.nav.sports, pagePaths.sports],
        [dict.nav.fishing, pagePaths.fishing],
        [dict.nav.fastGames, pagePaths.fastGames],
        [dict.nav.lottery, pagePaths.lottery],
        [dict.nav.games, pagePaths.games],
      ],
    },
    {
      title: dict.footer.platform,
      items: [
        [dict.nav.promotions, pagePaths.promotions],
        [dict.nav.vip, pagePaths.vip],
        [dict.nav.download, pagePaths.download],
        [dict.nav.topLists, pagePaths.topLists],
        [dict.nav.news, pagePaths.news],
        [dict.nav.about, pagePaths.about],
      ],
    },
    {
      title: dict.footer.guides,
      items: [
        [dict.nav.getStarted, pagePaths.getStarted],
        [dict.nav.faq, pagePaths.faq],
        [dict.nav.contact, pagePaths.contact],
      ],
    },
    {
      title: dict.footer.policies,
      items: [
        [dict.nav.responsible, pagePaths.responsible],
        [dict.nav.privacy, pagePaths.privacy],
        [dict.nav.terms, pagePaths.terms],
        [dict.nav.security, pagePaths.security],
      ],
    },
  ] as const;

  return (
    <footer className="mt-auto border-t border-line bg-[#090c11]">
      <div className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Wordmark />
            <p className="mt-4 text-sm leading-6 text-muted">{dict.ui.footerNote}</p>
            <p className="mt-4 inline-flex rounded-full border border-brass/50 px-3 py-1 text-xs font-semibold tracking-wide text-brass">18+</p>
          </div>
          <div className="grid flex-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">{group.title}</p>
                <ul className="mt-3 space-y-2">
                  {group.items.map(([label, path]) => (
                    <li key={path}>
                      <Link href={localePath(locale, path)} className="text-sm text-muted hover:text-ink">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className="mt-10 border-t border-line pt-5 text-xs text-muted">{dict.ui.rights}</p>
      </div>
    </footer>
  );
}
