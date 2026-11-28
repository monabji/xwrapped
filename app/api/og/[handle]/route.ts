import { loadStats } from "@/lib/stats/load";
import { normalizeHandle } from "@/lib/x/handle";
import { errorResponse, IMAGE_CACHE, invalidHandleResponse } from "@/lib/api";
import { renderOg } from "@/lib/card/render";
import { fetchImageDataUri, avatarVariant, mediaVariant } from "@/lib/x/image";
import { hit } from "@/lib/limit";
import { ogCache, HOUR } from "@/lib/cache";

export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ handle: string }> },
): Promise<Response> {
  // OG images are fetched by unfurl crawlers, not counted against the card
  // limit. A global brake still protects the upstreams.
  const global = hit("og:global", 3_000, HOUR);
  if (!global.allowed) {
    return new Response("Too many requests", { status: 429, headers: { "cache-control": "no-store" } });
  }

  const { handle: raw } = await params;
  const handle = normalizeHandle(raw);
  if (!handle) return invalidHandleResponse();

  const version = new URL(_request.url).searchParams.get("v") ?? "default";
  const key = `og:${handle}:${version}`;

  try {
    const cached = ogCache.get(key);
    if (cached) return png(cached);

    const stats = await loadStats(handle);
    const [avatarData, mediaData] = await Promise.all([
      fetchImageDataUri(avatarVariant(stats.avatar)),
      fetchImageDataUri(mediaVariant(stats.topPost?.media), { maxBytes: 900_000 }),
    ]);

    const image = renderOg({ stats, avatarData, mediaData });
    const buffer = await image.arrayBuffer();
    ogCache.set(key, buffer, 24 * HOUR);

    return png(buffer);
  } catch (error) {
    return errorResponse(error);
  }
}

function png(buffer: ArrayBuffer): Response {
  return new Response(buffer, {
    status: 200,
    headers: {
      "content-type": "image/png",
      "cache-control": IMAGE_CACHE,
      "x-robots-tag": "noindex, nofollow",
    },
  });
}
