import { loadStats } from "@/lib/stats/load";
import { errorResponse, invalidHandleResponse, STATS_CACHE } from "@/lib/api";
import { normalizeHandle } from "@/lib/x/handle";
import { clientIp, hit } from "@/lib/limit";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ handle: string }> },
): Promise<Response> {
  const limit = hit(`stats:${clientIp(_request)}`, 60, 60 * 60 * 1000);
  if (!limit.allowed) {
    return Response.json(
      { error: "rate_limited", message: "Too many lookups. Try again in a little while." },
      {
        status: 429,
        headers: {
          "cache-control": "no-store",
          "retry-after": String(Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000))),
        },
      },
    );
  }

  const { handle: raw } = await params;
  const handle = normalizeHandle(raw);
  if (!handle) return invalidHandleResponse();

  try {
    const stats = await loadStats(handle);
    return Response.json(stats, {
      headers: {
        "cache-control": STATS_CACHE,
        "x-robots-tag": "noindex, nofollow",
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
