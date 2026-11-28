import { loadStats } from "@/lib/stats/load";
import { normalizeHandle } from "@/lib/x/handle";
import { checkImageLimit, rateLimitHeaders } from "@/lib/limit";
import { errorResponse, IMAGE_CACHE, invalidHandleResponse } from "@/lib/api";
import { renderCard } from "@/lib/card/render";
import { fetchImageDataUri, avatarVariant, mediaVariant } from "@/lib/x/image";
import { cardCache, HOUR } from "@/lib/cache";
import type { CardFormat } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";

function parseFormat(value: string | null): CardFormat {
  return value === "9x16" ? "9x16" : "4x5";
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ handle: string }> },
): Promise<Response> {
  const limit = checkImageLimit(request);
  if (!limit.allowed) {
    return Response.json(
      {
        error: "rate_limited",
        message: "Twenty cards an hour is the limit. Try again in a little while.",
      },
      {
        status: 429,
        headers: {
          "cache-control": "no-store",
          "retry-after": String(Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000))),
          ...rateLimitHeaders(limit),
        },
      },
    );
  }

  const { handle: raw } = await params;
  const handle = normalizeHandle(raw);
  if (!handle) return invalidHandleResponse();

  const url = new URL(request.url);
  const format = parseFormat(url.searchParams.get("format"));
  const download = url.searchParams.get("download") === "1";
  const version = url.searchParams.get("v") ?? "default";
  const key = `card:${handle}:${format}:${version}`;

  try {
    const cached = cardCache.get(key);
    if (cached) {
      return pngResponse(cached, handle, format, download, limit);
    }

    const stats = await loadStats(handle);
    const [avatarData, mediaData] = await Promise.all([
      fetchImageDataUri(avatarVariant(stats.avatar)),
      fetchImageDataUri(mediaVariant(stats.topPost?.media), { maxBytes: 900_000 }),
    ]);

    const image = renderCard({ stats, avatarData, mediaData }, format);
    const buffer = await image.arrayBuffer();
    cardCache.set(key, buffer, 24 * HOUR);

    return pngResponse(buffer, handle, format, download, limit);
  } catch (error) {
    return errorResponse(error);
  }
}

function pngResponse(
  buffer: ArrayBuffer,
  handle: string,
  format: CardFormat,
  download: boolean,
  limit: ReturnType<typeof checkImageLimit>,
): Response {
  const suffix = format === "9x16" ? "9x16" : "4x5";
  const headers: Record<string, string> = {
    "content-type": "image/png",
    "cache-control": IMAGE_CACHE,
    "x-robots-tag": "noindex, nofollow",
    ...rateLimitHeaders(limit),
  };

  if (download) {
    headers["content-disposition"] = `attachment; filename="xwrapped-${handle}-${suffix}.png"`;
  }

  return new Response(buffer, { status: 200, headers });
}
