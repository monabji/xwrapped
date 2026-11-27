# Decisions

Settled 3 Dec 2026. Each entry records the call and the reason, so the reasoning survives longer than the memory of the conversation. Reversing one is allowed, but do it deliberately and update this file.

## D1 — Free forever, tip jar only

No paywall, no Pro tier, no credits, no ads. The only monetization is an optional "buy me a coffee" link. A wrapped that charges for the card cannot be the thing people send to a friend; the artifact is the distribution.

**Consequence:** every architecture choice must fit a $0 recurring budget.

## D2 — Public data only, any handle

No OAuth, no archive upload, no login. The user types a handle and sees stats. This is what makes the GitHub Wrapped demo work: you can look up anyone, including famous accounts and your friends.

**Consequence:** the product cannot show impressions, profile visits, or engagement rate. It is a greatest-hits card, not an analytics dashboard.

## D3 — Two artifacts: portable card and story page

The export is a tall image (4:5 and 9:16 variants) designed to be screenshotted and posted. The web page is a scrollable story using the same numbers, with the card as its OG image. The card is primary; the page exists so links unfurl.

## D4 — Stats first, light humour, no roasting

The original roast direction was rejected. The tone is Spotify/GitHub Wrapped: flattering, playful, self-aware. One positive archetype, deterministic jokes, never appearance, politics, health, relationships, or personal attacks.

## D5 — Ship in 24–48 hours

The window is now: Spotify Wrapped landed 2 Dec 2026, GitHub Wrapped is peaking, and clones arrive within days. Ship a crude v1, then improve. No design system, no auth, no database.

## D6 — Name: X Wrapped at `xwrapped.io`

The user prefers the literal name despite the trademark exposure. Spotify has forced renames before (a "Substack Wrapped" became "Substack Recapped"). Mitigation: no Spotify or X logos, "Not affiliated with X Corp." in the footer, and a rename plan ready (`xwrapped.lol` is also unregistered).

Domain check, 3 Dec 2026: `xwrapped.com` is registered but on clientHold (parked); `xwrapped.io`, `xwrapped.lol`, `getxwrapped.com`, and `wrappedonx.com` were unregistered.

## D7 — No indexed pages, but share pages exist

"Nothing indexed" means nothing appears in search and nothing is listed. It does not mean stateless: a page is generated on demand at `/u/<handle>` with `noindex, nofollow` and an OG image, so links unfurl as the card. `robots.txt` disallows everything.

**Consequence:** no SEO traffic. Growth is image-first plus manual posting. Implementation detail: `robots.txt` disallows everything for search engines, but allows known unfurl crawlers (Twitterbot, Facebook, Slack, WhatsApp, etc.) to read `/u/<handle>` and `/api/og/<handle>` so a shared link renders its card. Every generated page is still `noindex, nofollow`.

## D8 — Real reference data for the activity score

The score must compare against real accounts, not a fabricated percentile. A one-time snapshot of up to 300 public accounts, sampled across follower tiers, is frozen as JSON. The score is a composite of lifetime output, engagement per post, and follower tier, percentiled within bucket. Engagement uses a recent public-post sample so every account gets the same measurement; all-time top posts remain the card headline. Expand the corpus to 1,000 later.

**Implementation note:** the public highlights endpoint throttles, so the snapshot is seeded resumably. A tier with fewer than 12 real rows is not scored, and the UI always shows the actual sample size. The 300 target is the goal, not a reason to invent rows or percentiles.

## D9 — Deterministic copy

Templates with combinatorial slots. No LLM per card. It is free, instant, cacheable, and consistent. Revisit only if traffic justifies a cached LLM layer for the headline.

## D10 — X-native chrome, no logo

Black canvas, X's color tokens, post layout, action icons, verified tick. No X logo, no Chirp font. It should read as "an X post" at a glance without shipping someone else's mark.

## D11 — Honest coverage label

Free public data cannot reconstruct 2026 for arbitrary handles. The card says "2026 so far" where applicable, and every card carries the footnote: **"Built from your public profile totals and top posts. Not every post is counted."** This is not removable.

## D12 — $0 data budget

No paid API. Use FxTwitter for profile totals, X's public syndication widget for top posts, and `x.com` SSR for recent posts. Cache every result. Accept that unofficial endpoints can break and keep fallbacks.

## D13 — No seeding, manual distribution

No pre-generated gallery and no public wall of famous cards. Launch is the site plus the builder's own posting. The accepted growth work is 20 hand-posted card replies per day for three days under relevant large accounts.

---

## Deferred

- Domain registration and Vercel account (user handles later).
- Deployment target choice between Vercel and Cloudflare.
- Whether to add the guest-token GraphQL route as an optional enrichment. It works today (guest token issuance verified) but query IDs rotate and IPs throttle; only add behind a silent fallback.
- A permanent "compare two handles" page. Nice second wave, not v1.
- Removal-request workflow (start with an email link in the footer).
