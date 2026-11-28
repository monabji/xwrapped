"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { normalizeHandle } from "@/lib/x/handle";

export function RecentLookups() {
  const [handles, setHandles] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("xwrapped:recent");
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      const clean = parsed
        .filter((item): item is string => typeof item === "string")
        .map((item) => normalizeHandle(item))
        .filter((item): item is string => Boolean(item))
        .slice(0, 5);
      setHandles(clean);
    } catch {
      // A corrupt local value is not worth a recovery flow.
    }
  }, []);

  if (handles.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-medium uppercase tracking-[0.14em] text-muted">
        Recent
      </span>
      {handles.map((handle) => (
        <Link
          key={handle}
          href={`/u/${handle}`}
          prefetch={false}
          className="rounded-full border border-line bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-ink/75 transition-colors hover:border-accent/60 hover:bg-accent/10 hover:text-accent"
        >
          @{handle}
        </Link>
      ))}
    </div>
  );
}
