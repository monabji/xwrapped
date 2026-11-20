import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  parseFxProfile,
  parseSsrProfile,
  parseSsrRecentPosts,
  parseSyndicationPosts,
} from "../lib/x/parse";

const fixture = (name: string) =>
  readFileSync(path.join(process.cwd(), "tests", "fixtures", name), "utf8");

describe("parseFxProfile", () => {
  it("maps FxTwitter totals and normalizes the avatar", () => {
    const json = JSON.parse(fixture("fx-profile.json"));
    const profile = parseFxProfile(json, "levelsio");
    expect(profile).not.toBeNull();
    expect(profile).toMatchObject({
      handle: "levelsio",
      name: "@levelsio",
      followers: 997085,
      following: 3315,
      lifetimePosts: 184016,
      lifetimeLikesGiven: 12345,
      mediaCount: 20148,
      verified: true,
      protected: false,
      source: "fxtwitter",
    });
    expect(profile?.avatar).toContain("_400x400");
    expect(profile?.joined).toBe("2013-07-08T09:31:59.000Z");
  });

  it("returns null for a malformed payload", () => {
    expect(parseFxProfile({}, "levelsio")).toBeNull();
    expect(parseFxProfile(null, "levelsio")).toBeNull();
  });
});

describe("parseSyndicationPosts", () => {
  const posts = parseSyndicationPosts(fixture("syndication-levelsio.html"), "levelsio");

  it("reads the __NEXT_DATA__ highlights set", () => {
    expect(posts).toHaveLength(4);
    expect(posts[0].id).toBe("1825621464877510713");
    expect(posts[0].likes).toBe(202738);
    expect(posts[0].url).toBe("https://x.com/levelsio/status/1825621464877510713");
  });

  it("sorts by likes, descending", () => {
    const likes = posts.map((post) => post.likes);
    expect([...likes].sort((a, b) => b - a)).toEqual(likes);
  });

  it("decodes text, dates and media", () => {
    const withMedia = posts.find((post) => post.media);
    expect(withMedia).toBeTruthy();
    expect(withMedia?.media?.url).toContain("pbs.twimg.com");
    expect(withMedia?.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(withMedia?.text).not.toContain("https://t.co/");
  });

  it("returns an empty array when the payload is missing", () => {
    expect(parseSyndicationPosts("<html></html>", "levelsio")).toEqual([]);
  });
});

describe("parseSsrProfile (x.com logged-out fallback)", () => {
  const profile = parseSsrProfile(fixture("ssr-levelsio.html"), "levelsio");

  it("reads exact totals and identity without a token", () => {
    expect(profile).not.toBeNull();
    expect(profile).toMatchObject({
      handle: "levelsio",
      followers: 997085,
      following: 3315,
      lifetimePosts: 184016,
      verified: true,
      protected: false,
      source: "x-ssr",
    });
    expect(profile?.avatar).toContain("_400x400");
    expect(profile?.joined).toBeTruthy();
  });
});

describe("parseSsrRecentPosts", () => {
  const posts = parseSsrRecentPosts(fixture("ssr-levelsio.html"), "levelsio");

  it("extracts several original posts and ignores quoted authors", () => {
    expect(posts.length).toBeGreaterThanOrEqual(5);
    expect(posts.every((post) => post.likes >= 0)).toBe(true);
    expect(posts.every((post) => post.url.includes("levelsio/status/"))).toBe(true);
  });

  it("turns doubly-escaped newlines into real text", () => {
    const first = posts[0];
    expect(first.text).not.toContain("\\n");
    expect(first.text.length).toBeGreaterThan(0);
  });

  it("returns no posts for the wrong handle", () => {
    expect(parseSsrRecentPosts(fixture("ssr-levelsio.html"), "someoneelse")).toEqual([]);
  });
});
