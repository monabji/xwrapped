import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { SITE, FOOTNOTE } from "@/lib/copy/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line/70 bg-black">
      <div className="container-page py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <LogoMark size={30} />
              <span className="text-[16px] font-extrabold tracking-tight">
                xwrapped<span className="text-accent">.</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Your X, wrapped. Any handle, no login, ten seconds. Built as a free
              artifact for the feed.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted/80">{FOOTNOTE}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm sm:grid-cols-3">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                Product
              </span>
              <Link href="/" className="text-ink/80 transition-colors hover:text-accent">
                Make a card
              </Link>
              <a href="/#whats-inside" className="text-ink/80 transition-colors hover:text-accent">
                What&apos;s inside
              </a>
              <a href="/#how" className="text-ink/80 transition-colors hover:text-accent">
                How it works
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                Trust
              </span>
              <a href="/#honest" className="text-ink/80 transition-colors hover:text-accent">
                Honest data
              </a>
              <a href={SITE.removal} className="text-ink/80 transition-colors hover:text-accent">
                Remove my card
              </a>
              <a
                href={SITE.tip}
                target="_blank"
                rel="noreferrer noopener"
                className="text-ink/80 transition-colors hover:text-accent"
              >
                Buy me a coffee
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                Elsewhere
              </span>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer noopener"
                className="text-ink/80 transition-colors hover:text-accent"
              >
                The timeline
              </a>
              <span className="text-muted/70">No app. No account.</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} X Wrapped. Not affiliated with X Corp.</p>
          <p>Made for screenshots. No logos, no trackers, no login.</p>
        </div>
      </div>
    </footer>
  );
}
