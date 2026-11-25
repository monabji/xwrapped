# Product

## One line

**Your X, wrapped.** Enter any handle, get a shareable card of your numbers in X's own visual language. Free, no login, about ten seconds.

## Why it can spread

- GitHub Wrapped proved the mechanic: a free, zero-signup, screenshot-shaped identity artifact on public data. It is currently the reference point people compare everything to.
- X has no official per-user year-in-review. The demand is seasonal and obvious every December.
- The card is designed as an image first. X's ranking rewards copy-link shares and replies far above likes; a card people send to one friend is built for that.
- Any-handle lookup is the demo: people generate cards for themselves, their friends, and famous accounts.

## Audience

X-native posters, lurkers, and founders. People who want a flattering, shareable summary of their posting life without connecting an account. Secondary: people who want to look up someone else.

## The promise, and the honest limitation

**Promise:** real numbers, exact profile totals, your best posts, an activity score against real accounts, in a card that looks native to X.

**Limitation:** free public X data cannot reconstruct every post from 2026 for an arbitrary handle. The available data is:

- exact lifetime totals from the profile (followers, following, posts, likes given, media count, account age);
- the ~100 most-liked public posts of all time, with engagement and media;
- ~8 recent posts.

The card therefore shows all-time bests with a "2026 so far" section where 2026 posts exist. Every card carries a footnote: **"Built from your public profile totals and top posts. Not every post is counted."** This is permanent. Do not remove it to make the card look more complete.

If someone demands a true annual recap, the honest answer is: that needs a paid API or the user's own data archive, and both are out of scope for v1.

## The card

Two exports from one stats object:

1. **Portable card** — 4:5 (1080×1350) for X and Instagram feeds, plus 9:16 (1080×1920) for stories.
2. **Story page** — the same numbers, scrolled section by section, with the card as its OG image.

### Contents (in order)

| Section | Data | Notes |
|---|---|---|
| Header | Avatar, display name, handle, verified state | Public profile |
| Headline | Total likes across your top posts | The big number |
| Archetype | One positive label derived from the numbers | Light humour |
| Activity score | 0–100, percentile within follower tier | Against a real reference snapshot; card shows the sample size |
| Top post | Best post text/image and its likes | Ever, not just 2026 |
| Best year | Year with the most likes among top posts | |
| 2026 so far | Best 2026 post and its likes | Omitted if none |
| Posting style | Text / image / video / link ratio | From top posts |
| Obsession | Most-used word across top posts | Stopword-filtered |
| Lifetime | Posts, account age, followers, following | Exact profile totals |

### Voice

Stats first, light humour second. Inspired by the tone of Spotify Wrapped and GitHub Wrapped, not a roast. Positive archetypes only: "The Thread Writer", "The Curator", "The Quote Machine", "The Reply Artist". Never mock appearance, politics, health, relationships, or the person. Mock nothing that could follow someone offline.

### Visual language

X-native chrome, no X logo: black canvas, `#E7E9EA` text, `#71767B` muted, `#1D9BF0` accent, `#2F3336` borders, post layout with reply/repost/like/quote icons, verified tick. System/Inter font, not Chirp (unlicensed). Footer: `xwrapped.io` and "Not affiliated with X Corp."

## Non-goals

- No login, OAuth, or archive upload.
- No public directory, leaderboard, or indexed pages.
- No roasting, callouts, or "worst post" sections.
- No paid tiers, credits, or ads. Tip jar only.
- No true full-year reconstruction in v1.
- No mobile app.

## Success metrics

- Cards generated (unique handles).
- Handles looked up that are not the visitor's own (the "look up someone" loop).
- Replies and quote posts containing a card.
- Referred visits to `xwrapped.io`.
- Followers gained by the builder account.

Kill criteria after 72 hours: fewer than 200 cards generated and fewer than 5k impressions on the launch posts.

## Competitive note

GitHub Wrapped (git-wrapped.com) is the model, not the competitor. An "X Wrapped" lead-gen tool from Gott Creators was live as of the prior research (3 Dec 2026). Differentiation is the X-native card, the real activity score, the no-roast positive voice, and speed. There is no moat beyond being first and being good; the clone tax is real.
