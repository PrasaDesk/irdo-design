"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { news } from "@/content/site";
import items from "@/content/news.json";

export function News() {
  const [cat, setCat] = useState("all");
  const list = items.filter((n) => cat === "all" || n.category === cat);

  return (
    <section id="news" className="container-page defer-render pt-[clamp(4.5rem,11vw,8rem)] pb-[clamp(3rem,8vw,5rem)]">
      <div data-reveal><SectionHeading eyebrow={news.eyebrow} title={news.title} lead={news.lead} className="mb-10" /></div>
      <div role="group" aria-label="News groups" className="mb-6 flex flex-wrap gap-2.5" data-reveal>
        {news.categories.map((c) => {
          const on = c.id === cat;
          const count = c.id === "all" ? items.length : items.filter((n) => n.category === c.id).length;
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
      <ul className="border-line border-b" data-reveal>
        {list.map((n) => (
          <li key={n.title}>
            <NewsRow n={n} />
          </li>
        ))}
      </ul>
      <div data-reveal-group className="mt-12 flex flex-wrap gap-5">
        <a data-reveal href="#contact" className="hover-lift border-line bg-surface-alt hover:border-accent min-w-0 flex-[1_1_300px] rounded-2xl border p-7 no-underline transition-colors">
          <span className="text-brand text-[13px] font-semibold tracking-[0.06em] uppercase">For media</span>
          <span className="font-display text-ink mt-2.5 mb-2 block text-2xl font-medium">{news.media.title}</span>
          <span className="text-muted block text-[15px] leading-relaxed">{news.media.text}</span>
        </a>
      </div>
    </section>
  );
}

type Item = (typeof items)[number];

function NewsRow({ n }: { n: Item }) {
  const cls = "border-line text-ink flex flex-wrap items-baseline gap-x-7 gap-y-1.5 border-t py-[22px] no-underline";
  const body = (
    <>
      <span className="text-subtle basis-[200px] text-sm leading-normal">
        <span className="text-ink font-medium">{n.source}</span>
        <br />
        {n.when}
      </span>
      <span className="font-display min-w-0 flex-[1_1_320px] text-[clamp(1.1875rem,2.4vw,1.4375rem)] leading-[1.3] font-medium tracking-[-0.01em]">{n.title}</span>
      <span className="text-brand text-[13px] font-semibold tracking-[0.06em] uppercase">
        {n.kind}
        {n.url ? (
          <>
            {" "}
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </>
        ) : null}
      </span>
    </>
  );
  return n.url ? (
    <a href={n.url} target="_blank" rel="noopener" className={`${cls} hover:text-brand`}>{body}</a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
