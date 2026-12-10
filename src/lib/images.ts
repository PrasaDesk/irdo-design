import manifest from "@/content/image-manifest.json";

export type ImageMeta = { width: number; height: number; widths: number[]; blur: string };

const images = manifest as Record<string, ImageMeta>;

/** Look up generated metadata. Throws at build time if a name has no source image. */
export function getImage(name: string): ImageMeta {
  const meta = images[name];
  if (!meta) throw new Error(`Unknown image "${name}". Add assets-src/images/${name}.jpg and run npm run assets:images.`);
  return meta;
}

export const hasImage = (name: string) => name in images;
