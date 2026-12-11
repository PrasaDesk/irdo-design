import { sendGAEvent } from "@next/third-parties/google";

/** True only when a GA4 measurement ID was provided at build time. */
export const analyticsOn = Boolean(process.env.NEXT_PUBLIC_GA_ID);

/** Send a GA4 event. A no-op without an ID, so local dev and previews send nothing. Never pass personal data. */
export function track(name: string, params: Record<string, string | number | boolean> = {}) {
  if (!analyticsOn || typeof window === "undefined") return;
  sendGAEvent("event", name, params);
}
