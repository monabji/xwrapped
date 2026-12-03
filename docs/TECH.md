# Tech

Everything here was probed live on 3 Dec 2026 unless marked otherwise. Endpoints are unofficial and can change; every adapter needs a fallback.

## Data sources

### 1. Profile totals — FxTwitter

```
GET https://api.fxtwitter.com/<handle>
```

Returns JSON with `user.followers`, `following`, `likes`, `media_count`, `tweets`, `name`, `description`, `avatar_url`, `banner_url`, `joined` (where present). Tested with `elonmusk` and `levelsio`; 200, no auth.

Use for: follower/following counts, lifetime post count, lifetime likes given, media count, account age, display name, avatar.

Fallback: parse the profile from `x.com/<handle>` SSR (see below).

### 2. Top posts — syndication widget

```
GET https://syndication.twitter.com/srv/timeline-profile/screen-name/<handle>
```

Returns HTML containing `<script id="__NEXT_DATA__">`. Path: `props.pageProps.timeline.entries[]`. Tested: 99–100 entries for `elonmusk`, `levelsio`, `naval`.

Each entry has `content.tweet` with `created_at`, `favorite_count`, `retweet_count`, `reply_count`, `quote_count`, `lang`, `entities`, `extended_entities.media`, `display_text_range`, and text/note fields. **No** `views_count` or `bookmark_count` (both null).

Sorting is by likes, not chronological, and spans all years. It is a highlights set, not a timeline. No cursor or pagination was present in the payload; do not assume more than ~100.

Use for: top post, best year, likes across top posts, posting style, most-used word, 2026 best post. Not used for the activity score, which samples recent public posts instead.

### 3. Recent posts — x.com SSR

```
GET https://x.com/<handle>   (browser User-Agent)
```

Returns server-rendered HTML containing a Relay payload with ~8 recent tweets (`created_at_ms`, `favorite_count`, `retweet_count`, `reply_count`, media) and profile core fields. Useful as an enrichment, a profile fallback, and the last-resort engagement sample for the activity score; not enough for cadence.

No pagination found. Do not scrape at volume without caching.

### 4. Guest token — available, not used in v1

```
POST https://api.x.com/1.1/guest/activate.json
Authorization: Bearer <public web bearer>
```

Returned a `guest_token` (200) on 3 Dec 2026. But:

- `GET /1.1/statuses/user_timeline.json` returns 404, code 34.
- GraphQL `UserTweets` needs a `queryId` that rotates with X's web bundles; IPs are throttled.
- This path is fragile and can fail during launch. Keep it behind a feature flag with a silent fallback to the highlights set.

### Dead / unusable

- Nitter: `nitter.net` 410, `xcancel.com` 451, `nitter.privacyredirect.com` 403, `nitter.poast.org` no response.
- X API free tier: cannot read timelines (not re-verified today; treat as a constraint, not a fact to test).

## Architecture

Next.js (App Router) + TypeScript + Tailwind. Deploy on Vercel free tier. No database in v1; in-memory LRU plus optional Vercel KV if available.

```
app/
  page.tsx                  handle input
  u/[handle]/page.tsx       story page, noindex, OG = card
  api/stats/[handle]/route.ts   JSON stats (internal)
  api/og/[handle]/route.ts  OG image
  api/card/[handle]/route.ts    4:5 and 9:16 PNG
  robots.ts                 Disallow: /
lib/
  x/profile.ts              FxTwitter + SSR fallback
  x/top-posts.ts            syndication parser
  x/recent.ts               SSR parser (optional)
  stats/compute.ts          stats object
  stats/score.ts            activity score
  copy/templates.ts         archetypes, headlines, jokes
  card/render.tsx           satori/ImageResponse
  corpus/snapshot.json      frozen reference accounts
scripts/
  build-corpus.ts           one-time seed, 300 accounts
```

### Routes

- `/` — one input, recent lookups, example handles.
- `/u/<handle>` — story page. `noindex, nofollow`; `robots.txt` disallows all.
- `/api/card/<handle>?format=4x5|9x16` — PNG, cached.
- `/api/og/<handle>` — 1200×630 OG image.
- `/api/stats/<handle>` — JSON, for debugging and the page.

### Caching and limits

- Profile 6h, top posts 24h, computed stats 6h, rendered images 24h.
- Per-IP limit: 20 cards/hour. Global cap to protect upstream endpoints.
- Never call X from the browser. Server-side only.
- Normalize handles: strip `@`, lowercase, validate `^[A-Za-z0-9_]{1,15}$`.

