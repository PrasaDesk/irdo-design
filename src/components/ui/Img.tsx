import Image from "next/image";
import { getImage } from "@/lib/images";

type Props = {
  /** Logical image name, e.g. "homes-01" (file in assets-src/images). */
  name: string;
  alt: string;
  /** Responsive `sizes` hint: tells the browser which srcset file to download. */
  sizes: string;
  /** Above-the-fold images only: preloads and disables lazy loading. */
  priority?: boolean;
  /** Set false for object-contain images: the blur would show in the letterbox. */
  blur?: boolean;
  className?: string;
  draggable?: boolean;
};

/**
 * Every raster image on the site goes through this component, so each gets:
 * intrinsic width/height (no layout shift), a blurred placeholder, a responsive
 * srcset of pre-built WebP files and native lazy loading (except `priority`).
 */
export function Img({ name, alt, sizes, priority = false, blur = true, className, draggable }: Props) {
  const { width, height, blur: blurDataURL } = getImage(name);
  return (
    <Image
      src={name}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      placeholder={blur ? "blur" : "empty"}
      blurDataURL={blur ? blurDataURL : undefined}
      priority={priority}
      decoding="async"
      className={className}
      draggable={draggable}
    />
  );
}
