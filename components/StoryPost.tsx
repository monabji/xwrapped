import type { Stats } from "@/lib/types";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { Heart, Quote, Reply, Repost, Verified } from "@/components/icons";
import { formatDate, formatNumber } from "@/lib/format";

export function StoryPost({ stats }: { stats: Stats }) {
  const post = stats.topPost;

  if (!post) {
    return (
      <div className="rounded-3xl border border-line bg-[#070707] p-6 sm:p-8">
        <p className="text-sm leading-relaxed text-muted">
          No public top posts were available for this account, so there is no
          #1 post to show. The lifetime totals below are still exact.
        </p>
      </div>
    );
  }

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-line bg-[#070707] p-5 transition-colors hover:border-accent/40 sm:p-7">
      <div className="flex items-center gap-3">
        <ProfileAvatar src={stats.avatar} name={stats.name} size={48} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-[15px] font-bold">{stats.name}</span>
            {stats.verified ? <Verified size={16} /> : null}
          </div>
          <div className="truncate text-[13px] text-muted">@{stats.handle}</div>
        </div>
        <a
          href={post.url}
          target="_blank"
          rel="noreferrer noopener"
          className="shrink-0 text-xs text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent"
        >
          {formatDate(post.date)}
        </a>
      </div>

      <p className="mt-5 whitespace-pre-line text-pretty text-[18px] leading-relaxed text-ink/95 sm:text-[19px]">
        {post.text}
      </p>

      {post.media ? (
        <a
          href={post.url}
          target="_blank"
          rel="noreferrer noopener"
          className="relative mt-4 block overflow-hidden rounded-2xl border border-line bg-black"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.media}
            alt={`Media from @${stats.handle}'s top post`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="max-h-[460px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
          />
          {post.mediaType === "video" || post.mediaType === "animated_gif" ? (
            <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink backdrop-blur">
              Video
            </span>
          ) : null}
        </a>
      ) : null}

      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <div className="flex items-center gap-6 text-muted sm:gap-8">
          <span className="inline-flex items-center gap-1.5 text-[13px]">
            <Reply size={17} />
            <span className="tabular">{formatNumber(post.replies)}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px]">
            <Repost size={17} />
            <span className="tabular">{formatNumber(post.retweets)}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px]">
            <Heart size={17} className="text-[#F91880]" />
            <span className="tabular text-ink/80">{formatNumber(post.likes)}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px]">
            <Quote size={17} />
            <span className="tabular">{formatNumber(post.quotes)}</span>
          </span>
        </div>
        <a
          href={post.url}
          target="_blank"
          rel="noreferrer noopener"
          className="text-xs font-semibold text-accent transition-opacity hover:opacity-80"
        >
          View on X
        </a>
      </div>
    </article>
  );
}