## Stats object

```ts
type Stats = {
  handle: string;
  name: string;
  avatar: string;
  bio: string;
  verified: boolean;
  protected: boolean;
  followers: number;
  following: number;
  lifetimePosts: number;
  lifetimeLikesGiven: number | null;
  mediaCount: number | null;
  accountCreated: string | null;
  accountAgeDays: number | null;
  topPostsCount: number;
  likesOnTopPosts: number;
  topPost: {
    text: string;
    likes: number;
    date: string;
    url: string;
    media: string | null;
    mediaType: "photo" | "video" | "animated_gif" | null;
    replies: number;
    retweets: number;
    quotes: number;
  } | null;
  bestYear: { year: number; likes: number } | null;
  bestCurrentYear: { text: string; likes: number; date: string; url: string } | null;
  currentYear: number;
  style: { text: number; image: number; video: number; link: number };
  obsession: string | null;
  score: {
    value: number | null;
    percentile: number | null;
    bucket: string;
    label: "scored" | "new" | "quiet" | "unscored";
    sampleSize: number;
    samplePosts: number;
    note?: string;
  };
  archetype: { id: string; name: string; blurb: string };
  coverage: { topPosts: number; recentPosts: number; note: string };
  source: {
    profile: "fxtwitter" | "x-ssr";
    topPosts: "syndication" | "recent" | "none";
    degraded: boolean;
  };
  generatedAt: string;
};
```

## Activity score

Reference corpus: up to 300 accounts sampled across five follower buckets (`<1k`, `1k–10k`, `10k–100k`, `100k–1M`, `1M+`), 60 per bucket, generated from public account lists and frozen in `corpus/snapshot.json`. Each row stores bucket, followers, lifetime posts, account age, and the median likes across its recent public-post sample.

The seed is resumable (`npm run corpus`) and writes after every row. It uses recent profile statuses (with x.com SSR fallback), so it does not depend on the throttled highlights widget. The checked-in starter snapshot may be below the 300-account target; expand it with the script. A tier needs at least 12 real rows before it is scored; the card and story page display the actual sample size. Never pad a thin tier with synthetic rows.

Score components, z-scored **within bucket**:

1. Output — lifetime posts per year (40%).
2. Impact — median likes across the recent-post sample (40%).
3. Reach — log10(followers) (20%).

Map the weighted z-score through a logistic to 0–100 and compute the percentile within the bucket. Display: `78/100 · more active than 91% of similar-sized accounts`. Round to whole numbers; never show a percentile without the bucket context.

Guardrails: accounts younger than 30 days are labelled "new" instead of scored. Accounts with fewer than 5 top posts are labelled "quiet" instead of scored.

## Card spec

- Formats: 1080×1350 (4:5) and 1080×1920 (9:16). PNG.
- Palette: `#000000` background, `#E7E9EA` text, `#71767B` muted, `#1D9BF0` accent, `#2F3336` borders.
- Layout: X post chrome (avatar, name, handle, verified tick, text block, action row) stacked with stat rows.
- Icons: reply, repost, like, quote, drawn as inline SVG. Do not render a fake view count.
- Footer: `xwrapped.io` · "Built from public profile totals and top posts. Not every post is counted." · "Not affiliated with X Corp."
- No X or Spotify logo. No Chirp font.
- Card renderer is pure: takes `Stats`, returns an image. No fetching inside.

## Build order (target: same day)

1. Scaffold Next.js + Tailwind; add `robots.ts` disallowing all.
2. `lib/x/*` adapters with timeouts, retries, and fallbacks.
3. Stats computation and the deterministic copy templates.
4. Card renderer (both formats) and OG route.
5. Story page with download buttons and the footnote.
6. Corpus script and snapshot; wire the score.
7. Deploy; verify unfurl on X and WhatsApp; test 20 real handles.
8. Launch per [LAUNCH.md](LAUNCH.md).

## Risks

| Risk | Mitigation |
|---|---|
| Syndication widget changes or blocks | Profile + recent-post fallback; cache; degrade to a smaller card |
| FxTwitter down | Parse x.com SSR profile; cache last known values |
| Trademark complaint | No logos, disclaimer, rename-ready domain |
| Upstream rate limiting at viral scale | Aggressive cache, global cap, queue-free read path |
| Someone claims a card is defamatory | No roasting; positive stats only; removal link |
| High-follower handle lookup is slow | Pre-warm popular handles; stream the page shell |
