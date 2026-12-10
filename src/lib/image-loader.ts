import manifest from "@/content/image-manifest.json";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Entry = { widths: number[] };
const images = manifest as Record<string, Entry>;

/**
 * Custom next/image loader for the static export. `src` is the logical image
 * name (e.g. "homes-01"); we return the smallest pre-generated WebP that is at
 * least `width` wide (or the largest available), so the browser's srcset picks
 * from files that really exist.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const widths = images[src]?.widths ?? [];
  const best = widths.find((w) => w >= width) ?? widths[widths.length - 1];
  return `${basePath}/images/${src}-${best}.webp`;
}
