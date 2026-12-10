# IRDO website: plan and decisions

Goal: turn the one-file design (`design/reference/index.bundle.html`, exported from the Claude canvas) into a fast, SEO-friendly, themeable site that is easy to extend and deploys to GitHub Pages.

## 1. Stack

| Choice | Why |
| --- | --- |
| Next.js 16, App Router, `output: "export"` | Pages are pre-rendered to plain HTML, so crawlers see full content. GitHub Pages only serves static files, so no server features are used. |
| Tailwind CSS v4 | Utility classes, with design tokens in CSS variables (see Theming). |
| TypeScript | Content and component props are type-checked. |
| `sharp` (build-time) | Image optimisation without a runtime server. |

## 2. Folder structure

```
assets-src/images/     source photos (committed)
design/reference/      original design files, for reference only
docs/                  this plan
public/images/         generated WebP (committed output of the optimiser)
scripts/               optimize-images.mjs, fetch-video-thumbs.mjs
src/app/               layout, page, sitemap, robots, 404
src/components/layout  Header, Footer
src/components/sections  one component per page section
src/components/ui/     Img, SectionHeading
src/content/           site.ts (copy), gallery.json, videos.json, image-manifest.json (generated)
src/lib/               image loader and helpers
src/styles/theme.css   design tokens
```

Server components by default. Only the four interactive sections are client components: header menu, lantern switch, gallery, video filter, contact form.

## 3. Theming

Three layers in `src/styles/theme.css`:

1. **Palette** (`--palette-*`): raw brand values. Edit these to re-brand.
2. **Roles** (`--role-*`): meaning, e.g. `ink`, `muted`, `brand`, `accent`, `surface`.
3. **Tailwind tokens** (`@theme`): expose roles as utilities (`bg-accent`, `text-brand`, `rounded-pill`).

Components use only role utilities, never hex values. A `[data-theme="forest"]` block shows how to add a whole alternate theme.

## 4. Images

Rule: no raw photo is ever served. `npm run assets:images` converts each source in `assets-src/images/` into WebP at 320/640/960/1280/1920 (never upscaled), plus a 16px blur placeholder, recorded in `image-manifest.json`.

`Img` (wrapping `next/image` with a custom loader) then gives every image:
- explicit width/height from the manifest, so there is no layout shift;
- a `srcset` and `sizes` so phones download small files;
- blur-up placeholder (disabled for `object-contain` images);
- native `loading="lazy"`, except the hero image, which is preloaded with high priority;
- offscreen sections use `content-visibility: auto` so they are not laid out until needed.

Result: 4.0 MB of generated WebP for 53 images, and a phone downloads only the sizes it needs.

## 5. Video

Videos stay on YouTube (no self-hosting cost, no heavy player on load). Cards show a locally hosted poster frame with a play button; nothing from YouTube loads until the visitor clicks. Posters are fetched once by `npm run assets:thumbs`, cropped to 16:9, and committed, so the build never depends on YouTube. All videos are in the HTML (extra ones are hidden, not removed), and each is described to search engines with `VideoObject` structured data. One video (`_eCif92EM3Q`) has no thumbnail on YouTube and shows a styled placeholder.

## 6. SEO

- Fully pre-rendered HTML, one `<h1>`, ordered headings, landmarks, skip link.
- Title, description, canonical, Open Graph and Twitter tags; 1200x630 share card generated from the hero photo.
- JSON-LD: `Organization`, `WebSite`, `VideoObject` per video.
- `sitemap.xml` and `robots.txt` generated.
- Fonts are self-hosted by `next/font` (no render-blocking request). `lang` attributes on Hindi and Marathi text.

## 7. Responsive behaviour

Mobile first. Container is max 1200px with 20px/32px gutters. Grids collapse: hero and founder stack below `lg`, work cards go 1 to 3 columns, lanterns 1 to 2 to 4. The header becomes a menu button below `lg`. Tap targets are at least 44px.

## 8. Deployment

GitHub Actions: install, typecheck, lint, build, upload `out/`. Pull requests run the build only. A push to `main` also deploys to Pages. The base path (`/irdo-design`) and site URL are injected by environment variables, so the same code works locally, on Pages, and on a custom domain.

## 9. Open items (need content from IRDO)

- Prices (INR and USD), reply-time promise, back-up time confirmation, impact figures and date (all marked in `[brackets]` or noted in copy).
- Final contact-form destination (`NEXT_PUBLIC_FORM_ENDPOINT`).
- Hindi/Marathi versions of the site (footer lists them; not built yet). Next.js static export supports this with route segments when ready.
- Alt text for the 25 gallery photos is the existing caption; a pass for richer descriptions would help accessibility.
