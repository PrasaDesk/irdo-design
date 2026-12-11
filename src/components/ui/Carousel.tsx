"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  /** One element per slide; each must have a fixed width via className. */
  children: React.ReactNode[];
  label: string;
  /** Scale/fade slides by distance from the centre (gallery). */
  coverflow?: boolean;
  /** Called with the centred slide index. */
  onIndex?: (i: number) => void;
  /** Slide to scroll to when this key changes (e.g. after filtering). */
  resetKey?: string;
  autoplayMs?: number;
  light?: boolean;
  /** Show the "n / total" text when there are too many slides for dots. */
  showCount?: boolean;
};

/** Scroll-snap carousel with arrows, dots, keyboard and optional coverflow. */
export function Carousel({ children, label, coverflow = false, onIndex, resetKey, autoplayMs = 0, light = false, showCount = true }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  const count = children.length;

  const measure = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const mid = t.scrollLeft + t.clientWidth / 2;
    let best = 0;
    let bestD = Infinity;
    Array.from(t.children).forEach((c, i) => {
      const el = c as HTMLElement;
      const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
      if (coverflow) el.style.setProperty("--f", Math.min(d / (el.offsetWidth * 1.1), 1).toFixed(3));
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    setActive((a) => (a === best ? a : best));
  }, [coverflow]);

  const go = useCallback((i: number, smooth = true) => {
    const t = track.current;
    const el = t?.children[Math.max(0, Math.min(count - 1, i))] as HTMLElement | undefined;
    if (!t || !el) return;
    t.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - t.clientWidth / 2, behavior: smooth ? "smooth" : "instant" });
  }, [count]);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    measure();
    return () => {
      t.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [measure, count]);

  useEffect(() => {
    go(0, false);
  }, [resetKey, go]);

  useEffect(() => onIndex?.(active), [active, onIndex]);

  useEffect(() => {
    if (!autoplayMs || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current) go(active + 1 >= count ? 0 : active + 1);
    }, autoplayMs);
    return () => clearInterval(id);
  }, [autoplayMs, active, count, go]);

  const arrow = `grid size-11 place-items-center rounded-pill border transition-colors disabled:opacity-30 ${light ? "border-white/30 text-white hover:bg-white/10" : "border-line-strong text-ink hover:bg-ink hover:text-bg"}`;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocusCapture={() => (paused.current = true)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      <div
        ref={track}
        tabIndex={0}
        className={`car-track gap-4 py-3 sm:gap-6 ${coverflow ? "coverflow" : ""}`}
        style={{ paddingInline: coverflow ? "calc(50% - min(40vw, 300px))" : "1.25rem", scrollPaddingInline: "1.25rem" }}
      >
        {children}
      </div>
      <div className="mt-4 flex items-center justify-center gap-5">
        <button type="button" className={arrow} aria-label="Previous" disabled={active === 0} onClick={() => go(active - 1)}><Chevron dir="left" /></button>
        <div className="flex max-w-[50%] flex-wrap justify-center gap-1.5" aria-hidden="true">
          {count <= 14 ? children.map((_, i) => (
            <button key={i} type="button" tabIndex={-1} onClick={() => go(i)} className={`h-1.5 rounded-pill transition-all ${i === active ? "bg-accent w-6" : `w-1.5 ${light ? "bg-white/30" : "bg-line-strong"}`}`} />
          )) : showCount ? <span className={`text-sm tabular-nums ${light ? "text-white/70" : "text-subtle"}`}>{active + 1} / {count}</span> : null}
        </div>
        <button type="button" className={arrow} aria-label="Next" disabled={active === count - 1} onClick={() => go(active + 1)}><Chevron dir="right" /></button>
      </div>
    </div>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "left" ? "M12.5 4.5 7 10l5.5 5.5" : "M7.5 4.5 13 10l-5.5 5.5"} />
    </svg>
  );
}
