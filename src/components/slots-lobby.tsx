"use client";

import { StaticImage as Image } from "@/components/static-image";
import { useMemo, useState } from "react";
import { slotPreviews, slotThemes, type SlotTheme } from "@/content/slots-lobby";
import type { Locale } from "@/i18n/locales";

export function SlotsLobby({
  locale,
  labels,
}: {
  locale: Locale;
  labels: {
    search: string;
    searchLabel: string;
    badge: string;
    popular: string;
    featured: string;
    empty: string;
    clear: string;
    explore: string;
  };
}) {
  const [theme, setTheme] = useState<SlotTheme | "all">("all");
  const [query, setQuery] = useState("");

  const matched = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return slotPreviews.filter((item) => {
      const themeOk = theme === "all" || item.theme === theme;
      const text = `${item.title.en} ${item.title.zh}`.toLowerCase();
      return themeOk && (needle.length === 0 || text.includes(needle));
    });
  }, [query, theme]);

  const featured = matched.filter((item) => item.featured);
  const popular = matched.filter((item) => !item.featured);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex snap-x gap-2 overflow-x-auto pb-1">
          {slotThemes.map((item) => {
            const active = theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTheme(item.id)}
                className={`shrink-0 snap-start rounded-full px-4 py-2 text-sm font-semibold ${active ? "bg-brass text-[#14120c]" : "bg-[#141922] text-muted hover:text-ink"}`}
              >
                {item.label[locale]}
              </button>
            );
          })}
        </div>
        <label className="sr-only" htmlFor="slot-search">
          {labels.searchLabel}
        </label>
        <input
          id="slot-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={labels.search}
          className="w-full rounded-full border border-line bg-[#0c1016] px-4 py-2 text-sm text-ink outline-none placeholder:text-muted sm:max-w-xs"
        />
      </div>

      {matched.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-[#141922] p-6">
          <p className="text-sm text-muted">{labels.empty}</p>
          <button type="button" onClick={() => { setTheme("all"); setQuery(""); }} className="mt-3 text-sm font-semibold text-brass">
            {labels.clear}
          </button>
        </div>
      ) : null}

      {popular.length > 0 ? (
        <div className="mt-8">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">{labels.popular}</h2>
            <button type="button" onClick={() => { setTheme("all"); setQuery(""); }} className="shrink-0 text-sm font-semibold text-brass">
              {labels.clear}
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {popular.map((game) => (
              <article key={game.id} id={`slot-${game.id}`} className="scroll-mt-24 overflow-hidden rounded-2xl bg-[#141922]">
                <div className="relative aspect-square">
                  <Image src={game.image} alt={game.title[locale]} fill sizes="280px" className="object-cover transition duration-300 hover:scale-105" />
                </div>
                <div className="p-3">
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{labels.badge}</p>
                  <h3 className="mt-1 font-display text-base font-semibold">{game.title[locale]}</h3>
                  <p className="text-xs text-muted">{slotThemes.find((item) => item.id === game.theme)?.label[locale]}</p>
                  <p className="mt-2 text-xs leading-5 text-muted">{game.blurb[locale]}</p>
                  <button type="button" onClick={() => setTheme(game.theme)} className="mt-2 text-xs font-semibold text-brass">
                    {labels.explore}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {featured.length > 0 ? (
        <div className="mt-10">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">{labels.featured}</h2>
          <div className="mt-4 grid gap-3 lg:grid-cols-4">
            {featured.map((game, index) => (
              <article key={game.id} id={`slot-${game.id}`} className={`overflow-hidden rounded-3xl bg-[#141922] ${index === 0 ? "lg:col-span-2" : ""}`}>
                <div className={`relative ${index === 0 ? "aspect-[16/10]" : "aspect-square"}`}>
                  <Image src={game.image} alt={game.title[locale]} fill sizes={index === 0 ? "640px" : "320px"} className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{labels.badge}</p>
                    <h3 className="font-display text-xl font-semibold">{game.title[locale]}</h3>
                    <p className="mt-1 text-xs text-white/80">{game.blurb[locale]}</p>
                    <button type="button" onClick={() => setTheme(game.theme)} className="mt-3 text-xs font-semibold text-brass">
                      {labels.explore}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
