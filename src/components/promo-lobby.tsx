"use client";

import { StaticImage as Image } from "@/components/static-image";
import { useMemo, useState } from "react";
import { promoGuides, promoTopics, type PromoTopic } from "@/content/promo-lobby";
import type { Locale } from "@/i18n/locales";

const categoryArt: { id: PromoTopic; image: string }[] = [
  { id: "welcome", image: "/images/neon/gift.webp" },
  { id: "slots", image: "/images/neon/reels.webp" },
  { id: "live", image: "/images/neon/dealer.webp" },
  { id: "sports", image: "/images/neon/football.webp" },
  { id: "fishing", image: "/images/neon/koi.webp" },
  { id: "fast", image: "/images/neon/dice.webp" },
  { id: "vip", image: "/images/neon/crown.webp" },
  { id: "season", image: "/images/neon/gems.webp" },
];

export function PromoLobby({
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
    listTitle: string;
    empty: string;
    viewAll: string;
    more: string;
  };
}) {
  const [topic, setTopic] = useState<PromoTopic | "all">("all");
  const [query, setQuery] = useState("");

  const matched = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return promoGuides.filter((guide) => {
      const topicOk = topic === "all" || guide.theme === topic;
      const text = `${guide.title.en} ${guide.title.zh} ${guide.blurb.en} ${guide.blurb.zh}`.toLowerCase();
      return topicOk && (needle.length === 0 || text.includes(needle));
    });
  }, [query, topic]);

  return (
    <section id="topics" className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-4 py-10 sm:px-6">
      <h2 className="font-display text-3xl font-semibold">{labels.categoryTitle}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{labels.categoryLede}</p>
      <div className="mt-5 flex snap-x gap-3 overflow-x-auto pb-2">
        {categoryArt.map((item) => {
          const label = promoTopics.find((topicItem) => topicItem.id === item.id);
          const active = topic === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setTopic(item.id)}
              className={`group w-32 shrink-0 snap-start overflow-hidden rounded-2xl text-left sm:w-36 ${active ? "ring-2 ring-brass" : ""}`}
            >
              <span className="relative block aspect-square">
                <Image src={item.image} alt={label?.label[locale] ?? item.id} fill sizes="144px" className="object-cover transition duration-300 group-hover:scale-105" />
              </span>
              <span className="block bg-[#1a160f] px-3 py-2 text-sm font-semibold">{label?.label[locale]}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex snap-x gap-2 overflow-x-auto pb-1">
          {promoTopics.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={topic === item.id}
              onClick={() => setTopic(item.id)}
              className={`shrink-0 snap-start rounded-full px-4 py-2 text-sm font-semibold ${topic === item.id ? "bg-brass text-[#14120c]" : "bg-[#1a160f] text-muted hover:text-ink"}`}
            >
              {item.label[locale]}
            </button>
          ))}
        </div>
        <label className="sr-only" htmlFor="promo-search">
          {labels.searchLabel}
        </label>
        <input
          id="promo-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={labels.search}
          className="w-full rounded-full border border-[#3d3424] bg-[#100e09] px-4 py-2 text-sm text-ink outline-none placeholder:text-muted lg:max-w-xs"
        />
      </div>
      <div className="mt-6">
        <div className="flex items-end justify-between gap-3">
          <h3 className="font-display text-xl font-semibold">{labels.listTitle}</h3>
          <button
            type="button"
            onClick={() => {
              setTopic("all");
              setQuery("");
            }}
            className="shrink-0 text-sm font-semibold text-brass"
          >
            {labels.viewAll}
          </button>
        </div>
        {matched.length === 0 ? (
          <div className="mt-4 rounded-2xl bg-[#1a160f] p-6">
            <p className="text-sm text-muted">{labels.empty}</p>
            <button
              type="button"
              onClick={() => {
                setTopic("all");
                setQuery("");
              }}
              className="mt-3 text-sm font-semibold text-brass"
            >
              {labels.viewAll}
            </button>
          </div>
        ) : (
          <ul className="mt-4 grid gap-2">
            {matched.map((guide) => (
              <li key={guide.id}>
                <a href={guide.href} className="block rounded-2xl border border-[#3d3424] bg-[#100e09] px-4 py-4 hover:border-brass">
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-brass uppercase">{labels.badge}</p>
                  <p className="mt-1 font-display text-lg font-semibold">{guide.title[locale]}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{guide.blurb[locale]}</p>
                  <span className="mt-2 inline-flex text-sm font-semibold text-brass">{labels.more}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
