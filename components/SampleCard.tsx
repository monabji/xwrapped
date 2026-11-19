import { Verified } from "@/components/icons";

/**
 * A hand-built preview of the artifact. It deliberately uses fictional sample
 * numbers and is labelled PREVIEW so it can never be mistaken for a real card.
 */
export function SampleCard() {
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="pointer-events-none absolute -inset-10 glow-accent blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -inset-6 rotate-[-4deg] rounded-[30px] border border-line/50 bg-white/[0.015]" aria-hidden="true" />

      <div className="relative rotate-[2deg] rounded-[28px] border border-line bg-black p-5 shadow-[0_40px_120px_-30px_rgba(0,0,0,1)] sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-[13px] font-black text-white">
              W
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-[10px] font-extrabold tracking-[0.18em] text-ink">X WRAPPED</span>
              <span className="mt-0.5 text-[8px] tracking-[0.1em] text-muted">2026 IN REVIEW</span>
            </div>
          </div>
          <span className="rounded-full border border-line px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-muted">
            Preview
          </span>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#1D9BF0] via-[#7856FF] to-[#F91880] text-lg font-black text-white">
            Y
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="truncate text-[15px] font-bold">Your Name</span>
              <Verified size={13} />
            </div>
            <div className="text-[11px] text-muted">@yourhandle</div>
          </div>
          <div className="text-right text-[9px] leading-relaxed text-muted">
            <div>Joined 2016</div>
            <div>24.8K followers</div>
          </div>
        </div>

        <div className="mt-5">
          <div className="text-[8px] font-bold tracking-[0.2em] text-muted">LIKES ON YOUR TOP POSTS</div>
          <div className="mt-1 text-[54px] font-black leading-[0.9] tracking-[-0.065em] tabular">12.4M</div>
          <div className="mt-1.5 text-[10px] text-muted">12,482,301 likes across 99 top posts</div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <div className="text-[8px] font-bold tracking-[0.16em] text-muted">YOUR POSTING PERSONALITY</div>
            <div className="mt-1 text-[19px] font-extrabold tracking-tight text-accent">The Curator</div>
            <p className="mt-1 max-w-[200px] text-[9px] leading-snug text-ink/80">
              64% of your top posts are images. You illustrate the timeline.
            </p>
          </div>
          <div className="w-[92px] shrink-0">
            <div className="text-[8px] font-bold tracking-[0.14em] text-muted">SCORE</div>
            <div className="mt-0.5 flex items-baseline">
              <span className="text-[24px] font-extrabold leading-none tracking-tight">78</span>
              <span className="ml-0.5 text-[9px] text-muted">/100</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-line">
              <div className="h-full w-[78%] rounded-full bg-accent" />
            </div>
            <div className="mt-1 text-[8px] leading-tight text-muted">More active than 91%</div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-line bg-[#0A0A0A] p-3.5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#1D9BF0] via-[#7856FF] to-[#F91880] text-[10px] font-black text-white">
              Y
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <span className="truncate text-[10px] font-bold">Your Name</span>
                <Verified size={9} />
                <span className="truncate text-[9px] text-muted">@yourhandle</span>
              </div>
            </div>
            <span className="text-[8px] text-muted">Mar 14, 2025</span>
          </div>
          <p className="mt-2 text-[11px] leading-snug text-ink">
            shipped something small today. the internet did the rest.
          </p>
          <div className="mt-2 flex items-center gap-5 border-t border-line pt-2 text-[8px] text-muted">
            <span>1.2K</span>
            <span>4.8K</span>
            <span className="text-[#F91880]">48.2K</span>
            <span>612</span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-line bg-[#0A0A0A] p-2.5">
            <div className="text-[7px] font-bold tracking-[0.14em] text-muted">BEST YEAR</div>
            <div className="mt-0.5 text-[18px] font-extrabold leading-none">2025</div>
            <div className="mt-0.5 text-[8px] text-muted">4.1M likes</div>
          </div>
          <div className="rounded-xl border border-line bg-[#0A0A0A] p-2.5">
            <div className="text-[7px] font-bold tracking-[0.14em] text-muted">OBSESSION</div>
            <div className="mt-0.5 truncate text-[18px] font-extrabold leading-none">“shipping”</div>
            <div className="mt-0.5 text-[8px] text-muted">Most-used word</div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-[7px] text-muted">
          <span className="font-bold text-ink/80">xwrapped.io</span>
          <span>Not every post is counted.</span>
          <span>Not affiliated with X Corp.</span>
        </div>
      </div>

      <div className="float-slow absolute -left-3 top-16 rounded-full border border-line bg-black/90 px-3 py-1.5 text-[10px] font-semibold text-ink shadow-xl backdrop-blur sm:-left-8">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#00BA7C]" />
        No login
      </div>
      <div className="float-slow absolute -right-2 bottom-20 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-[10px] font-semibold text-accent shadow-xl backdrop-blur [animation-delay:1.5s] sm:-right-6">
        Ready in ~10s
      </div>
    </div>
  );
}
