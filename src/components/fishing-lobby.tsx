"use client";

import { StaticImage as Image } from "@/components/static-image";
import { useMemo, useState } from "react";
import { fishScenes, fishThemes, type FishTheme } from "@/content/fishing-lobby";
import type { Locale } from "@/i18n/locales";

const categoryArt: { id: FishTheme; image: string; href: string }[] = [
  { id: "classic", image: "/images/neon/koi.webp", href: "#cannon" },
  { id: "ocean", image: "/images/neon/reef.webp", href: "#world" },
  { id: "boss", image: "/images/neon/octopus.webp", href: "#boss" },
  { id: "weapon", image: "/images/neon/cannon.webp", href: "#cannon" },
];

export function FishingLobby({
  locale,
  labels,
}: {
  locale: Locale;
  labels: {
    search: string;
    searchLabel: string;
    badge: string;
    featured: string;
    empty: string;
    clear: string;
    explore: string;
  };
}) {
  const [theme, setTheme] = useState<FishTheme | "all">("all");
  const [query, setQuery] = useState("");

  const matched = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return fishScenes.filter((scene) => {
      const themeOk = theme === "all" || scene.theme === theme;
      const text = `${scene.title.en} ${scene.title.zh}`.toLowerCase();
      return themeOk && (needle.length === 0 || text.includes(needle));
    });
  }, [query, theme]);

  return (
    <div>
      <div className="flex snap-x gap-3 overflow-x-auto pb-2">
        {categoryArt.map((item) => {
          const label = fishThemes.find((themeItem) => themeItem.id === item.id);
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
              <span className="block bg-[#0c1822] px-3 py-2 text-sm font-semibold">{label?.label[locale]}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex snap-x gap-2 overflow-x-auto pb-1">
          {fishThemes.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={theme === item.id}
              onClick={() => setTheme(item.id)}
              className={`shrink-0 snap-start rounded-full px-4 py-2 text-sm font-semibold ${theme === item.id ? "bg-brass text-[#14120c]" : "bg-[#0c1822] text-muted hover:text-ink"}`}
            >
              {item.label[locale]}
            </button>
          ))}
        </div>
        <label className="sr-only" htmlFor="fish-search">
          {labels.searchLabel}
        </label>
        <input
          id="fish-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={labels.search}
          className="w-full rounded-full border border-[#1e3a4c] bg-[#071018] px-4 py-2 text-sm text-ink outline-none placeholder:text-muted lg:max-w-xs"
        />
      </div>

      {matched.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-[#0c1822] p-6">
          <p className="text-sm text-muted">{labels.empty}</p>
          <button type="button" onClick={() => { setTheme("all"); setQuery(""); }} className="mt-3 text-sm font-semibold text-brass">
            {labels.clear}
          </button>
        </div>
      ) : (
        <div className="mt-6">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">{labels.featured}</h2>
            <button type="button" onClick={() => { setTheme("all"); setQuery(""); }} className="shrink-0 text-sm font-semibold text-brass">
              {labels.clear}
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {matched.map((scene) => (
              <a key={scene.id} href={scene.href} className="group overflow-hidden rounded-2xl bg-[#0c1822]">
                <article>
                  <div className="relative aspect-square">
                    <Image src={scene.image} alt={scene.title[locale]} fill sizes="360px" className="object-cover transition duration-300 group-hover:scale-105" />
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{labels.badge}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold">{scene.title[locale]}</h3>
                    <p className="text-xs text-muted">{fishThemes.find((item) => item.id === scene.theme)?.label[locale]}</p>
                    <p className="mt-2 text-xs leading-5 text-muted">{scene.blurb[locale]}</p>
                    <span className="mt-2 inline-flex text-xs font-semibold text-brass">{labels.explore}</span>
                  </div>
                </article>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
