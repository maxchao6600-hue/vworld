"use client";

import { useState } from "react";

export function FaqList({ items, idPrefix = "faq" }: { items: { question: string; answer: string }[]; idPrefix?: string }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="grid gap-2">
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `${idPrefix}-panel-${index}`;

        return (
          <div key={item.question} className="rounded-2xl border border-line bg-paper-raised">
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span className="font-display text-base font-semibold">{item.question}</span>
                <span aria-hidden="true" className="text-brass">
                  {expanded ? "–" : "+"}
                </span>
              </button>
            </h3>
            {expanded ? (
              <p id={panelId} className="px-4 pb-4 text-sm leading-7 text-muted">
                {item.answer}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
