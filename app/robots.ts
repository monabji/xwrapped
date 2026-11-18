import type { MetadataRoute } from "next";
import { SITE } from "@/lib/copy/site";

/**
 * Nothing is indexed. No sitemap, no crawlable directory, no public gallery.
 * Share pages exist only so links unfurl.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        disallow: "/",
      },
    ],
    host: SITE.url,
  };
}
