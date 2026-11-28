import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ArrowRight } from "@/components/icons";

export function SiteHeader({
  mode = "landing",
  handle,
}: {
  mode?: "landing" | "story";
  handle?: string;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 glass">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        {mode === "landing" ? (
          <>
            <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
              <a className="transition-colors hover:text-ink" href="#whats-inside">
                What&apos;s inside
              </a>
              <a className="transition-colors hover:text-ink" href="#honest">
                The honest part
              </a>
              <a className="transition-colors hover:text-ink" href="#how">
                How it works
              </a>
            </nav>
            <a
              href="#wrap"
              className="group inline-flex h-9 items-center gap-2 rounded-full bg-ink px-4 text-sm font-bold text-black transition-transform hover:scale-[1.03]"
            >
              Wrap my year
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <span className="hidden max-w-[160px] truncate text-sm text-muted sm:block">
              @{handle}
            </span>
            <Link
              href="/"
              prefetch={false}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
            >
              Make your own
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
