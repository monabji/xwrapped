import Link from "next/link";
import type { Stats } from "@/lib/types";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { ScoreGauge } from "@/components/ScoreGauge";
import { StoryPost } from "@/components/StoryPost";
import { ShareActions } from "@/components/ShareActions";
import { ExampleLinks } from "@/components/ExampleLinks";
import { Verified, ArrowDown, Info, Sparkle } from "@/components/icons";
import { FOOTNOTE, SITE } from "@/lib/copy/site";
import { coverageLine, scoreLine, storyLine } from "@/lib/copy/templates";
import {
  formatAge,
  formatCompact,
  formatDate,
  formatHeadline,
  formatNumber,
  formatPercent,
} from "@/lib/format";

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-bold tracking-[0.16em] text-accent">{index}</span>
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
        {children}
      </span>
      <span className="h-px flex-1 bg-line/80" />
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-[#070707] p-4">
      <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">{label}</div>
      <div className="mt-1.5 text-xl font-extrabold tabular tracking-tight sm:text-2xl">{value}</div>
    </div>
  );
}

function LifetimeTile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-2xl border border-line bg-[#070707] p-4 sm:p-5">
      <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted">{label}</div>
      <div className="mt-1.5 text-2xl font-black tracking-tight tabular sm:text-3xl">{value}</div>
      {note ? <div className="mt-1 text-[10px] text-muted/80">{note}</div> : null}
    </div>
  );
}

