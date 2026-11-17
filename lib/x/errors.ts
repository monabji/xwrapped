export type XErrorCode =
  | "invalid_handle"
  | "not_found"
  | "protected"
  | "rate_limited"
  | "upstream"
  | "no_data";

export class XError extends Error {
  readonly code: XErrorCode;
  readonly status: number;
  readonly retryable: boolean;

  constructor(code: XErrorCode, message: string, status = 502, retryable = false) {
    super(message);
    this.name = "XError";
    this.code = code;
    this.status = status;
    this.retryable = retryable;
  }
}

export function isXError(error: unknown): error is XError {
  return error instanceof XError;
}

export function notFound(handle: string): XError {
  return new XError(
    "not_found",
    `We could not find @${handle}. Check the spelling, or the account may be suspended or deleted.`,
    404,
  );
}

export function protectedAccount(handle: string): XError {
  return new XError(
    "protected",
    `@${handle} is protected, so their public posts cannot be read.`,
    403,
  );
}

export function upstream(message = "X's public endpoints did not answer. Try again in a moment."): XError {
  return new XError("upstream", message, 502, true);
}
