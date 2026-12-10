# Folio web

The independent product website for [Folio](https://github.com/coderakr/folio), an offline Android PDF reader. All website code, dependencies, and copied assets live in this directory. The adjacent `../folio` Android project is read-only and is not required to run or deploy the website.

## Run locally

Use Node.js 22.14+ (Node.js 24 LTS recommended) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production server:

```sh
npm run build
npm start
```

## Configuration and deployment

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your public HTTPS origin before the production build. This controls canonical URLs, social metadata, robots.txt, and the sitemap. The development default is `http://localhost:3000`; no public domain has been invented.

`GITHUB_TOKEN` is optional and server-only. Public GitHub requests work without it; a token can increase the API rate limit. Do not prefix it with `NEXT_PUBLIC_`.

Deploy as a standard Next.js Node application. The server is needed for hourly regeneration and the cached GitHub API endpoint; do not use a static export. No hosting account or external database is required for local development.

## Included

- Next.js App Router, TypeScript, Tailwind CSS 4, and locally bundled Geist / Space Grotesk fonts.
- A lazy React Three Fiber / Drei scene with a procedural metallic phone, genuine screenshot textures, curved paper, books, folders, bookmarks, particles, cursor parallax, and scroll-driven camera movement.
- A sticky four-stage story driven by GSAP ScrollTrigger, real light/dark screenshot transitions, and Lenis scrolling.
- Six feature illustrations, an interactive color preview, and a seven-screen carousel supporting buttons, keyboard arrows, mouse dragging, and touch swiping.
- Privacy, open-source, APK installation, download, and footer sections.
- Real GitHub stars, forks, contributors where a complete count is available, latest stable version, and APK size. Unknown data displays a dash rather than invented numbers.
- Open Graph / Twitter metadata, generated social image, actual adaptive app icon, SoftwareApplication structured data, robots.txt, and sitemap.

## GitHub and downloads

`src/lib/github-server.ts` fetches the repository, latest stable release, and contributors independently with seven-second timeouts and one-hour Next.js caching. `/api/github` also sends shared-cache headers. Initial data is rendered on the server so download links work without browser JavaScript. A client retry uses the same endpoint if initial data was unavailable.

APK selection prefers a universal APK, otherwise a single architecture-neutral APK. Debug, unsigned, non-APK, empty, unexpected-host, ambiguous, draft, and prerelease downloads are rejected. If a reliable APK cannot be selected, all download buttons point to the project's Releases page. Versions and filenames are never hardcoded.

## Genuine assets

The optimized WebP screenshots in `public/screenshots` were copied from `../folio/screenshots`. The logo and favicon were rendered from Folio's current adaptive-icon XML paths and colors; the older legacy launcher mipmaps were not used.

The repository does not currently include dedicated screenshots of the notes list or all six theme settings. The gallery therefore shows only existing genuine library, folder, reader/annotation-toolbar, continuous-reading, dark-mode, and full-screen images. The six-color preview is explicitly illustrative, not an invented app screenshot. Annotations are described as staying within Folio, consistent with the app's overlay storage.

To refresh assets after the Android repository supplies new ones:

```sh
node scripts/prepare-assets.mjs
```

This script only reads `../folio` and writes to this website's `public` directory.

## Performance and accessibility

3D is dynamically imported when a scene approaches the viewport, with capped pixel ratio. Offscreen and background-tab render loops pause. Mobile widths, reduced-motion preferences, data-saving connections, missing WebGL, context loss, and rendering failures use static phone presentations. The initial server-rendered presentation is also static.

Navigation and content use semantic elements, visible keyboard focus, a skip link, accessible carousel controls, and Escape-to-close mobile navigation. Without JavaScript, the screenshot gallery and section links remain available and the APK installation guide uses native HTML disclosure controls.

## Checks

```sh
npm run typecheck
npm test
npm run build
npm audit
```

The tests cover APK choice, ambiguous/unsafe assets, stable-release filtering, partial API failures, unavailable metrics, and malformed responses. `npm run format` formats the source with Prettier.

Key files:

- `src/components/site.tsx`: page sections and interactive controls.
- `src/components/scene.tsx`: procedural 3D objects and animation.
- `src/components/scene-shell.tsx`: lazy loading, render lifecycle, and fallback UI.
- `src/lib/github.ts`: typed data and pure API normalization / APK selection.
- `src/lib/github-server.ts`: cached server-only GitHub requests.
- `src/app/globals.css`: visual system and responsive layouts.
