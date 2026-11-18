import { loadStats } from "@/lib/stats/load";
import { errorResponse, invalidHandleResponse, STATS_CACHE } from "@/lib/api";
import { normalizeHandle } from "@/lib/x/handle";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ handle: string }> },
): Promise<Response> {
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
