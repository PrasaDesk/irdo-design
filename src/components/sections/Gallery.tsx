"use client";

import { useState } from "react";
import { Carousel } from "@/components/ui/Carousel";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gallery } from "@/content/site";
import items from "@/content/gallery.json";

const label = (id: string) => gallery.categories.find((c) => c.id === id)?.label ?? id;

export function Gallery() {
  const [cat, setCat] = useState("all");
  const [index, setIndex] = useState(0);

  const list = items.filter((i) => cat === "all" || i.group === cat);

  return (
    <section id="gallery" className="bg-ambient defer-render overflow-hidden py-[clamp(3.5rem,9vw,6.5rem)]">
      <div className="container-page">
        <div data-reveal>
          <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} lead={gallery.lead} className="mb-8" />
        </div>
        <div role="group" aria-label="Photo groups" className="mb-6 flex flex-wrap gap-2.5" data-reveal>
          {gallery.categories.map((c) => {
            const on = c.id === cat;
            const count = c.id === "all" ? items.length : items.filter((i) => i.group === c.id).length;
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

      <div data-reveal="fade">
        <Carousel label="Photo gallery" coverflow resetKey={cat} onIndex={setIndex} autoplayMs={6000}>
          {list.map((it) => (
            <figure key={it.image} className="bg-night w-[min(80vw,600px)] overflow-hidden rounded-panel shadow-[0_24px_60px_-28px_rgb(0_0_0/0.55)]">
              <Img name={it.image} alt={it.caption} sizes="(min-width: 640px) 600px, 80vw" className="aspect-[4/3] w-full object-cover" draggable={false} />
              <figcaption className="px-5 py-4 text-[15px] leading-snug text-white">
                {it.caption}
                <span className="mt-1 block text-[13px] text-white/60">{label(it.group)}</span>
              </figcaption>
            </figure>
          ))}
        </Carousel>
        <p className="text-subtle mt-2 text-center text-sm" aria-live="polite">
          {Math.min(index, list.length - 1) + 1} of {list.length}
        </p>
      </div>
    </section>
  );
}
