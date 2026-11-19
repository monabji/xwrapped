"use client";

import { useEffect } from "react";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center">
      <LogoMark size={44} />
      <div className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
        Something broke
      </div>
      <h1 className="mt-3 text-balance text-4xl font-black tracking-[-0.045em] sm:text-5xl">
        The timeline glitched.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        This one is on us, not on the account. Try the page again or make a
        fresh card.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center rounded-xl bg-accent px-5 text-sm font-bold text-white transition-colors hover:bg-[#1a8cd8]"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-xl border border-line bg-transparent px-5 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
        >
          Back home
        </Link>
      </div>
    </main>
  );
}
