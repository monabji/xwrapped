import React from "react";
import { ImageResponse } from "next/og";
import type { CardFormat, Stats } from "@/lib/types";
import { FOOTNOTE, SITE } from "@/lib/copy/site";
import { formatDate, formatHeadline, formatNumber } from "@/lib/format";
import { storyLine } from "@/lib/copy/templates";
import { loadCardFonts } from "@/lib/card/fonts";

export type CardRenderInput = {
  stats: Stats;
  /** Inlined pbs.twimg.com avatar, or null for the initials fallback. */
  avatarData: string | null;
  /** Inlined top-post thumbnail, or null. */
  mediaData: string | null;
};

const COLORS = {
  bg: "#000000",
  text: "#E7E9EA",
  muted: "#71767B",
  accent: "#1D9BF0",
  line: "#2F3336",
  panel: "#0A0A0A",
  like: "#F91880",
  green: "#00BA7C",
  violet: "#7856FF",
};

function truncate(value: string, max: number): string {
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "X";
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}

function Verified({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ marginLeft: 8 }}>
      <circle cx="12" cy="12" r="10" fill={COLORS.accent} />
      <path d="M10.3 16.6 6 12.3l1.5-1.5 2.8 2.8 6.2-6.2 1.5 1.5z" fill="#fff" />
    </svg>
  );
}

function Mark({ size = 44 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        background: COLORS.accent,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontSize: size * 0.56,
        fontWeight: 900,
        letterSpacing: "-0.04em",
      }}
    >
      W
    </div>
  );
}

