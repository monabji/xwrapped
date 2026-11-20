import { describe, expect, it } from "vitest";
import { at, isHandle, normalizeHandle } from "../lib/x/handle";

describe("normalizeHandle", () => {
  it("lowercases and strips a leading @", () => {
    expect(normalizeHandle("@LevelsIO")).toBe("levelsio");
    expect(normalizeHandle("  Naval  ")).toBe("naval");
  });

  it("accepts pasted profile URLs", () => {
    expect(normalizeHandle("https://x.com/paulg?ref=test")).toBe("paulg");
    expect(normalizeHandle("https://www.twitter.com/paulg/")).toBe("paulg");
    expect(normalizeHandle("x.com/paulg")).toBe("paulg");
    expect(normalizeHandle("mobile.twitter.com/paulg")).toBe("paulg");
  });

  it("accepts 1–15 underscore/alphanumeric characters", () => {
    expect(normalizeHandle("a")).toBe("a");
    expect(normalizeHandle("_a_1")).toBe("_a_1");
    expect(normalizeHandle("a".repeat(15))).toBe("a".repeat(15));
  });

  it("rejects invalid or overlong handles", () => {
    expect(normalizeHandle("")).toBeNull();
    expect(normalizeHandle("@")).toBeNull();
    expect(normalizeHandle("a".repeat(16))).toBeNull();
    expect(normalizeHandle("bad handle")).toBeNull();
    expect(normalizeHandle("bad-handle")).toBeNull();
    expect(normalizeHandle("https://example.com/paulg")).toBeNull();
  });

  it("exposes display helpers", () => {
    expect(at("naval")).toBe("@naval");
    expect(isHandle("naval")).toBe(true);
    expect(isHandle("Naval")).toBe(false);
  });
});
