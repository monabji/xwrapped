import type { MetadataRoute } from "next";
import { SITE } from "@/lib/copy/site";

const UNFURLERS = [
  "Twitterbot",
  "facebookexternalhit",
  "LinkedInBot",
  "Slackbot-LinkExpanding",
  "Discordbot",
  "WhatsApp",
  "TelegramBot",
  "Pinterestbot",
  "redditbot",
  "Applebot",
];

/**
 * Nothing is indexed. No sitemap, no crawlable directory, no public gallery.
 * Share pages exist only so links unfurl, so the crawlers that build previews
 * may fetch a card page and its OG image. Search engines stay locked out.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: UNFURLERS,
        allow: ["/u/", "/api/og/", "/opengraph-image"],
        disallow: ["/", "/api/card/", "/api/stats/"],
      },
      {
        userAgent: "*",
        disallow: "/",
      },
    ],
    host: SITE.url,
  };
}
