import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadStatsCached } from "@/lib/stats/load-cached";
import { normalizeHandle } from "@/lib/x/handle";
import { isXError } from "@/lib/x/errors";
import { StoryPage } from "@/components/StoryPage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HandleForm } from "@/components/HandleForm";
import { ExampleLinks } from "@/components/ExampleLinks";
import { Info } from "@/components/icons";
import type { Stats } from "@/lib/types";
import { formatHeadline, formatNumber } from "@/lib/format";

type PageProps = { params: Promise<{ handle: string }> };

export const maxDuration = 60;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const handle = normalizeHandle((await params).handle);

  const noindex = {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
  } as const;

  if (!handle) {
    // Throwing here (before the RSC stream starts) lets Next return a real 404.
    notFound();
  }

  let stats: Stats | null = null;
  try {
    stats = await loadStatsCached(handle);
  } catch (error) {
    if (isXError(error) && (error.code === "not_found" || error.code === "invalid_handle")) {
      notFound();
    }
    // Metadata must never block the page for an upstream wobble.
  }

  const title = stats ? `${stats.name} (@${handle})` : `@${handle}`;
  const postLabel = stats?.source.topPosts === "syndication" ? "public top posts" : "public posts";
  const description = stats
    ? stats.topPostsCount > 0
      ? `${formatNumber(stats.likesOnTopPosts)} likes across ${formatNumber(stats.topPostsCount)} ${postLabel} · ${stats.archetype.name}${stats.score.value !== null ? ` · ${stats.score.value}/100 activity` : ""}.`
      : `${formatNumber(stats.followers)} followers · ${stats.archetype.name} · X Wrapped.`
    : `@${handle} on X Wrapped. Real numbers, top posts, and a shareable card.`;

  const ogImage = `/api/og/${handle}${stats ? `?v=${encodeURIComponent(stats.generatedAt)}` : ""}`;

  return {
    title,
    description,
    robots: noindex,
    alternates: { canonical: `/u/${handle}` },
    openGraph: {
      type: "profile",
      title: `${title} · X Wrapped`,
      description,
      url: `/u/${handle}`,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `@${handle} on X Wrapped: ${stats ? formatHeadline(stats.likesOnTopPosts) : ""} likes on ${postLabel}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · X Wrapped`,
      description,
      images: [ogImage],
    },
  };
}

export default async function HandlePage({ params }: PageProps) {
  const handle = normalizeHandle((await params).handle);
  if (!handle) notFound();

  try {
    const stats = await loadStatsCached(handle);
    return <StoryPage stats={stats} />;
  } catch (error) {
    if (isXError(error) && (error.code === "not_found" || error.code === "invalid_handle")) {
      notFound();
    }

    const message =
      isXError(error)
        ? error.message
        : "Something went wrong while reading this account. Try again in a moment.";

    return <HandleErrorPage handle={handle} message={message} />;
  }
}

function HandleErrorPage({ handle, message }: { handle: string; message: string }) {
  return (
    <main className="min-h-screen bg-black">
      <SiteHeader mode="story" handle={handle} />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 grid-lines radial-fade opacity-50" aria-hidden="true" />
        <div className="container-narrow relative flex flex-col items-center py-24 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-[#070707] text-accent">
            <Info size={26} />
          </div>
          <div className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
            @{handle}
          </div>
          <h1 className="mt-3 text-balance text-4xl font-black tracking-[-0.045em] sm:text-5xl">
            This card didn&apos;t load.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{message}</p>

          <div className="mt-8 w-full max-w-[480px] text-left">
            <HandleForm id="handle-error" />
          </div>
          <div className="mt-4">
            <ExampleLinks label="Try another" />
          </div>
          <p className="mt-8 max-w-sm text-[11px] leading-relaxed text-muted/60">
            X&apos;s public endpoints are unofficial and occasionally wobble. We
            do not invent numbers when they do.
          </p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