function Avatar({
  stat,
  data,
  size,
}: {
  stat: Stats;
  data: string | null;
  size: number;
}) {
  if (data) {
    return (
      <img
        src={data}
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          objectFit: "cover",
          border: `2px solid ${COLORS.line}`,
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        background: "#1A1D21",
        border: `2px solid ${COLORS.line}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: COLORS.text,
        fontSize: size * 0.34,
        fontWeight: 800,
      }}
    >
      {initials(stat.name)}
    </div>
  );
}

function ActionIcon({
  kind,
  size = 22,
}: {
  kind: "reply" | "repost" | "like" | "quote";
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: COLORS.muted,
  };

  if (kind === "reply") {
    return (
      <svg {...common}>
        <path d="M4.5 3h15A2.5 2.5 0 0 1 22 5.5v9a2.5 2.5 0 0 1-2.5 2.5H13l-4.7 4.2c-.6.5-1.3.1-1.3-.6V17H4.5A2.5 2.5 0 0 1 2 14.5v-9A2.5 2.5 0 0 1 4.5 3z" />
      </svg>
    );
  }
  if (kind === "repost") {
    return (
      <svg {...common}>
        <path d="M7 4 2.5 8.5l1.4 1.4L6 7.8V16a3 3 0 0 0 3 3h4v-2H9a1 1 0 0 1-1-1V7.8l2.1 2.1 1.4-1.4L7 4zm10 16 4.5-4.5-1.4-1.4-2.1 2.1V8a3 3 0 0 0-3-3h-4v2h4a1 1 0 0 1 1 1v8.2l-2.1-2.1-1.4 1.4L17 20z" />
      </svg>
    );
  }
  if (kind === "quote") {
    return (
      <svg {...common}>
        <path d="M9.5 5C6 5 3 8 3 11.5S5.8 18 9.2 18c.4 0 .8 0 1.2-.1-.8 1.6-2.1 2.8-3.9 3.6l.8 1.9c4.4-1.6 7.2-5.4 7.2-10.4C14.5 8 12.4 5 9.5 5zm10 0C16 5 13 8 13 11.5S15.8 18 19.2 18c.4 0 .8 0 1.2-.1-.8 1.6-2.1 2.8-3.9 3.6l.8 1.9c4.4-1.6 7.2-5.4 7.2-10.4C24.5 8 22.4 5 19.5 5z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={COLORS.like}>
      <path d="M12 21s-8.5-5.3-8.5-11A4.5 4.5 0 0 1 12 6.4 4.5 4.5 0 0 1 20.5 10c0 5.7-8.5 11-8.5 11z" />
    </svg>
  );
}

function StatCell({
  label,
  value,
  sub,
  width,
  tall,
}: {
  label: string;
  value: string;
  sub?: string;
  width: number;
  tall: boolean;
}) {
  return (
    <div
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        border: `1px solid ${COLORS.line}`,
        borderRadius: 20,
        padding: tall ? "18px 22px" : "12px 18px",
        background: COLORS.panel,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: tall ? 16 : 14,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: COLORS.muted,
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: tall ? 30 : 26,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          marginTop: 8,
          color: COLORS.text,
        }}
      >
        {value}
      </div>
      {sub ? (
        <div
          style={{
            display: "flex",
            fontSize: tall ? 17 : 15,
            color: COLORS.muted,
            marginTop: 6,
          }}
        >
          {sub}
        </div>
      ) : null}
    </div>
  );
}

function ScoreBlock({ stats, compact }: { stats: Stats; compact: boolean }) {
  const score = stats.score;
  const scored = score.label === "scored" && score.value !== null;

  return (
    <div style={{ display: "flex", flexDirection: "column", width: compact ? 360 : 320 }}>
      <div
        style={{
          display: "flex",
          fontSize: compact ? 15 : 16,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: COLORS.muted,
          marginBottom: 8,
        }}
      >
        ACTIVITY SCORE
      </div>

      {scored ? (
        <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <div
              style={{
                display: "flex",
                fontSize: 48,
                fontWeight: 800,
                letterSpacing: "-0.05em",
                lineHeight: 0.9,
              }}
            >
              {score.value}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 18,
                color: COLORS.muted,
                marginLeft: 4,
                marginBottom: 4,
              }}
            >
              /100
            </div>
          </div>
          <div
            style={{
              display: "flex",
              width: "100%",
              height: 8,
              borderRadius: 4,
              background: COLORS.line,
              marginTop: 10,
              marginBottom: 8,
            }}
          >
            <div
              style={{
                display: "flex",
                width: `${score.value}%`,
                height: 8,
                borderRadius: 4,
                background: COLORS.accent,
              }}
            />
          </div>
          <div style={{ display: "flex", fontSize: 15, lineHeight: 1.3, color: COLORS.text }}>
            More active than {score.percentile}% of similar-sized accounts
          </div>
          <div style={{ display: "flex", fontSize: 12, color: COLORS.muted, marginTop: 4 }}>
            {score.bucket} tier · {score.sampleSize} reference accounts
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: COLORS.text,
            }}
          >
            {score.label === "new" ? "New here" : score.label === "quiet" ? "Quiet" : "Unscored"}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 17,
              lineHeight: 1.35,
              color: COLORS.muted,
              marginTop: 8,
            }}
          >
            {score.label === "new"
              ? "Under 30 days old, so no ranking yet."
              : score.label === "quiet"
                ? "Fewer than 5 recent posts to rank."
                : truncate(score.note ?? "Not enough public data to rank.", 110)}
          </div>
        </div>
      )}
    </div>
  );
}

function TopPost({
  stats,
  mediaData,
  avatarData,
  tall,
}: {
  stats: Stats;
  mediaData: string | null;
  avatarData: string | null;
  tall: boolean;
}) {
  const post = stats.topPost;
  if (!post) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          border: `1px solid ${COLORS.line}`,
          borderRadius: 24,
          padding: tall ? 28 : 24,
          background: COLORS.panel,
        }}
      >
        <div style={{ display: "flex", fontSize: 24, fontWeight: 700 }}>
          No public top posts
        </div>
        <div style={{ display: "flex", fontSize: 18, color: COLORS.muted, marginTop: 8 }}>
          The highlights set came back empty, so this card shows exact profile totals only.
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        border: `1px solid ${COLORS.line}`,
        borderRadius: 24,
        padding: tall ? 24 : 20,
        background: COLORS.panel,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <Avatar stat={stats} data={avatarData} size={tall ? 48 : 44} />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 12, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", fontSize: tall ? 22 : 21, fontWeight: 700 }}>
              {truncate(stats.name, 28)}
            </div>
            {stats.verified ? <Verified size={tall ? 20 : 18} /> : null}
          </div>
          <div style={{ display: "flex", fontSize: tall ? 18 : 17, color: COLORS.muted }}>
            @{stats.handle}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 16, color: COLORS.muted }}>
          {formatDate(post.date)}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: tall ? 25 : 23,
          lineHeight: 1.42,
          color: COLORS.text,
          marginTop: 12,
          overflow: "hidden",
          maxHeight: mediaData ? (tall ? 110 : 76) : tall ? 190 : 150,
        }}
      >
        {truncate(post.text, mediaData ? (tall ? 170 : 115) : tall ? 320 : 280)}
      </div>

      {mediaData ? (
        <img
          src={mediaData}
          width={tall ? 880 : 900}
          height={tall ? 260 : 160}
          style={{
            width: "100%",
            height: tall ? 260 : 160,
            borderRadius: 16,
            objectFit: "cover",
            marginTop: 12,
            border: `1px solid ${COLORS.line}`,
          }}
        />
      ) : null}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginTop: tall ? 14 : 10,
          paddingTop: 10,
          borderTop: `1px solid ${COLORS.line}`,
        }}
      >
        {[
          { kind: "reply" as const, value: post.replies },
          { kind: "repost" as const, value: post.retweets },
          { kind: "like" as const, value: post.likes },
          { kind: "quote" as const, value: post.quotes },
        ].map((item) => (
          <div
            key={item.kind}
            style={{ display: "flex", alignItems: "center", marginRight: 42 }}
          >
            <ActionIcon kind={item.kind} size={20} />
            <div style={{ display: "flex", fontSize: 17, color: COLORS.muted, marginLeft: 8 }}>
              {formatHeadline(item.value)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Footer({ tall, pad }: { tall: boolean; pad: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: pad,
        right: pad,
        bottom: pad,
        display: "flex",
        flexDirection: "column",
        borderTop: `1px solid ${COLORS.line}`,
        paddingTop: tall ? 20 : 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 210,
          }}
        >
          <div style={{ display: "flex", fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>
            {SITE.domain}
          </div>
          <div style={{ display: "flex", fontSize: 15, color: COLORS.muted, marginTop: 4 }}>
            Your X, wrapped.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flex: 1,
            fontSize: tall ? 16 : 15,
            lineHeight: 1.4,
            color: COLORS.muted,
            paddingRight: 20,
          }}
        >
          {FOOTNOTE}
        </div>
        <div
          style={{
            display: "flex",
            width: 190,
            fontSize: 14,
            color: COLORS.muted,
            justifyContent: "flex-end",
            textAlign: "right",
          }}
        >
          Not affiliated with X Corp.
        </div>
      </div>
    </div>
  );
}

function CardFrame({ stats, format, avatarData, mediaData }: CardRenderInput & { format: CardFormat }) {
  const tall = format === "9x16";
  const width = 1080;
  const height = tall ? 1920 : 1350;
  const pad = tall ? 56 : 48;
  const contentWidth = width - pad * 2;
  const cellWidth = Math.floor((contentWidth - 16) / 2);

  const headline = stats.topPostsCount > 0 ? stats.likesOnTopPosts : stats.followers;
  const limited = stats.topPostsCount < 5 || stats.source.topPosts !== "syndication";
  const headlineLabel =
    stats.topPostsCount > 0
      ? limited
        ? "LIKES ON PUBLIC POSTS"
        : "LIKES ON YOUR TOP POSTS"
      : "FOLLOWERS";
  const headlineSub =
    stats.topPostsCount > 0
      ? limited
        ? `${formatNumber(stats.likesOnTopPosts)} likes across ${formatNumber(
            stats.topPostsCount,
          )} ${stats.topPostsCount === 1 ? "public post" : "public posts"}`
        : `${formatNumber(stats.likesOnTopPosts)} likes across ${formatNumber(
            stats.topPostsCount,
          )} of your most-liked posts`
      : `${formatNumber(stats.followers)} followers · exact profile total`;

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        flexDirection: "column",
        background: COLORS.bg,
        color: COLORS.text,
        fontFamily: "Inter",
        padding: pad,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -240,
          right: -180,
          width: 680,
          height: 680,
          borderRadius: 340,
          background: "rgba(29,155,240,0.13)",
          filter: "blur(80px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -260,
          left: -200,
          width: 560,
          height: 560,
          borderRadius: 280,
          background: "rgba(120,86,255,0.08)",
          filter: "blur(90px)",
        }}
      />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <Mark size={tall ? 46 : 42} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 14 }}>
            <div
              style={{
                display: "flex",
                fontSize: tall ? 20 : 18,
                fontWeight: 800,
                letterSpacing: "0.18em",
              }}
            >
              X WRAPPED
            </div>
            <div style={{ display: "flex", fontSize: 13, color: COLORS.muted, letterSpacing: "0.08em" }}>
              {stats.currentYear} IN REVIEW
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
          <div style={{ display: "flex", fontSize: 17, color: COLORS.muted }}>{SITE.domain}</div>
          {limited ? (
            <div
              style={{
                display: "flex",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#FFD400",
                marginTop: 2,
              }}
            >
              LIMITED PUBLIC DATA
            </div>
          ) : null}
        </div>
      </div>
      {/* Profile */}
      <div style={{ display: "flex", alignItems: "center", marginTop: tall ? 32 : 24 }}>
        <Avatar stat={stats} data={avatarData} size={tall ? 104 : 92} />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 20, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                fontSize: tall ? 40 : 38,
                fontWeight: 800,
                letterSpacing: "-0.03em",
              }}
            >
              {truncate(stats.name, 30)}
            </div>
            {stats.verified ? <Verified size={tall ? 28 : 26} /> : null}
          </div>
          <div style={{ display: "flex", fontSize: tall ? 24 : 22, color: COLORS.muted, marginTop: 2 }}>
            @{stats.handle}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            fontSize: 16,
            color: COLORS.muted,
            lineHeight: 1.4,
          }}
        >
          <div style={{ display: "flex" }}>{stats.accountCreated ? `Joined ${new Date(stats.accountCreated).getUTCFullYear()}` : "Public account"}</div>
          <div style={{ display: "flex" }}>{formatNumber(stats.followers)} followers</div>
        </div>
      </div>

      {/* Headline */}
      <div style={{ display: "flex", flexDirection: "column", marginTop: tall ? 32 : 24 }}>
        <div
          style={{
            display: "flex",
            fontSize: tall ? 18 : 16,
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: COLORS.muted,
          }}
        >
          {headlineLabel}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: tall ? 140 : 108,
            fontWeight: 900,
            letterSpacing: "-0.065em",
            lineHeight: 0.95,
            marginTop: 8,
          }}
        >
          {formatHeadline(headline)}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: tall ? 21 : 19,
            color: COLORS.muted,
            marginTop: 10,
          }}
        >
          {headlineSub}
        </div>
      </div>

      {/* Archetype + score */}
      <div
        style={{
          display: "flex",
          marginTop: tall ? 32 : 24,
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: contentWidth - (tall ? 390 : 360) - 32 }}>
          <div
            style={{
              display: "flex",
              fontSize: tall ? 15 : 14,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: COLORS.muted,
              marginBottom: 10,
            }}
          >
            YOUR POSTING PERSONALITY
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                fontSize: tall ? 42 : 38,
                fontWeight: 800,
                letterSpacing: "-0.035em",
                color: COLORS.accent,
              }}
            >
              {stats.archetype.name}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: tall ? 20 : 18,
              lineHeight: 1.4,
              color: COLORS.text,
              marginTop: 8,
              maxHeight: 78,
              overflow: "hidden",
            }}
          >
            {truncate(stats.archetype.blurb, tall ? 170 : 150)}
          </div>
        </div>
        <ScoreBlock stats={stats} compact={tall} />
      </div>

      {/* Top post */}
      <div style={{ display: "flex", flexDirection: "column", marginTop: tall ? 28 : 22 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: tall ? 16 : 14,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: COLORS.muted,
            }}
          >
              YOUR {limited ? "TOP PUBLIC POST" : "#1 POST OF ALL TIME"}
            </div>
          <div style={{ display: "flex", fontSize: 15, color: COLORS.muted }}>
            {formatNumber(stats.topPost?.likes ?? 0)} likes
          </div>
        </div>
        <TopPost stats={stats} mediaData={mediaData} avatarData={avatarData} tall={tall} />
      </div>

      {/* Stat grid */}
      <div style={{ display: "flex", marginTop: tall ? 28 : 14 }}>
        <StatCell
          label="BEST YEAR"
          value={stats.bestYear ? String(stats.bestYear.year) : "—"}
          sub={stats.bestYear ? `${formatHeadline(stats.bestYear.likes)} likes` : undefined}
          width={cellWidth}
          tall={tall}
        />
        <div style={{ display: "flex", width: 16 }} />
        <StatCell
          label={`${stats.currentYear} SO FAR`}
          value={stats.bestCurrentYear ? `${formatHeadline(stats.bestCurrentYear.likes)} likes` : "—"}
          sub={
            stats.bestCurrentYear
              ? formatDate(stats.bestCurrentYear.date)
              : "No 2026 post in top highlights"
          }
          width={cellWidth}
          tall={tall}
        />
      </div>

      <div style={{ display: "flex", marginTop: 12 }}>
        <div
          style={{
            width: cellWidth,
            display: "flex",
            flexDirection: "column",
            border: `1px solid ${COLORS.line}`,
            borderRadius: 20,
            padding: tall ? "20px 24px" : "16px 20px",
            background: COLORS.panel,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: tall ? 16 : 14,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: COLORS.muted,
            }}
          >
            POSTING STYLE
          </div>
          <div
            style={{
              display: "flex",
              width: "100%",
              height: 10,
              borderRadius: 5,
              overflow: "hidden",
              marginTop: 12,
              marginBottom: 8,
              background: COLORS.line,
            }}
          >
            <div style={{ display: "flex", width: `${stats.style.text}%`, background: COLORS.muted }} />
            <div style={{ display: "flex", width: `${stats.style.image}%`, background: COLORS.accent }} />
            <div style={{ display: "flex", width: `${stats.style.video}%`, background: COLORS.violet }} />
            <div style={{ display: "flex", width: `${stats.style.link}%`, background: COLORS.green }} />
          </div>
          <div style={{ display: "flex", fontSize: tall ? 16 : 14, color: COLORS.text }}>
            {`Text ${stats.style.text}% · Image ${stats.style.image}% · Video ${stats.style.video}% · Link ${stats.style.link}%`}
          </div>
        </div>
        <div style={{ display: "flex", width: 16 }} />
        <StatCell
          label="OBSESSION"
          value={stats.obsession ? `“${stats.obsession}”` : "—"}
          sub={
            stats.obsession
              ? limited
                ? "Most-used word in public posts"
                : "Most-used word in your top posts"
              : "Not enough repeated words"
          }
          width={cellWidth}
          tall={tall}
        />
      </div>

      {tall ? (
        <div style={{ display: "flex", marginTop: 16 }}>
          <StatCell
            label="LIFETIME POSTS"
            value={formatHeadline(stats.lifetimePosts)}
            sub={`${formatNumber(stats.lifetimePosts)} exact`}
            width={Math.floor((contentWidth - 16) / 2)}
            tall
          />
          <div style={{ display: "flex", width: 16 }} />
          <StatCell
            label="ACCOUNT AGE"
            value={
              stats.accountAgeDays
                ? `${(stats.accountAgeDays / 365.25).toFixed(1).replace(/\.0$/, "")} years`
                : "—"
            }
            sub={stats.accountCreated ? `Joined ${formatDate(stats.accountCreated)}` : undefined}
            width={Math.floor((contentWidth - 16) / 2)}
            tall
          />
        </div>
      ) : null}

      {!tall && !mediaData ? (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", marginTop: 16 }}>
            <StatCell
              label="LIFETIME POSTS"
              value={formatHeadline(stats.lifetimePosts)}
              width={cellWidth}
              tall={false}
            />
            <div style={{ display: "flex", width: 16 }} />
            <StatCell
              label="FOLLOWING"
              value={formatHeadline(stats.following)}
              width={cellWidth}
              tall={false}
            />
          </div>
        </div>
      ) : null}

      {tall && !mediaData ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 16,
            border: `1px solid ${COLORS.line}`,
            borderRadius: 20,
            padding: "18px 24px",
            background: COLORS.panel,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: COLORS.muted,
            }}
          >
            THE SHORT VERSION
          </div>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 800, marginTop: 6 }}>
            {storyLine(stats.archetype.id)}
          </div>
        </div>
      ) : null}

      <div
        style={{
          position: "absolute",
          bottom: tall ? 120 : 86,
          right: pad - 8,
          display: "flex",
          fontSize: tall ? 280 : 190,
          fontWeight: 900,
          letterSpacing: "-0.08em",
          lineHeight: 1,
          color: "rgba(231,233,234,0.035)",
        }}
      >
        {stats.currentYear}
      </div>

      <Footer tall={tall} pad={pad} />
    </div>
  );
}

export function renderCard(input: CardRenderInput, format: CardFormat): ImageResponse {
  const tall = format === "9x16";
  return new ImageResponse(
    <CardFrame {...input} format={format} />,
    {
      width: 1080,
      height: tall ? 1920 : 1350,
      fonts: loadCardFonts(),
    },
  );
}

export function renderOg(input: CardRenderInput): ImageResponse {
  const { stats, avatarData, mediaData } = input;
  const headline = stats.topPostsCount > 0 ? stats.likesOnTopPosts : stats.followers;
  const limited = stats.topPostsCount < 5 || stats.source.topPosts !== "syndication";
  const headlineLabel =
    stats.topPostsCount > 0
      ? limited
        ? "LIKES ON PUBLIC POSTS"
        : "LIKES ON TOP POSTS"
      : "FOLLOWERS";
  const postLabel = limited ? "TOP PUBLIC POST" : "#1 POST OF ALL TIME";

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          background: COLORS.bg,
          color: COLORS.text,
          fontFamily: "Inter",
          padding: 48,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -120,
            width: 700,
            height: 700,
            borderRadius: 350,
            background: "rgba(29,155,240,0.14)",
            filter: "blur(70px)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <Mark size={40} />
            <div style={{ display: "flex", fontSize: 18, fontWeight: 800, letterSpacing: "0.16em", marginLeft: 12 }}>
              X WRAPPED
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <div style={{ display: "flex", fontSize: 16, color: COLORS.muted }}>{SITE.domain}</div>
            {limited ? (
              <div style={{ display: "flex", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: "#FFD400", marginTop: 3 }}>
                LIMITED PUBLIC DATA
              </div>
            ) : null}
          </div>
        </div>

        <div style={{ display: "flex", flex: 1, marginTop: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", width: 610, paddingRight: 32 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <Avatar stat={stats} data={avatarData} size={72} />
              <div style={{ display: "flex", flexDirection: "column", marginLeft: 16 }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div style={{ display: "flex", fontSize: 28, fontWeight: 800 }}>{truncate(stats.name, 24)}</div>
                  {stats.verified ? <Verified size={20} /> : null}
                </div>
                <div style={{ display: "flex", fontSize: 18, color: COLORS.muted }}>@{stats.handle}</div>
              </div>
            </div>

            <div style={{ display: "flex", fontSize: 14, fontWeight: 700, letterSpacing: "0.18em", color: COLORS.muted, marginTop: 24 }}>
              {headlineLabel}
            </div>
            <div style={{ display: "flex", fontSize: 104, fontWeight: 900, letterSpacing: "-0.06em", lineHeight: 0.95 }}>
              {formatHeadline(headline)}
            </div>
            <div style={{ display: "flex", fontSize: 19, color: COLORS.muted, marginTop: 6 }}>
              {stats.topPostsCount > 0
                ? `${formatNumber(headline)} · ${formatNumber(stats.topPostsCount)} ${limited ? "public posts" : "top posts"} · ${formatNumber(stats.followers)} followers`
                : `${formatNumber(stats.followers)} followers · exact profile total`}
            </div>

            <div style={{ display: "flex", alignItems: "center", marginTop: 22 }}>
              <div style={{ display: "flex", fontSize: 26, fontWeight: 800, color: COLORS.accent }}>
                {stats.archetype.name}
              </div>
              {stats.score.value !== null ? (
                <div style={{ display: "flex", fontSize: 19, color: COLORS.muted, marginLeft: 16 }}>
                  {stats.score.value}/100 activity · {stats.score.bucket}
                </div>
              ) : null}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", fontSize: 13, fontWeight: 700, letterSpacing: "0.16em", color: COLORS.muted, marginBottom: 8 }}>
              {postLabel}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                border: `1px solid ${COLORS.line}`,
                borderRadius: 20,
                padding: 22,
                background: COLORS.panel,
                flex: 1,
              }}
            >
              <div style={{ display: "flex", fontSize: 22, lineHeight: 1.35, maxHeight: 148, overflow: "hidden" }}>
                {stats.topPost ? truncate(stats.topPost.text, 210) : "No public top posts available."}
              </div>
              {mediaData ? (
                <img
                  src={mediaData}
                  width={470}
                  height={140}
                  style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 12, marginTop: 12 }}
                />
              ) : null}
              <div style={{ display: "flex", alignItems: "center", marginTop: "auto", paddingTop: 12 }}>
                <ActionIcon kind="like" size={18} />
                <div style={{ display: "flex", fontSize: 16, color: COLORS.muted, marginLeft: 6 }}>
                  {formatNumber(stats.topPost?.likes ?? 0)}
                </div>
                <div style={{ display: "flex", fontSize: 15, color: COLORS.muted, marginLeft: 18 }}>
                  {stats.topPost ? formatDate(stats.topPost.date) : ""}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${COLORS.line}`,
            paddingTop: 14,
            fontSize: 14,
            color: COLORS.muted,
          }}
        >
          <div style={{ display: "flex" }}>{FOOTNOTE}</div>
          <div style={{ display: "flex", marginLeft: 24 }}>Not affiliated with X Corp.</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: loadCardFonts(),
    },
  );
}
