import { describe, expect, it } from "vitest";
import {
  formatAge,
  formatCompact,
  formatDate,
  formatHeadline,
  formatNumber,
  formatPercent,
  plural,
} from "../lib/format";

describe("format helpers", () => {
  it("formats exact and compact numbers consistently", () => {
    expect(formatNumber(0)).toBe("0");
    expect(formatNumber(1580735)).toBe("1,580,735");
    expect(formatCompact(997085)).toBe("997.1K");
    expect(formatHeadline(412)).toBe("412");
    expect(formatHeadline(3008)).toBe("3K");
    expect(formatHeadline(1580735)).toBe("1.6M");
    expect(formatHeadline(239278168)).toBe("239M");
  });

  it("formats percentages, plurals and dates", () => {
    expect(formatPercent(33.6)).toBe("34%");
    expect(plural(1, "post")).toBe("1 post");
    expect(plural(2, "post")).toBe("2 posts");
    expect(formatDate("2026-12-03T12:00:00.000Z")).toBe("Dec 3, 2026");
    expect(formatDate(null)).toBe("—");
  });

  it("formats account age in months and years", () => {
    expect(formatAge(null)).toBe("—");
    expect(formatAge(15)).toBe("1 mo");
    expect(formatAge(365)).toBe("1 yr");
    expect(formatAge(3650)).toBe("10 yr");
  });
});
