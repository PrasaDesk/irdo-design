"use client";

import { useEffect } from "react";

/**
 * Fades elements marked `data-reveal` in as they scroll into view. Elements
 * inside a `data-reveal-group` are staggered. Without JS (or with reduced
 * motion) everything simply shows: the hiding CSS only applies under `.js`.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    els.forEach((el) => {
      const group = el.closest("[data-reveal-group]");
      if (group && !el.style.getPropertyValue("--rd")) {
        const i = Array.from(group.querySelectorAll("[data-reveal]")).indexOf(el);
        el.style.setProperty("--rd", `${Math.min(i, 8) * 90}ms`);
      }
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
