"use client";

import { useState } from "react";
import { Carousel } from "@/components/ui/Carousel";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { videos } from "@/content/site";
import items from "@/content/videos.json";
import { hasImage } from "@/lib/images";

export function Videos() {
  const [cat, setCat] = useState("all");

  const list = items.filter((v) => cat === "all" || v.category === cat);
  const tag = (id: string) => videos.categories.find((c) => c.id === id)?.label ?? id;

  return (
    <section id="videos" className="bg-surface-alt bg-ambient defer-render overflow-hidden">
      <div className="container-page pt-[clamp(4rem,10vw,7rem)] pb-4">
        <div data-reveal>
          <SectionHeading eyebrow={videos.eyebrow} title={videos.title} lead={videos.lead} className="mb-8" />
        </div>

        <div role="group" aria-label="Video groups" className="mb-6 flex flex-wrap gap-2.5" data-reveal>
          {videos.categories.map((c) => {
            const on = c.id === cat;
            const count = c.id === "all" ? items.length : items.filter((v) => v.category === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setCat(c.id)}
                className={`min-h-11 rounded-pill border px-[18px] text-[15px] transition-colors ${on ? "border-ink bg-ink text-bg" : "border-line-strong text-ink hover:border-ink"}`}
              >
                {c.label} <span className={on ? "opacity-70" : "text-subtle"}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Every video is in the HTML (for search engines); the carousel just scrolls them. */}
      <div data-reveal="fade" className="pb-[clamp(4rem,10vw,7rem)]">
        <Carousel label="Video library" resetKey={cat}>
          {list.map((v) => (
            <a key={v.id} href={v.url} target="_blank" rel="noopener" className="group text-ink hover:text-brand hover-lift block w-[min(78vw,340px)] no-underline">
              <div className="bg-night relative aspect-video overflow-hidden rounded-[14px] shadow-[0_18px_40px_-24px_rgb(0_0_0/0.5)]">
                {hasImage(`video-${v.id}`) ? (
                  <Img name={`video-${v.id}`} alt="" sizes="340px" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" draggable={false} />
                ) : (
                  <div className="from-night to-ink-soft flex size-full items-end bg-gradient-to-br p-4" aria-hidden="true"><span className="font-display text-[19px] leading-tight font-medium text-white">{v.title}</span></div>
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
                <span className="sr-only"> (opens in a new tab{v.short ? ", short film" : ""})</span>
              </h3>
              <p className="text-subtle text-sm">{v.meta}</p>
            </a>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
