"use client";

import { useEffect } from "react";
import { analyticsOn, track } from "@/lib/analytics";

const label = (el: Element) => (el.getAttribute("aria-label") ?? el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 60);

/**
 * Site-wide behaviour tracking, using delegated listeners so components stay free of analytics code:
 * which sections people reach, which links and buttons they use, and where they leave to.
 * GA4 itself already records page views, scroll depth and outbound clicks.
 */
export function Analytics() {
  useEffect(() => {
    if (!analyticsOn) return;

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest("a[href], button[aria-pressed]");
      if (!el) return;

      if (el instanceof HTMLButtonElement) {
        const text = label(el);
        const pressed = el.getAttribute("aria-pressed") === "true";
        // The lantern switch (bulb icon or the big button) versus gallery / video / news filter chips.
        track(/lantern/i.test(text) ? "lantern_switch" : "filter_select", { label: text, pressed });
        return;
      }

      const href = (el as HTMLAnchorElement).getAttribute("href") ?? "";
      const text = label(el);
      if (href.startsWith("#")) {
        track("section_link", { target: href.slice(1) || "top", link_text: text });
      } else if (href.startsWith("mailto:") || href.startsWith("tel:")) {
        track("contact_click", { method: href.startsWith("mailto:") ? "email" : "phone" });
      } else if (/^https?:/.test(href)) {
        const host = new URL(href).hostname.replace(/^www\./, "");
        const inVideos = !!el.closest("#videos");
        track(inVideos ? "video_open" : "outbound_link", { host, link_text: text });
      }
    };

    // Which sections actually come into view (once each per visit).
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          const id = en.target.id;
          if (en.isIntersecting && !seen.has(id)) {
            seen.add(id);
            track("section_view", { section: id });
          }
        }
      },
      { threshold: 0.35 },
    );
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      io.disconnect();
    };
  }, []);

  return null;
}
