"use client";

import { StaticImage as Image } from "@/components/static-image";
import { useMemo, useState } from "react";
import { liveCards, type LiveId } from "@/content/live-lobby";
import type { Locale } from "@/i18n/locales";

export function LiveLobby({
  locale,
  labels,
}: {
  locale: Locale;
  labels: {
    search: string;
    searchLabel: string;
    named: string;
    guide: string;
    featured: string;
    empty: string;
    clear: string;
    explore: string;
    all: string;
  };
}) {
  const [active, setActive] = useState<LiveId | "all">("all");
  const [query, setQuery] = useState("");

  const matched = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return liveCards.filter((card) => {
      const idOk = active === "all" || card.id === active;
      const text = `${card.title.en} ${card.title.zh}`.toLowerCase();
      return idOk && (needle.length === 0 || text.includes(needle));
    });
  }, [active, query]);

  const named = matched.filter((card) => card.kind === "named");

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex snap-x gap-2 overflow-x-auto pb-1">
          <Chip pressed={active === "all"} onClick={() => setActive("all")}>
            {labels.all}
          </Chip>
          {liveCards.map((card) => (
            <Chip key={card.id} pressed={active === card.id} onClick={() => setActive(card.id)}>
              {card.title[locale]}
            </Chip>
          ))}
        </div>
        <label className="sr-only" htmlFor="live-search">
          {labels.searchLabel}
        </label>
        <input
          id="live-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={labels.search}
          className="w-full rounded-full border border-line bg-[#0c1016] px-4 py-2 text-sm text-ink outline-none placeholder:text-muted lg:max-w-xs"
        />
      </div>

      {matched.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-[#141922] p-6">
          <p className="text-sm text-muted">{labels.empty}</p>
          <button type="button" onClick={() => { setActive("all"); setQuery(""); }} className="mt-3 text-sm font-semibold text-brass">
            {labels.clear}
          </button>
        </div>
      ) : null}

      {matched.length > 0 ? (
        <div className="mt-6 flex snap-x gap-3 overflow-x-auto pb-2">
          {matched.map((card) => (
            <a key={card.id} href={`#${card.id}`} className="group w-40 shrink-0 snap-start sm:w-48">
              <article className="overflow-hidden rounded-2xl bg-[#141922]">
                <div className="relative aspect-square">
                  <Image src={card.thumb} alt={card.title[locale]} fill sizes="192px" className="object-cover transition duration-300 group-hover:scale-105" />
                </div>
                <div className="p-3">
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{card.kind === "named" ? labels.named : labels.guide}</p>
                  <h3 className="mt-1 font-display text-base font-semibold">{card.title[locale]}</h3>
                </div>
              </article>
            </a>
          ))}
        </div>
      ) : null}

      {named.length > 0 ? (
        <div className="mt-8">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">{labels.featured}</h2>
            <button type="button" onClick={() => { setActive("all"); setQuery(""); }} className="shrink-0 text-sm font-semibold text-brass">
              {labels.clear}
            </button>
          </div>
          <div className="mt-4 grid gap-3 lg:grid-cols-4">
            {named.map((card, index) => (
              <a key={card.id} href={`#${card.id}`} className={`group overflow-hidden rounded-3xl bg-[#141922] ${index === 0 ? "lg:col-span-2" : ""}`}>
                <article className={`relative ${index === 0 ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
                  <Image src={card.featured} alt={card.title[locale]} fill sizes={index === 0 ? "640px" : "320px"} className="object-cover transition duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{labels.named}</p>
                    <h3 className="font-display text-2xl font-semibold">{card.title[locale]}</h3>
                    <p className="mt-1 text-xs leading-5 text-white/80">{card.blurb[locale]}</p>
                    <span className="mt-3 inline-flex text-xs font-semibold text-brass">{labels.explore}</span>
                  </div>
                </article>
              </a>
            ))}
          </div>
        </div>
      ) : null}

    </div>
  );
}

function Chip({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`shrink-0 snap-start rounded-full px-4 py-2 text-sm font-semibold ${pressed ? "bg-brass text-[#14120c]" : "bg-[#141922] text-muted hover:text-ink"}`}
    >
      {children}
    </button>
  );
}
