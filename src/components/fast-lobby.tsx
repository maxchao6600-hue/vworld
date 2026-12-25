"use client";

import { StaticImage as Image } from "@/components/static-image";
import { useMemo, useState } from "react";
import { fastScenes, fastThemes, type FastTheme } from "@/content/fast-lobby";
import type { Locale } from "@/i18n/locales";

const categoryArt: { id: FastTheme; image: string }[] = [
  { id: "dice", image: "/images/neon/dice.webp" },
  { id: "cards", image: "/images/neon/blackjack.webp" },
  { id: "wheel", image: "/images/neon/wheel.webp" },
  { id: "numbers", image: "/images/neon/lottery.webp" },
];

export function FastLobby({
  locale,
  labels,
}: {
  locale: Locale;
  labels: {
    categoryTitle: string;
    categoryLede: string;
    search: string;
    searchLabel: string;
    badge: string;
    featured: string;
    featuredLede: string;
    empty: string;
    viewAll: string;
    explore: string;
  };
}) {
  const [theme, setTheme] = useState<FastTheme | "all">("all");
  const [query, setQuery] = useState("");

  const matched = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return fastScenes.filter((scene) => {
      const themeOk = theme === "all" || scene.theme === theme;
      const text = `${scene.title.en} ${scene.title.zh} ${scene.blurb.en} ${scene.blurb.zh}`.toLowerCase();
      return themeOk && (needle.length === 0 || text.includes(needle));
    });
  }, [query, theme]);

  return (
    <>
      <section id="fast-lobby" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-10 sm:px-6">
        <h2 className="font-display text-3xl font-semibold">{labels.categoryTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{labels.categoryLede}</p>
        <div className="mt-5 flex snap-x gap-3 overflow-x-auto pb-2">
          {categoryArt.map((item) => {
            const label = fastThemes.find((themeItem) => themeItem.id === item.id);
            const active = theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTheme(item.id)}
                className={`group w-36 shrink-0 snap-start overflow-hidden rounded-2xl text-left sm:w-44 ${active ? "ring-2 ring-brass" : ""}`}
              >
                <span className="relative block aspect-square">
                  <Image src={item.image} alt={label?.label[locale] ?? item.id} fill sizes="176px" className="object-cover transition duration-300 group-hover:scale-105" />
                </span>
                <span className="block bg-[#1c1014] px-3 py-2 text-sm font-semibold">{label?.label[locale]}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex snap-x gap-2 overflow-x-auto pb-1">
            {fastThemes.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={theme === item.id}
                onClick={() => setTheme(item.id)}
                className={`shrink-0 snap-start rounded-full px-4 py-2 text-sm font-semibold ${theme === item.id ? "bg-brass text-[#14120c]" : "bg-[#1c1014] text-muted hover:text-ink"}`}
              >
                {item.label[locale]}
              </button>
            ))}
          </div>
          <label className="sr-only" htmlFor="fast-search">
            {labels.searchLabel}
          </label>
          <input
            id="fast-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={labels.search}
            className="w-full rounded-full border border-[#4a2430] bg-[#12080c] px-4 py-2 text-sm text-ink outline-none placeholder:text-muted lg:max-w-xs"
          />
        </div>
      </section>

      <section id="featured" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 pb-12 sm:px-6">
        <div className="flex items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold">{labels.featured}</h2>
          <button
            type="button"
            onClick={() => {
              setTheme("all");
              setQuery("");
            }}
            className="shrink-0 text-sm font-semibold text-brass"
          >
            {labels.viewAll}
          </button>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{labels.featuredLede}</p>
        {matched.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-[#1c1014] p-6">
            <p className="text-sm text-muted">{labels.empty}</p>
            <button
              type="button"
              onClick={() => {
                setTheme("all");
                setQuery("");
              }}
              className="mt-3 text-sm font-semibold text-brass"
            >
              {labels.viewAll}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {matched.map((scene) => (
              <a key={scene.id} href={scene.href} className="group overflow-hidden rounded-2xl bg-[#1c1014]">
                <article>
                  <div className="relative aspect-square">
                    <Image src={scene.image} alt={scene.title[locale]} fill sizes="(min-width: 1024px) 360px, 50vw" className="object-cover transition duration-300 group-hover:scale-105" />
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{labels.badge}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold">{scene.title[locale]}</h3>
                    <p className="text-xs text-muted">{fastThemes.find((item) => item.id === scene.theme)?.label[locale]}</p>
                    <p className="mt-2 text-xs leading-5 text-muted">{scene.blurb[locale]}</p>
                    <span className="mt-2 inline-flex text-xs font-semibold text-brass">{labels.explore}</span>
                  </div>
                </article>
              </a>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
