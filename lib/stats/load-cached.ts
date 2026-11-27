import { cache } from "react";
import { loadStats } from "@/lib/stats/load";

/**
 * RSC-only memoization: generateMetadata and the page body can both ask for
 * the same handle without duplicating upstream work. API routes use loadStats
 * directly.
 */
export const loadStatsCached = cache(loadStats);
