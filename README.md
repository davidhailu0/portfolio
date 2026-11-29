# Dawit Hailu — portfolio

An immersive, dark-first portfolio for a full-stack engineer working on AI
agents, payments and workflow automation. Built with Next.js App Router,
TypeScript strict, Tailwind CSS v4 and shadcn/ui, with a WebGL hero, a
scroll-scrubbed case-study reel, a command palette and English/Amharic routing.

The résumé in this repo (`Dawit Hailu – AI Automation Engineer Resume.pdf`) is the
source of truth for experience, projects and contact details. All copy is held
in typed, Zod-validated content modules; components only render it.

## Stack

- Next.js 16 (App Router, React Server Components) + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui primitives (Radix), `next-themes`
- CSS scroll-driven reveals; GSAP + ScrollTrigger for the pinned story, Lenis
- three.js + React Three Fiber for the hero shader; `detect-gpu` for tiering
- `next-intl` for locale-aware routing (English + Amharic)
- MDX case studies via `next-mdx-remote` with Zod-validated frontmatter
- React Hook Form + Zod, Resend server action, in-memory rate limit + honeypot
- next/og images, sitemap, robots, JSON-LD (Person + CreativeWork)
- Vitest, Playwright + axe, Lighthouse CI config, Husky + lint-staged

## Quick start

Requirements: Node 22+, pnpm 10+ (or npm), ffmpeg only if you regenerate media.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000 — the proxy redirects to `/en`. The Amharic site is at
`/am`.

If pnpm is unavailable, `npm install` and `npm run dev` work identically.

### Environment

