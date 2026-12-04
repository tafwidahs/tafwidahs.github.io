"use client";

import Link from "next/link";
import { useState } from "react";
import { bookHref, books, type BookTag } from "@/content/books";

const FILTERS: { key: "All" | BookTag; label: string }[] = [
  { key: "All", label: `All · ${books.length}` },
  { key: "AI", label: `AI · ${books.filter((b) => b.tag === "AI").length}` },
  { key: "Data", label: `Data · ${books.filter((b) => b.tag === "Data").length}` },
  { key: "Delivery", label: `Delivery · ${books.filter((b) => b.tag === "Delivery").length}` },
];

export default function ShelfContent({ inRoom = false }: { inRoom?: boolean }) {
  const [filter, setFilter] = useState<"All" | BookTag>("All");
  const shown = filter === "All" ? books : books.filter((b) => b.tag === filter);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const on = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.key)}
                className={`px min-h-[44px] cursor-pointer border-2 border-wood px-4 text-[15px] sm:min-h-[40px] ${on ? "bg-wood text-gold-pale" : "bg-white text-wood hover:bg-gold-pale"}`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <p className="p !text-[14px] !text-muted">Each book is one case study · newest first</p>
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} case studies shown
      </p>

      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 grid-1-sm">
        {shown.map((b) => (
          <li key={b.title}>
            <Link
              href={bookHref(b)}
              className="flex h-full items-center gap-4 border-2 border-paper bg-white px-[18px] py-4 text-ink no-underline hover:border-wood hover:text-ink"
            >
              <span
                aria-hidden="true"
                className="h-[52px] w-[34px] flex-none"
                style={{
                  background: b.color,
                  boxShadow:
                    "inset -4px 0 0 rgba(0,0,0,.18), inset 0 6px 0 rgba(255,255,255,.28), inset 0 -6px 0 rgba(0,0,0,.12)",
                }}
              />
              <span className="block min-w-0 flex-1">
                <span className="mb-[6px] flex justify-between gap-2">
                  <span className="text-[13px] font-medium leading-[1.2] text-muted">{b.meta}</span>
                  <span className="px text-[13px] text-accent-dark">{b.tag}</span>
                </span>
                <span className="hd mb-1 block text-[19px] font-semibold">{b.title}</span>
                <span className="p block !text-[14px]">{b.blurb}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="px m-0 text-[15px] text-brown">▸ Pick a book to read the full story</p>
        {inRoom && (
          // a plain link so the full page always loads, even though the URL already matches
          // eslint-disable-next-line @next/next/no-html-link-for-pages
          <a href="/case-studies/" className="text-[15px] font-semibold no-underline">
            Open as a full page →
          </a>
        )}
      </div>
    </>
  );
}
