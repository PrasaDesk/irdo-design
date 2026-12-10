"use client";

import { useState } from "react";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gallery } from "@/content/site";
import items from "@/content/gallery.json";

const label = (id: string) => gallery.categories.find((c) => c.id === id)?.label ?? id;

export function Gallery() {
  const [cat, setCat] = useState("all");
  const [index, setIndex] = useState(0);

  const list = items.filter((i) => cat === "all" || i.group === cat);
  const current = list[index] ?? list[0];

  const pick = (id: string) => {
    setCat(id);
    setIndex(0);
  };
  const step = (d: number) => setIndex((i) => (i + d + list.length) % list.length);

  return (
    <section id="gallery" className="container-page defer-render py-[clamp(3.5rem,9vw,6.5rem)]">
      <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} lead={gallery.lead} className="mb-8" />

      <div role="group" aria-label="Photo groups" className="mb-7 flex flex-wrap gap-2.5">
        {gallery.categories.map((c) => {
          const on = c.id === cat;
          const count = c.id === "all" ? items.length : items.filter((i) => i.group === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => pick(c.id)}
              className={`min-h-11 rounded-pill border px-[18px] text-[15px] transition-colors ${on ? "border-ink bg-ink text-inverse-ink" : "border-line-strong text-ink hover:border-ink"}`}
            >
              {c.label} <span className={on ? "opacity-70" : "text-subtle"}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="bg-night overflow-hidden rounded-panel">
        <div className="bg-night flex h-[clamp(260px,52vw,560px)] items-center justify-center">
          <Img
            key={current.image}
            name={current.image}
            alt={current.caption}
            sizes="(min-width: 1200px) 1136px, calc(100vw - 40px)"
            blur={false}
            className="max-h-full max-w-full object-contain"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5 px-[22px] py-[18px]">
          <div className="min-w-0">
            <p className="text-inverse-ink text-[17px] leading-snug">{current.caption}</p>
            <p className="text-inverse-muted mt-1 text-[13px]" aria-live="polite">
              {label(current.group)} · {list.indexOf(current) + 1} of {list.length}
            </p>
          </div>
          <div className="flex gap-2.5">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="text-inverse-ink min-h-11 rounded-pill border border-white/25 px-5 text-[15px] hover:bg-white/10">
              ← Previous
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="btn btn-accent px-[22px]">
              Next →
            </button>
          </div>
        </div>
      </div>

      <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(104px,1fr))]">
        {list.map((it, i) => (
          <li key={it.image}>
            <button
              type="button"
              aria-label={it.caption}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`block w-full overflow-hidden rounded-xl border-2 p-0 ${i === index ? "border-ink" : "border-transparent"}`}
            >
              <Img name={it.image} alt="" sizes="160px" className="aspect-square w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