export function StoryPage({ stats }: { stats: Stats }) {
  const {
    handle,
    name,
    verified,
    likesOnTopPosts,
    topPostsCount,
    score,
    bestYear,
    bestCurrentYear,
    currentYear,
    style,
    obsession,
  } = stats;

  const headlineValue = topPostsCount > 0 ? likesOnTopPosts : stats.followers;
  const limited = topPostsCount < 5 || stats.source.topPosts !== "syndication";
  const headlineLabel = topPostsCount > 0 ? (limited ? "likes on public posts" : "likes on top posts") : "followers";
  const shareText =
    topPostsCount > 0
      ? `@${handle}'s X Wrapped: ${formatHeadline(likesOnTopPosts)} likes on ${limited ? "public posts" : "top posts"}${score.value !== null ? `, ${score.value}/100 activity` : ""}.`
      : `@${handle}'s X Wrapped: ${formatHeadline(stats.followers)} followers.`;
  const pageUrl = `${SITE.url}/u/${handle}`;
  const cardVersion = stats.generatedAt;

  const styleRows = [
    { label: "Text", value: style.text, color: "bg-muted" },
    { label: "Image", value: style.image, color: "bg-accent" },
    { label: "Video", value: style.video, color: "bg-[#7856FF]" },
    { label: "Link", value: style.link, color: "bg-[#00BA7C]" },
  ];

  return (
    <main className="min-h-screen bg-black">
      <SiteHeader mode="story" handle={handle} />
      <ScrollProgress />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="pointer-events-none absolute inset-0 grid-lines radial-fade opacity-60" aria-hidden="true" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[460px] w-[460px] -translate-x-1/2 glow-accent blur-3xl" aria-hidden="true" />

        <div className="container-narrow relative flex flex-col items-center py-16 text-center sm:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            X Wrapped · {currentYear}
          </div>

          <div className="relative mt-8">
            <div className="absolute -inset-4 rounded-full bg-accent/15 blur-2xl" aria-hidden="true" />
            <ProfileAvatar src={stats.avatar} name={name} size={112} className="relative ring-2 ring-line" />
          </div>

          <h1 className="mt-6 text-balance text-4xl font-black tracking-[-0.05em] sm:text-6xl">
            {name}
          </h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted">
            <span>@{handle}</span>
            {verified ? <Verified size={15} /> : null}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted">
            <span>{topPostsCount > 0 ? `${formatCompact(likesOnTopPosts)} likes on ${limited ? "public posts" : "top posts"}` : `${formatNumber(stats.followers)} followers`}</span>
            <span className="text-line">•</span>
            <span>{formatNumber(stats.followers)} followers</span>
            <span className="text-line">•</span>
            <span>{stats.accountCreated ? `Joined ${formatDate(stats.accountCreated)}` : "Public account"}</span>
          </div>

          <div className="mt-10 flex flex-col items-center gap-2 text-muted/70">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Scroll for the year</span>
            <ArrowDown size={16} className="animate-bounce" />
          </div>
        </div>
      </section>

      {/* 01 Headline */}
      <section className="border-b border-line/50">
        <div className="container-narrow py-14 sm:py-20">
          <div className="reveal">
            <SectionLabel index="01">The headline</SectionLabel>

            {topPostsCount > 0 ? (
              <>
                <div className="mt-8 flex items-end gap-3">
                  <span className="text-[76px] font-black leading-[0.85] tracking-[-0.07em] sm:text-[110px]">
                    {formatCompact(headlineValue)}
                  </span>
                  <span className="mb-2 text-sm font-medium text-muted sm:mb-4 sm:text-base">
                    {headlineLabel}
                  </span>
                </div>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ink/80 sm:text-lg">
                  {limited
                    ? "across the public posts we could read."
                    : "across your most-liked public posts, all time."}
                </p>
                {limited ? (
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#FFD400]/30 bg-[#FFD400]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#FFD400]">
                    Limited public data
                  </p>
                ) : null}
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <MiniStat label="Exact likes" value={formatNumber(likesOnTopPosts)} />
                  <MiniStat label={limited ? "Public posts read" : "Top posts read"} value={formatNumber(topPostsCount)} />
                </div>
              </>
            ) : (
              <>
                <div className="mt-8 flex items-end gap-3">
                  <span className="text-[76px] font-black leading-[0.85] tracking-[-0.07em] sm:text-[110px]">
                    {formatCompact(stats.followers)}
                  </span>
                  <span className="mb-2 text-sm font-medium text-muted sm:mb-4 sm:text-base">
                    followers
                  </span>
                </div>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ink/80 sm:text-lg">
                  The highlights set came back empty, so the card leads with the
                  one exact number we do have.
                </p>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <MiniStat label="Exact followers" value={formatNumber(stats.followers)} />
                  <MiniStat label="Lifetime posts" value={formatNumber(stats.lifetimePosts)} />
                </div>
              </>
            )}

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted">
              <Info size={14} className="mt-0.5 shrink-0" />
              {limited ? stats.coverage.note : coverageLine(topPostsCount)}
            </p>
          </div>
        </div>
      </section>

      {/* 02 Archetype */}
      <section className="relative overflow-hidden border-b border-line/50">
        <div className="pointer-events-none absolute -right-24 top-4 h-[340px] w-[340px] glow-violet blur-3xl" aria-hidden="true" />
        <div className="container-narrow relative py-14 sm:py-20">
          <div className="reveal">
            <SectionLabel index="02">Your posting personality</SectionLabel>
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
              <Sparkle size={13} />
              Positive archetype
            </div>
            <h2 className="mt-4 text-balance text-5xl font-black leading-[0.95] tracking-[-0.055em] text-accent sm:text-7xl">
              {stats.archetype.name}
            </h2>
            <p className="mt-5 text-pretty text-xl font-medium leading-snug text-ink/90 sm:text-2xl">
              {storyLine(stats.archetype.id)}
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              {stats.archetype.blurb}
            </p>
            <p className="mt-6 text-[11px] leading-relaxed text-muted/60">
              Derived deterministically from your posting mix, cadence, and
              engagement. No roasting, no personal attacks.
            </p>
          </div>
        </div>
      </section>

      {/* 03 Score */}
      <section className="border-b border-line/50">
        <div className="container-narrow py-14 sm:py-20">
          <div className="reveal">
            <SectionLabel index="03">Activity score</SectionLabel>

            <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:gap-10">
              <ScoreGauge score={score} />
              <div className="flex-1 text-center sm:text-left">
                {score.value !== null ? (
                  <>
                    <div className="text-5xl font-black leading-none tracking-[-0.05em] sm:text-6xl">
                      {score.value}
                      <span className="ml-1 text-xl font-semibold tracking-normal text-muted">/100</span>
                    </div>
                    <p className="mt-3 text-base font-medium text-ink/90">
                      More active than{" "}
                      <span className="font-bold text-accent">{score.percentile}%</span> of
                      similar-sized accounts
                    </p>
                    <p className="mt-1.5 text-xs text-muted">
                      Compared within the {score.bucket} follower tier ·{" "}
                      {score.sampleSize} reference accounts · {score.samplePosts} posts sampled
                    </p>
                  </>
                ) : (
                  <>
                    <div className="text-4xl font-black leading-none tracking-[-0.04em] sm:text-5xl">
                      {score.label === "new" ? "Too new to rank" : score.label === "quiet" ? "A quiet highlights set" : "Not ranked yet"}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{score.note}</p>
                  </>
                )}
                <div className="mt-5 rounded-2xl border border-line bg-[#070707] p-4 text-sm leading-relaxed text-ink/80">
                  {scoreLine(score)}
                </div>
              </div>
            </div>

            {score.value !== null ? (
              <div className="mt-8">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                  <span>0</span>
                  <span>Percentile</span>
                  <span>100</span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-line">
                  <div
                    className="score-fill h-full rounded-full bg-gradient-to-r from-accent to-[#6EC6FF]"
                    style={{ width: `${score.percentile}%` }}
                  />
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-muted/70">
                  Composite of lifetime output (40%), median likes across recent
                  public posts (40%), and reach (20%), z-scored inside your follower bucket.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* 04 Top post */}
      <section className="border-b border-line/50">
        <div className="container-narrow py-14 sm:py-20">
          <div className="reveal">
            <SectionLabel index="04">{limited ? "Your top public post" : "Your #1 post of all time"}</SectionLabel>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
              {limited
                ? "The most-liked post among the public posts we could read."
                : "The single most-liked public post we could see. Ever, not just this year."}
            </p>
            <div className="mt-6">
              <StoryPost stats={stats} />
            </div>
          </div>
        </div>
      </section>

      {/* 05 Years */}
      <section className="border-b border-line/50">
        <div className="container-narrow py-14 sm:py-20">
          <div className="reveal">
            <SectionLabel index="05">Your years</SectionLabel>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-3xl border border-line bg-[#070707] p-6 sm:p-7">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 glow-accent blur-2xl" aria-hidden="true" />
                <div className="relative">
                  <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
                    Best year
                  </div>
                  <div className="mt-3 text-6xl font-black leading-none tracking-[-0.06em]">
                    {bestYear?.year ?? "—"}
                  </div>
                  <div className="mt-2 text-sm text-muted">
                    {bestYear ? `${formatCompact(bestYear.likes)} likes on ${limited ? "public posts" : "top posts"}` : "No dated posts available"}
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-muted/70">
                    Measured by likes across the dated public posts in this card.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-line bg-[#070707] p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
                    {currentYear} so far
                  </div>
                  <span className="rounded-full border border-line px-2 py-0.5 text-[9px] text-muted">
                    Partial
                  </span>
                </div>
                {bestCurrentYear ? (
                  <>
                    <div className="mt-3 text-4xl font-black leading-none tracking-[-0.05em]">
                      {formatCompact(bestCurrentYear.likes)}
                      <span className="ml-1.5 text-sm font-medium tracking-normal text-muted">likes</span>
                    </div>
                    <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink/80">
                      “{bestCurrentYear.text}”
                    </p>
                    <div className="mt-4 flex items-center justify-between text-[11px] text-muted">
                      <span>{formatDate(bestCurrentYear.date)}</span>
                      <a
                        href={bestCurrentYear.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-semibold text-accent hover:opacity-80"
                      >
                        View post
                      </a>
                    </div>
                  </>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    No public {currentYear} post appeared in the highlights set
                    yet. This section appears as soon as one does.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Style */}
      <section className="border-b border-line/50">
        <div className="container-narrow py-14 sm:py-20">
          <div className="reveal">
            <SectionLabel index="06">How you post</SectionLabel>

            <div className="mt-8 flex h-4 w-full overflow-hidden rounded-full border border-line">
              {styleRows.map((row) => (
                <div
                  key={row.label}
                  className={`${row.color} h-full`}
                  style={{ width: `${row.value}%` }}
                  aria-hidden="true"
                />
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {styleRows.map((row) => (
                <div key={row.label} className="rounded-2xl border border-line bg-[#070707] p-4">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    <span className={`h-2 w-2 rounded-full ${row.color}`} />
                    {row.label}
                  </div>
                  <div className="mt-2 text-2xl font-black tabular tracking-tight">
                    {formatPercent(row.value)}
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-line">
                    <div className={`${row.color} h-full rounded-full`} style={{ width: `${row.value}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted">
              Share of the public posts in this card by format. Image includes
              photos, video includes moving posts, link means the post carried a URL.
            </p>
          </div>
        </div>
      </section>

      {/* 07 Obsession */}
      <section className="border-b border-line/50">
        <div className="container-narrow py-14 sm:py-20">
          <div className="reveal">
            <SectionLabel index="07">Obsession</SectionLabel>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="text-[52px] font-black leading-none tracking-[-0.055em] text-accent sm:text-[76px]">
                {obsession ? `“${obsession}”` : "—"}
              </div>
              <div className="max-w-xs text-sm leading-relaxed text-muted sm:text-right">
                {obsession
                  ? "The word you used most across the public posts in this card. Stopwords removed, no cherry-picking."
                  : "Not enough repeated words in the public posts we could read to name one honestly."}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 Lifetime */}
      <section className="border-b border-line/50">
        <div className="container-narrow py-14 sm:py-20">
          <div className="reveal">
            <SectionLabel index="08">The receipts</SectionLabel>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
              Exact lifetime totals from your public profile. These are not
              estimates.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <LifetimeTile label="Posts" value={formatNumber(stats.lifetimePosts)} note="Lifetime" />
              <LifetimeTile label="Followers" value={formatNumber(stats.followers)} note="Exact" />
              <LifetimeTile label="Following" value={formatNumber(stats.following)} note="Exact" />
              <LifetimeTile
                label="Media posts"
                value={stats.mediaCount !== null ? formatNumber(stats.mediaCount) : "—"}
                note={stats.mediaCount !== null ? "Lifetime" : "Not public"}
              />
              <LifetimeTile
                label="Likes given"
                value={stats.lifetimeLikesGiven !== null ? formatNumber(stats.lifetimeLikesGiven) : "—"}
                note={stats.lifetimeLikesGiven !== null ? "Lifetime" : "Not public"}
              />
              <LifetimeTile label="Account age" value={formatAge(stats.accountAgeDays)} note={stats.accountCreated ? `Joined ${formatDate(stats.accountCreated)}` : "Unknown"} />
            </div>
          </div>
        </div>
      </section>

      {/* 09 Card */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 glow-accent blur-3xl" aria-hidden="true" />
        <div className="container-narrow relative py-16 sm:py-24">
          <div className="reveal">
            <SectionLabel index="09">Take it with you</SectionLabel>
            <h2 className="mt-6 text-balance text-4xl font-black tracking-[-0.05em] sm:text-5xl">
              Your card is ready.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              1080×1350 for the feed, 1080×1920 for stories. PNG, no watermark.
            </p>

            <div className="mx-auto mt-8 max-w-[390px]">
              <div className="relative">
                <div className="absolute -inset-3 rounded-[28px] bg-accent/10 blur-xl" aria-hidden="true" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/api/card/${handle}?format=4x5&v=${encodeURIComponent(cardVersion)}`}
                  alt={`@${handle}'s X Wrapped card`}
                  width={1080}
                  height={1350}
                  loading="eager"
                  decoding="async"
                  className="relative w-full rounded-2xl border border-line bg-[#070707] shadow-2xl"
                />
              </div>
            </div>

            <div className="mx-auto mt-7 max-w-[420px]">
              <ShareActions handle={handle} url={pageUrl} shareText={shareText} version={cardVersion} />
            </div>

            <div className="mx-auto mt-6 max-w-[420px] rounded-2xl border border-line bg-[#070707] p-4">
              <p className="text-[11px] leading-relaxed text-muted">
                {FOOTNOTE} The card says this too, permanently.
              </p>
            </div>

            <div className="mx-auto mt-8 flex max-w-[420px] flex-col items-center gap-3 text-center">
              <p className="text-xs text-muted">Want to look up someone else?</p>
              <ExampleLinks label="Try" />
              <Link
                href="/"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:opacity-80"
              >
                Make your own card
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-line/60 bg-[#050505]">
        <div className="container-narrow flex flex-col items-center gap-2 py-8 text-center text-[11px] text-muted/70">
          <p>{FOOTNOTE}</p>
          <p>
            Not affiliated with X Corp. ·{" "}
            <a href={SITE.removal} className="underline underline-offset-4 hover:text-accent">
              Remove this card
            </a>
          </p>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