| Variable                                     | Required             | Purpose                                                                                         |
| -------------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                       | production           | Canonical origin for metadata/sitemap.                                                          |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`               | optional             | Enables the Plausible script.                                                                   |
| `RESEND_API_KEY`                             | optional             | Contact form delivery. Without it the form reports “not configured” and shows the direct email. |
| `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL`    | optional             | Contact routing and verified sender.                                                            |
| `MEDIA_PROVIDER`                             | optional             | `mock` (default), `open`, `higgsfield`. Build-time only.                                        |
| `HF_CREDENTIALS`                             | for Higgsfield       | `key-id:key-secret`, server-side only.                                                          |
| `MEDIA_SOURCE_BASE_URL`                      | for remote providers | Public base URL serving `assets/media-source/*`.                                                |
| `OPEN_MEDIA_ENDPOINT` / `OPEN_MEDIA_API_KEY` | for self-hosted      | HTTP endpoint contract described below.                                                         |

Secrets are only read in server code (`scripts/`, `app/actions/`, provider
adapters). Never prefix provider credentials with `NEXT_PUBLIC_`.

## Scripts

```bash
pnpm dev            # dev server
pnpm build          # production build (standalone output)
pnpm start          # serve the build
pnpm lint           # ESLint
pnpm typecheck      # tsc --noEmit
pnpm test           # content + media integrity tests
pnpm test:e2e       # Playwright + axe (needs browsers installed)
pnpm assets:generate --dry-run
pnpm format
```

Lighthouse CI config lives in `lighthouserc.cjs`:

```bash
npx @lhci/cli autorun
```

## Project structure

```
app/[locale]/            locale root layout, home, case studies, OG images, 404
components/sections/     hero, about, story, work, skills, experience, contact
components/three/        WebGL hero scene (lazy, ssr:false)
components/ui/           shadcn-style primitives
content/                 typed profile/projects/work/media manifest + MDX
i18n/                    routing, request config, navigation helpers
lib/                     site config, SEO, media provider adapters, utils
hooks/                   reduced-motion hook
messages/                en.json + am.json UI catalogs
public/media/            committed posters and MP4/WebM loops
scripts/generate-media.ts
docs/media-licenses.md
```

## Editing content

- **Profile, links, stats:** `content/profile.ts`
- **Projects:** metadata in `content/projects.ts`; narrative in
  `content/projects/<slug>.mdx`
- **Experience, skills, education, certifications:** `content/work.ts`
- **UI copy:** `messages/en.json` and `messages/am.json` (matching keys)
- **Design tokens:** `app/globals.css` (`@theme`) and `lib/motion.ts`
- **Media prompts:** `content/media-manifest.ts`

All content modules call `schema.parse(...)` at import time, so invalid copy fails
the build instead of shipping.

### Add a project

1. Add an entry to `content/projects.ts` with a unique slug, stack, links
   (nullable), accent and media paths.
2. Add `content/projects/<slug>.mdx` with `title`, `summary`, `order`
   frontmatter and body sections.
3. Add manifest assets if you are generating new visuals, run
   `pnpm assets:generate`, and point `media` at the new files.
4. Case-study pages and static params are generated automatically from
   `projects`. Sitemap and next/previous links update too.

### Add a language

1. Add the locale to `i18n/routing.ts` and `content/schema.ts`'s `localeSchema`.
2. Add `messages/<locale>.json` with the same keys.
3. Export it in the root layout's `generateStaticParams` (already derived from
   `routing.locales`) and add alternates in `app/sitemap.ts`.
4. Add the locale to the sitemap/metadata `languages` maps and, if needed, a font
   with the right subset in `app/[locale]/layout.tsx`.

## Media pipeline

The site ships with committed mock assets and runs with zero keys:

```bash
pnpm assets:generate                    # mock, skips unchanged assets via content/media.lock.json
pnpm assets:generate --only hero-loop
pnpm assets:generate --dry-run --provider higgsfield   # cost estimate, no request
pnpm assets:generate --yes --provider higgsfield       # only after explicit approval
```

The current manifest estimate is **$2.38** for the six assets (hero, four project
loops, one atmosphere still). Real generation was **not** run; it requires
`HF_CREDENTIALS`, a publicly reachable `MEDIA_SOURCE_BASE_URL`, and the `--yes`
flag after you approve the estimate. The script refuses to spend without it.

Providers implement `submit` / `poll` / `download` in `lib/media/`:

- `higgsfield` — official API (`https://api.higgsfield.ai`,
  `Authorization: Key id:secret`, async `/requests/{id}/status`). Model IDs and
  prompts come from the manifest.
- `open` — configurable HTTP contract for a self-hosted ComfyUI wrapper or
  open-higgsfield fork:
  `POST {endpoint}` → `{ request_id }`;
  `GET {endpoint}/requests/{id}/status` → `{ status, video_url | image_url }`.
- `mock` — resolves bundled stills, then the script animates and transcodes them
  locally. This is how every committed asset in `public/media/` was produced.

Outputs: H.264 MP4, WebM/VP9, all-intra scrub clip for the pinned story, WebP +
AVIF posters. The script logs file sizes against budgets (hero ≤3 MB, loops
≤1.5 MB) and records hashes in `content/media.lock.json`. Commit the generated
files and the lockfile.

The hero chooses `/media/hero-loop-mobile.mp4` below 768px. WebGL only initialises
on tier-2+ GPUs with WebGL support and no reduced-motion preference; everyone
else gets the poster. Project loops load on hover/focus (and in view on touch)
and pause when offscreen.

See `docs/media-licenses.md` for model, tool and font terms. Not affiliated with
Higgsfield AI.

## Contact form

`app/actions/contact.ts` validates with the shared Zod schema, checks a honeypot,
rate-limits per IP in memory (5 messages / 10 minutes), then sends through Resend.
The in-memory limiter is per server instance; for a multi-instance deployment,
move it to Redis or a platform WAF.

## SEO & analytics

- Locale-aware Metadata API with canonical + hreflang alternates
- Dynamic OG images at `/[locale]/opengraph-image` and per project
- `sitemap.xml`, `robots.txt`, Person JSON-LD on every page, CreativeWork JSON-LD
  on case studies
- Optional Plausible via `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`

## Deployment

### Vercel

Import the repo, set the environment variables, and use the default build
(`pnpm build`). `output: 'standalone'` is compatible with Vercel.

### Dokploy / Docker

```bash
docker build -t dawit-portfolio .
docker run --rm -p 3000:3000 --env-file .env.production dawit-portfolio
```

The Dockerfile is multi-stage (deps → build → standalone runner), runs as a
non-root user and exposes port 3000. In Dokploy: create an application from the
repo, choose Dockerfile, set the env vars, map container port `3000`, and add a
health check on `/en`.

## Accessibility & motion

- Semantic landmarks, skip link, visible focus rings, labelled controls
- `prefers-reduced-motion` disables Lenis, the scroll pin, the cursor, the
  typewriter and all CSS animation; posters replace video
- Desktop-only cursor effect; native cursor remains visible
- Command palette is keyboard-navigable (arrows, Enter, Escape)
- Videos are muted/playsinline, lazy, and paused offscreen or when hidden

## Known trade-offs

- The CSP is baseline, not nonce-based: Next's inline bootstrap scripts require
  `'unsafe-inline'` in `script-src`. A nonce proxy is the next hardening step.
- Resume content is English; the Amharic catalog covers the UI chrome and
  section copy. Case-study MDX is currently English-only.
- Project links and screenshots are intentionally absent from the résumé. The
  cards and case studies mark visuals as AI-assisted placeholders and explain
  that repositories/demos are private.
- `motion` was removed in favour of CSS `animation-timeline: view()` reveals and
  a small requestAnimationFrame cursor. The reveal ran before hydration and was
  the largest contributor to LCP; the CSS version paints with the first frame.
  GSAP/Lenis now initialise on first scroll or key press, not at page load.

## Verification

Measured on a production build (`npm run build && npm run start`) with Lighthouse
mobile, simulated throttling:

| Category       | Score |
| -------------- | ----- |
| Performance    | 97    |
| Accessibility  | 100   |
| Best Practices | 96    |
| SEO            | 100   |

LCP 1.0 s, CLS 0, TBT 200 ms, Speed Index 1.0 s. Best Practices is 96 because of
the baseline CSP's `'unsafe-inline'` (see trade-offs above), not a failing audit
category. `npm test` passes 6/6 and Playwright + axe passes 8/8 across desktop
and mobile, dark and light themes.
