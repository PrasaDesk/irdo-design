/**
 * Video thumbnails.
 *
 * Reads src/content/videos.json and downloads each YouTube poster frame into
 * assets-src/images/video-<id>.jpg, so it flows through the normal image
 * pipeline (WebP, multiple widths, blur placeholder). Thumbnails are committed
 * to git, so CI and visitors never depend on YouTube for them.
 *
 * Only missing thumbnails are fetched: `npm run assets:thumbs`.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const videos = JSON.parse(readFileSync("src/content/videos.json", "utf8"));
// Best quality first; maxres does not exist for every video.
const VARIANTS = ["maxresdefault", "sddefault", "hqdefault", "mqdefault"];

let fetched = 0;
let failed = 0;
for (const { id, url } of videos) {
  if (!url.includes("youtu")) continue; // e.g. Google Drive files have no YouTube poster
  const dest = `assets-src/images/video-${id}.jpg`;
  if (existsSync(dest)) continue;

  let ok = false;
  for (const variant of VARIANTS) {
    const res = await fetch(`https://i.ytimg.com/vi/${id}/${variant}.jpg`).catch(() => null);
    // YouTube answers a missing maxres with a 120x90 grey placeholder (tiny body).
    if (res?.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > 4000) {
        // sd/hq/mq posters are 4:3 with black letterbox bars: crop to 16:9.
        const { width, height } = await sharp(buf).metadata();
        const h169 = Math.round((width * 9) / 16);
        const out = height > h169 + 4
          ? await sharp(buf).extract({ left: 0, top: Math.round((height - h169) / 2), width, height: h169 }).jpeg({ quality: 90 }).toBuffer()
          : buf;
        writeFileSync(dest, out);
        console.log(`  ${id}: ${variant} (${Math.round(buf.length / 1024)} KB)`);
        ok = true;
        fetched++;
        break;
      }
    }
  }
  if (!ok) {
    failed++;
    console.warn(`  ${id}: no thumbnail available (a styled placeholder will be shown)`);
  }
}
console.log(`video thumbs: ${fetched} fetched, ${failed} failed`);
