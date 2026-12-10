"use client";

import { useState } from "react";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { videos } from "@/content/site";
import items from "@/content/videos.json";
import { hasImage } from "@/lib/images";

export function Videos() {
  const [cat, setCat] = useState("all");
  const [all, setAll] = useState(false);

  const list = items.filter((v) => cat === "all" || v.category === cat);
  const limit = all ? list.length : videos.initialCount;
  const tag = (id: string) => videos.categories.find((c) => c.id === id)?.label ?? id;

  return (
    <section id="videos" className="bg-surface-alt defer-render">
      <div className="container-page py-[clamp(4rem,10vw,7rem)]">
        <SectionHeading eyebrow={videos.eyebrow} title={videos.title} lead={videos.lead} className="mb-8" />

        <div role="group" aria-label="Video groups" className="mb-8 flex flex-wrap gap-2.5">
          {videos.categories.map((c) => {
            const on = c.id === cat;
            const count = c.id === "all" ? items.length : items.filter((v) => v.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setCat(c.id);
                  setAll(false);
                }}
                className={`min-h-11 rounded-pill border px-[18px] text-[15px] transition-colors ${on ? "border-ink bg-ink text-inverse-ink" : "border-line-strong text-ink hover:border-ink"}`}
              >
                {c.label} <span className={on ? "opacity-70" : "text-subtle"}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Every video is rendered (so it is in the HTML for search engines);
            the ones past the limit are only hidden, and their lazy thumbnails never load. */}
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-x-6 gap-y-7">
          {list.map((v, i) => (
            <li key={v.id} hidden={i >= limit}>
              <a href={v.url} rel="noopener" className="group text-ink hover:text-brand block no-underline">
                <div className="bg-night relative aspect-video overflow-hidden rounded-[14px]">
                  {hasImage(`video-${v.id}`) ? (
                    <Img name={`video-${v.id}`} alt="" sizes="(min-width: 1200px) 370px, (min-width: 640px) 33vw, calc(100vw - 40px)" className="size-full object-cover" />
                  ) : (
                    <div className="from-night to-ink-soft size-full bg-gradient-to-br" aria-hidden="true" />
                  )}
                  <span className="absolute top-3.5 left-4 rounded-pill bg-black/55 px-2.5 py-1 text-xs font-semibold tracking-[0.08em] text-glow uppercase">
                    {tag(v.category)}
                  </span>
                  <svg className="absolute top-1/2 left-1/2 size-[60px] -translate-1/2 transition-transform group-hover:scale-110" viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="30" className="fill-accent" />
                    <polygon points="26,20 26,44 46,32" className="fill-accent-ink" />
                  </svg>
                </div>
                <h3 className="mt-3.5 mb-1 text-[17px] leading-snug font-medium">
                  {v.title}
                  <span className="sr-only"> (opens YouTube{v.short ? ", short film" : ""})</span>
                </h3>
                <p className="text-subtle text-sm">{v.meta}</p>
              </a>
            </li>
          ))}
        </ul>

        {list.length > videos.initialCount ? (
          <div className="mt-9">
            <button type="button" onClick={() => setAll((v) => !v)} className="btn btn-outline min-h-12 px-[26px] text-base">
              {all ? "Show fewer videos" : `Show all ${list.length} videos`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
