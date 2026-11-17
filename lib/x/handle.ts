/**
 * Handles are the only user input. Accept a bare handle, an @handle, or a
 * pasted profile URL, then reduce it to the one canonical form used everywhere:
 * lowercase, no @, matching X's own handle alphabet.
 */

const HANDLE_RE = /^[a-z0-9_]{1,15}$/;

export function normalizeHandle(input: string): string | null {
  if (typeof input !== "string") return null;

  let value = input.trim();
  if (!value) return null;

  // Accept x.com/handle, twitter.com/handle, mobile and query-string variants.
  if (/^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter)\.com\//i.test(value)) {
    try {
      const url = new URL(value.match(/^https?:\/\//i) ? value : `https://${value}`);
      value = url.pathname.split("/").filter(Boolean)[0] ?? "";
    } catch {
      return null;
    }
  }

  value = value.replace(/^@+/, "").replace(/\/+$/, "").toLowerCase();

  if (!HANDLE_RE.test(value)) return null;
  return value;
}

/** True when a string is already a canonical handle. */
export function isHandle(value: string): boolean {
  return HANDLE_RE.test(value);
}

/** Display form used in copy: @levelsio */
export function at(handle: string): string {
  return `@${handle}`;
}
