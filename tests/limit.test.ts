import { beforeEach, describe, expect, it } from "vitest";
import { hit, resetLimits } from "../lib/limit";

describe("hit", () => {
  beforeEach(() => resetLimits());

  it("allows requests up to the limit and then blocks", () => {
    const first = hit("key", 2, 60_000, 1_000);
    const second = hit("key", 2, 60_000, 1_001);
    const third = hit("key", 2, 60_000, 1_002);

    expect(first.allowed).toBe(true);
    expect(first.remaining).toBe(1);
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(0);
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);
  });

  it("resets after the window", () => {
    hit("key", 1, 1_000, 0);
    expect(hit("key", 1, 1_000, 500).allowed).toBe(false);
    expect(hit("key", 1, 1_000, 1_001).allowed).toBe(true);
  });

  it("isolates different keys", () => {
    expect(hit("a", 1, 1_000, 0).allowed).toBe(true);
    expect(hit("b", 1, 1_000, 0).allowed).toBe(true);
    expect(hit("a", 1, 1_000, 0).allowed).toBe(false);
  });
});
