import { isXError, XError } from "@/lib/x/errors";

export const STATS_CACHE = "public, s-maxage=21600, stale-while-revalidate=86400";
export const IMAGE_CACHE = "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800";

export function errorResponse(error: unknown): Response {
  if (isXError(error)) {
    return Response.json(
      { error: error.code, message: error.message },
      {
        status: error.status,
        headers: { "cache-control": "no-store" },
      },
    );
  }

  console.error("[xwrapped] unhandled route error", error);
  return Response.json(
    { error: "internal", message: "Something went wrong on our side. Try again." },
    { status: 500, headers: { "cache-control": "no-store" } },
  );
}

export function invalidHandleResponse(): Response {
  return errorResponse(
    new XError(
      "invalid_handle",
      "That is not a valid X handle. Handles are 1–15 letters, numbers, or underscores.",
      422,
    ),
  );
}
