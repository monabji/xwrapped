# X Wrapped

A free, no-login stats card for any X account. Type a handle, get a shareable "wrapped" card in X's own visual language.

- **Domain (planned):** `xwrapped.io`
- **Status:** v1 built and running locally. Reference-corpus seeding is resumable; the app ships honestly if a tier is under-filled.
- **Cost target:** $0 recurring, no paid data APIs

## The premise

GitHub Wrapped spread because it was a free, zero-signup, screenshot-shaped identity artifact built on public data. X has no equivalent, and the demand is visible every December. This is that artifact, with one honest difference: free public X data cannot reconstruct a full year of posts for an arbitrary handle. The card is built from exact profile totals plus the ~100 most-liked public posts, and it says so in its footnote.

Read [docs/PRODUCT.md](docs/PRODUCT.md) before changing scope. The limitation is a product decision, not a bug.

## Docs

| File | What it is |
|---|---|
| [docs/PRODUCT.md](docs/PRODUCT.md) | What we are building, for whom, the card contents, non-goals |
| [docs/DECISIONS.md](docs/DECISIONS.md) | The settled design decisions and why |
| [docs/TECH.md](docs/TECH.md) | Verified data sources, architecture, scoring, card spec, build order |
| [docs/LAUNCH.md](docs/LAUNCH.md) | Distribution plan, launch copy, metrics |
| [AGENTS.md](AGENTS.md) | Context for coding agents working in this repo |

## Non-negotiables

1. Free forever. No paywall, no login, no account required. A tip jar is the only monetization.
2. Public data only. Any handle, no OAuth, no archive upload in v1.
3. Nothing indexed. Pages are `noindex, nofollow`; `robots.txt` disallows search engines. Only link-preview crawlers may read `/u/` and `/api/og/` so shared links unfurl.
4. Stats, not roasting. Light humour, positive framing, never appearance, politics, or personal attacks.
5. No X or Spotify logos. X-style chrome is fine.
6. Deterministic copy. No per-card LLM calls.
7. Delete or hide a card on request.

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # 37 unit tests (parsers, scoring, copy, limits)
npm run build        # production build + type check
npm start            # serve the production build
```

No environment variables, database, or credentials are required.

| Route | What it does |
|---|---|
| `/` | Handle input, examples, explainer |
| `/u/<handle>` | Story page, `noindex`, OG image = card |
| `/api/stats/<handle>` | JSON stats (debug / page data) |
| `/api/card/<handle>?format=4x5\|9x16` | 1080-wide PNG; add `&download=1` for an attachment |
| `/api/og/<handle>` | 1200×630 PNG unfurl image |
| `/robots.txt` | Disallow everything |

### Data layer

- `lib/x/profile.ts` — FxTwitter profile totals, with the logged-out `x.com/<handle>` Relay payload as fallback.
- `lib/x/top-posts.ts` — X's public syndication highlights set (up to ~100 most-liked public posts).
- `lib/x/recent.ts` — ~8 recent posts from SSR, used only when the highlights set is unavailable; the card is then labelled **limited public data**.
- `lib/stats/compute.ts` — pure stats object (likes, best year, current-year best, style, obsession, archetype).
- `lib/card/render.tsx` — pure `Stats` → PNG renderer using bundled Inter. No network access inside.
- `lib/stats/score.ts` — z-scored activity score within follower tier; engagement is median likes on a recent public-post sample.

### Reference corpus

`corpus/snapshot.json` is a frozen sample of real public accounts. The checked-in v1 snapshot has 100+ accounts with at least 12 in every follower tier; the resumable script can expand it toward 60 per tier:

```bash
npm run corpus                 # target 60 accounts per follower tier
CORPUS_TARGET=10 npm run corpus # smaller smoke run
```

The script writes after every row and resumes from the existing snapshot. Engagement is the median likes across recent public posts, so the score does not depend on the throttled syndication widget. The score UI always shows the sample size for the user's tier, and refuses to rank a tier with fewer than 12 reference rows.

## Caching and limits

- Profile 6h, highlights 24h, computed stats 6h, rendered PNGs 24h (CDN header plus per-instance memory cache).
- 20 card renders per IP per hour; global per-instance brake.
- Server-side fetching only. Never call X from the browser.

## Deploy

The app is a standard Next.js App Router project and deploys to Vercel's free tier with no extra services. No env vars. Fonts are bundled in `assets/fonts` and traced into the image routes.
