/**
 * Image pipeline.
 *
 *   assets-src/images/*.{jpg,png}  ->  public/images/<name>-<width>.webp
 *                                  ->  src/content/image-manifest.json
 *
 * For every source image we emit WebP at several widths (never upscaling) and a
 * ~16px blurred placeholder inlined in the manifest. Components read the
 * manifest for intrinsic width/height (no layout shift) and the blur data URL.
 *
 * Re-runs are incremental: an image is skipped when its source hash is unchanged.
 * Drop a new photo in assets-src/images/ and run `npm run assets:images`.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const SRC = "assets-src/images";
const OUT = "public/images";
const MANIFEST = "src/content/image-manifest.json";
const WIDTHS = [320, 640, 960, 1280, 1920];
const QUALITY = 78;

mkdirSync(OUT, { recursive: true });

const previous = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const manifest = {};
let built = 0;

for (const file of readdirSync(SRC).sort()) {
  const ext = extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;

  const name = basename(file, ext);
  const buf = readFileSync(join(SRC, file));
  const hash = createHash("sha1").update(buf).digest("hex").slice(0, 12);
  const prev = previous[name];

  const sizesExist = prev?.widths?.every((w) => existsSync(join(OUT, `${name}-${w}.webp`)));
  if (prev?.hash === hash && sizesExist) {
    manifest[name] = prev;
    continue;
  }

  const img = sharp(buf).rotate();
  const { width, height } = await img.metadata();
  // Never upscale: keep only widths below the source, plus the source width itself.
  const widths = [...new Set([...WIDTHS.filter((w) => w < width), width])];

  for (const w of widths) {
    await img
      .clone()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(join(OUT, `${name}-${w}.webp`));
  }

  const blur = await img.clone().resize({ width: 16 }).blur(1).webp({ quality: 40 }).toBuffer();

  manifest[name] = {
    hash,
    width,
    height,
    widths,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  built++;
  console.log(`  ${name}: ${width}x${height} -> ${widths.join(", ")}`);
}

// Social share card (1200x630) and favicon, derived from existing sources.
mkdirSync("public", { recursive: true });
// The share card is the IRDO seal centred on white (not a photo), so link previews show the brand.
const seal = await sharp("assets-src/images/brand-irdo-seal.jpg").resize({ height: 460, kernel: "lanczos3" }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#ffffff" } })
  .composite([{ input: seal, gravity: "centre" }])
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile("public/og.jpg");
await sharp("assets-src/images/brand-irdo-seal.jpg").resize(256, 256, { fit: "contain", background: "#ffffff" }).png().toFile("public/favicon.png");

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`images: ${Object.keys(manifest).length} total, ${built} (re)built`);
