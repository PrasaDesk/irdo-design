# IRDO website

Next.js (App Router, static export) + Tailwind CSS v4, deployed to GitHub Pages.
Design source: `design/reference/` (exported from the Claude design canvas).
Architecture and decisions: [`docs/PLAN.md`](docs/PLAN.md).

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in ./out (also optimises images)
```

Requires Node 20+.

## Where things live

| Path | What |
| --- | --- |
| `src/styles/theme.css` | **All colours, radii, fonts.** Change here to re-theme. |
| `src/content/site.ts` | All page copy. `gallery.json` and `videos.json` hold the photo/video lists. |
| `src/components/sections/` | One file per page section. |
| `src/components/ui/Img.tsx` | The only way images are rendered (srcset, blur, lazy). |
| `assets-src/images/` | **Source photos.** Never served directly. |
| `public/images/` | Generated WebP files. Do not edit by hand. |
| `scripts/` | Image optimiser and video-thumbnail fetcher. |

## Common tasks

**Change the colours.** Edit the `--palette-*` values in `src/styles/theme.css`, or add a `[data-theme="name"]` block and set `data-theme` on `<html>`.

**Add or replace a photo.** Put `name.jpg` in `assets-src/images/`, run `npm run assets:images`, then reference it by `name` (no extension). The build also does this automatically.

**Add a video.** Add an entry to `src/content/videos.json`, run `npm run assets:thumbs` (downloads the poster frame into `assets-src/images/`), then `npm run assets:images`. Commit the new files.

**Fill the placeholders.** Strings in `[square brackets]` (prices, reply time, "confirm") in `src/content/site.ts` still need real values.

**Contact form.** Without configuration the form opens the visitor's email app. To post to a service such as Formspree, set `NEXT_PUBLIC_FORM_ENDPOINT` (see `.env.example`).

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds on every push and pull request, and publishes when `main` changes.

One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Live URL: `https://prasadesk.github.io/irdo-design/`. The workflow sets the base path from the repository name. For a custom domain, remove `NEXT_PUBLIC_BASE_PATH` from the workflow, set `NEXT_PUBLIC_SITE_URL` to the domain and add `public/CNAME`.

## Branches

`develop` is the working branch; merge to `main` to publish.
