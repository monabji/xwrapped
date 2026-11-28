# AGENTS.md

Context for coding agents working on **X Wrapped** (`xwrapped.io`).

## What this is

A free web tool: enter any public X handle, get a shareable year-in-review card in X's visual language. No login, no OAuth, no archive upload, no paywall. Built in the spirit of GitHub Wrapped (git-wrapped.com), not as a clone of it.

## Read first

1. [docs/PRODUCT.md](docs/PRODUCT.md) — the artifact, the voice, the honest data limitation.
2. [docs/DECISIONS.md](docs/DECISIONS.md) — settled decisions. Do not silently reverse one.
3. [docs/TECH.md](docs/TECH.md) — verified endpoints, architecture, scoring, build order.

## Hard constraints

- **$0 recurring.** Do not introduce a paid API, paid database, or paid queue without explicit approval. Vercel free tier + free data endpoints only.
- **Public data only.** Any handle, no auth. Do not add an OAuth flow or a "upload your archive" path to v1.
- **No indexing.** `robots.txt` disallows all search engines; every generated page carries `noindex, nofollow`. Known link-preview crawlers may read `/u/` and `/api/og/` so links unfurl. Share pages are never listed or sitemapped.
- **No roasting.** Stats and light humour only. No appearance, politics, health, relationships, or personal attacks. Archetypes are positive.
- **No X or Spotify logos.** Recreate X's UI chrome (colors, post layout, action icons) without shipping their marks. Include "Not affiliated with X Corp." in the footer.
- **Deterministic copy.** Templates, no LLM per card. Cheap, cacheable, consistent.
- **Honest labels.** The card footnote must say it is built from profile totals and top posts, not every post. Do not claim a complete year.
- **Privacy.** No accounts, no stored personal data beyond cached public stats. Honour removal requests.

## Conventions

- TypeScript, Next.js App Router, Tailwind. Server-side fetching only; never call X from the browser.
- All X requests go through `lib/x/` adapters with timeouts, retries, and graceful fallback.
- Cache aggressively: profile 6h, top posts 24h, card renders 24h.
- Keep the card renderer pure: stats object in, image out. No network calls inside it.
- Any user-visible string lives in `lib/copy/`. Humour is versioned and reviewable.

## Data facts (verified 3 Dec 2026)

See [docs/TECH.md](docs/TECH.md) for the exact probe results. In short: FxTwitter for profile totals, X's public syndication widget for the ~100 most-liked posts, `x.com/<handle>` SSR for ~8 recent posts. Nitter is dead. X's free API tier cannot read timelines. Do not build on the guest-token GraphQL route without a fallback.

## Commands

```bash
npm run dev      # local app
npm run build    # production build + type check
npm test         # unit tests
npm run corpus   # resumable reference-corpus seed (rate-limited upstream)
```
