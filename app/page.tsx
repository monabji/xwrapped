import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HandleForm } from "@/components/HandleForm";
import { ExampleLinks } from "@/components/ExampleLinks";
import { RecentLookups } from "@/components/RecentLookups";
import { SampleCard } from "@/components/SampleCard";
import { ArrowRight, Check, EyeOff, Heart, Lock, Reply, Repost, Sparkle } from "@/components/icons";
import { FOOTNOTE } from "@/lib/copy/site";

const MARQUEE = [
  "Exact profile totals",
  "Your #1 post",
  "Posting personality",
  "Activity score",
  "Best year",
  "2026 so far",
  "Posting style",
  "Obsession",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black">
      <SiteHeader mode="landing" />

      {/* Hero */}
      <section id="wrap" className="relative overflow-hidden border-b border-line/60">
        <div className="pointer-events-none absolute inset-0 grid-lines radial-fade opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] glow-accent blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[460px] w-[460px] glow-violet blur-3xl" aria-hidden="true" />

        <div className="container-page relative grid items-center gap-14 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:py-24">
          <div className="reveal">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#00BA7C]" />
              Free · No login · Ten seconds
            </div>

            <h1 className="mt-6 text-balance text-[52px] font-black leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-[86px]">
              Your X,
              <br />
              <span className="text-accent">wrapped.</span>
            </h1>

            <p className="mt-6 max-w-[520px] text-pretty text-[17px] leading-relaxed text-ink/75 sm:text-lg">
              Type any handle. Get your real numbers, your most-liked posts, and
              your posting personality — as a card built for the feed.
            </p>

            <div className="mt-8 max-w-[540px]">
              <HandleForm autoFocus />
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <ExampleLinks />
              <RecentLookups />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-[#00BA7C]" />
                Public data only
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock size={14} className="text-accent" />
                No account access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <EyeOff size={14} className="text-muted" />
                Nothing indexed
              </span>
            </div>
          </div>

          <div className="reveal-slow relative">
            <SampleCard />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section className="overflow-hidden border-b border-line/60 bg-[#050505] py-4">
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {MARQUEE.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] text-muted"
                >
                  {item}
                  <span className="mx-6 text-accent/60">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* What's inside */}
      <section id="whats-inside" className="relative border-b border-line/60 py-20 sm:py-28">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
              The card
            </div>
            <h2 className="mt-4 text-balance text-4xl font-black tracking-[-0.045em] sm:text-5xl">
              A year in review,
              <br className="hidden sm:block" /> without the lie.
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-muted sm:text-lg">
              Six sections, one image. Built from exact profile totals and your
              most-liked public posts — the data a logged-out visitor can
              actually see.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {/* Headline */}
            <div className="group relative overflow-hidden rounded-3xl border border-line bg-[#070707] p-6 transition-colors hover:border-accent/40 md:col-span-2 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 glow-accent blur-2xl transition-opacity group-hover:opacity-100" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                  <span>The headline</span>
                  <span className="text-accent">01</span>
                </div>
                <div className="mt-8 flex items-end gap-3">
                  <span className="text-[64px] font-black leading-none tracking-[-0.07em] sm:text-[88px]">
                    12.4M
                  </span>
                  <span className="mb-2 text-sm text-muted sm:mb-3">likes</span>
                </div>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  The total across every public top post we can see. Not a
                  projection, not a vibe — a sum with a coverage note under it.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full border border-line px-3 py-1 text-xs text-ink/70">All time</span>
                  <span className="rounded-full border border-line px-3 py-1 text-xs text-ink/70">Exact profile totals</span>
                </div>
              </div>
            </div>

            {/* Archetype */}
            <div className="group relative overflow-hidden rounded-3xl border border-line bg-[#070707] p-6 transition-colors hover:border-accent/40 sm:p-8">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                <span>Personality</span>
                <span className="text-accent">02</span>
              </div>
              <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
                <Sparkle size={30} />
              </div>
              <div className="mt-5 text-2xl font-extrabold tracking-tight text-accent">
                The Curator
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                One positive label, derived from your numbers. Never a roast.
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {["The Thread Writer", "The Quote Machine", "The Reply Artist"].map((tag) => (
                  <span key={tag} className="rounded-full border border-line px-2.5 py-1 text-[10px] text-muted">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Top post */}
            <div className="group rounded-3xl border border-line bg-[#070707] p-6 transition-colors hover:border-accent/40">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                <span>Your #1 post</span>
                <span className="text-accent">03</span>
              </div>
              <div className="mt-6 rounded-2xl border border-line bg-black p-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#1D9BF0] to-[#7856FF]" />
                  <div className="flex-1">
                    <div className="h-1.5 w-16 rounded-full bg-ink/70" />
                    <div className="mt-1 h-1.5 w-10 rounded-full bg-line" />
                  </div>
                </div>
                <p className="mt-3 text-xs leading-snug text-ink/85">
                  shipped something small today. the internet did the rest.
                </p>
                <div className="mt-3 flex items-center gap-4 border-t border-line pt-2 text-[10px] text-muted">
                  <Reply size={12} />
                  <Repost size={12} />
                  <span className="inline-flex items-center gap-1 text-[#F91880]">
                    <Heart size={12} /> 48.2K
                  </span>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Rendered in X&apos;s layout, with real counts. No fake views.
              </p>
            </div>

            {/* Score */}
            <div className="group rounded-3xl border border-line bg-[#070707] p-6 transition-colors hover:border-accent/40">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                <span>Activity score</span>
                <span className="text-accent">04</span>
              </div>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-black leading-none tracking-[-0.05em]">78</span>
                <span className="text-sm text-muted">/100</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-line">
                <div className="h-full w-[78%] rounded-full bg-accent" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                More active than <span className="font-semibold text-ink">91%</span> of
                similar-sized accounts.
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-muted/70">
                Percentiled against a frozen snapshot of real public accounts,
                not a made-up curve.
              </p>
            </div>

            {/* Style */}
            <div className="group rounded-3xl border border-line bg-[#070707] p-6 transition-colors hover:border-accent/40">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                <span>Posting style</span>
                <span className="text-accent">05</span>
              </div>
              <div className="mt-7 flex h-3 w-full overflow-hidden rounded-full">
                <div className="h-full w-[46%] bg-muted" />
                <div className="h-full w-[31%] bg-accent" />
                <div className="h-full w-[14%] bg-[#7856FF]" />
                <div className="h-full w-[9%] bg-[#00BA7C]" />
              </div>
              <div className="mt-4 space-y-2 text-sm">
                {[
                  { label: "Text", value: "46%", color: "bg-muted" },
                  { label: "Image", value: "31%", color: "bg-accent" },
                  { label: "Video", value: "14%", color: "bg-[#7856FF]" },
                  { label: "Link", value: "9%", color: "bg-[#00BA7C]" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-muted">
                      <span className={`h-2 w-2 rounded-full ${row.color}`} />
                      {row.label}
                    </span>
                    <span className="tabular font-medium text-ink/80">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Best year */}
            <div className="group rounded-3xl border border-line bg-[#070707] p-6 transition-colors hover:border-accent/40">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                <span>Best year</span>
                <span className="text-accent">06</span>
              </div>
              <div className="mt-6 flex items-end justify-between gap-3">
                <div>
                  <div className="text-5xl font-black leading-none tracking-[-0.05em]">2025</div>
                  <div className="mt-2 text-xs text-muted">4.1M likes</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">2026 so far</div>
                  <div className="mt-1 text-2xl font-extrabold tracking-tight">812K</div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Your best 2026 post is shown separately, labelled honestly.
              </p>
            </div>

            {/* Obsession */}
            <div className="group rounded-3xl border border-line bg-[#070707] p-6 transition-colors hover:border-accent/40">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                <span>Obsession</span>
                <span className="text-accent">07</span>
              </div>
              <div className="mt-6 text-[40px] font-black leading-none tracking-[-0.04em] text-accent">
                “shipping”
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                The word you used most across your top posts, stopwords removed.
              </p>
            </div>

            {/* Lifetime */}
            <div className="group rounded-3xl border border-line bg-[#070707] p-6 transition-colors hover:border-accent/40">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                <span>Lifetime</span>
                <span className="text-accent">08</span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3">
                {[
                  ["Posts", "113K"],
                  ["Followers", "24.8K"],
                  ["Following", "1,204"],
                  ["Joined", "2016"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="text-[10px] uppercase tracking-[0.12em] text-muted">{label}</div>
                    <div className="mt-0.5 text-lg font-extrabold tabular">{value}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-muted/70">
                Exact profile totals. The part we can state without a footnote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Honest */}
      <section id="honest" className="relative overflow-hidden border-b border-line/60 bg-[#050505] py-20 sm:py-28">
        <div className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] glow-violet blur-3xl" aria-hidden="true" />
        <div className="container-page relative">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00BA7C]">
                The honest part
              </div>
              <h2 className="mt-4 text-balance text-4xl font-black tracking-[-0.045em] sm:text-5xl">
                We&apos;d rather be right
                <br className="hidden sm:block" /> than complete.
              </h2>
              <p className="mt-5 text-pretty text-base leading-relaxed text-muted sm:text-lg">
                Free public X data can&apos;t reconstruct every post from the year
                for an arbitrary handle. Pretending otherwise would make the card
                a lie. So the card shows what is actually visible, and says so in
                the footer.
              </p>

              <div className="mt-7 rounded-2xl border border-[#00BA7C]/25 bg-[#00BA7C]/[0.05] p-5">
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#00BA7C]">
                  On every card, permanently
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed text-ink/85">
                  “{FOOTNOTE}”
                </p>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-muted/70">
                A true full-year recap needs a paid API or your own data archive.
                Both are out of scope for a free, no-login tool. If we add either,
                we will say so.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-line bg-black p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00BA7C]/10 text-[#00BA7C]">
                  <Check size={20} />
                </div>
                <h3 className="mt-4 text-base font-bold">What we count</h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                  <li className="flex gap-2"><span className="text-[#00BA7C]">·</span> Exact lifetime profile totals</li>
                  <li className="flex gap-2"><span className="text-[#00BA7C]">·</span> Up to ~100 most-liked public posts</li>
                  <li className="flex gap-2"><span className="text-[#00BA7C]">·</span> Engagement on those posts</li>
                  <li className="flex gap-2"><span className="text-[#00BA7C]">·</span> A 2026 best, when one exists</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-line bg-black p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4212E]/10 text-[#F4212E]">
                  <EyeOff size={20} />
                </div>
                <h3 className="mt-4 text-base font-bold">What we don&apos;t</h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                  <li className="flex gap-2"><span className="text-[#F4212E]">·</span> Every post you made this year</li>
                  <li className="flex gap-2"><span className="text-[#F4212E]">·</span> Impressions or profile visits</li>
                  <li className="flex gap-2"><span className="text-[#F4212E]">·</span> Private or protected accounts</li>
                  <li className="flex gap-2"><span className="text-[#F4212E]">·</span> Anything from your DMs or archive</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-line bg-black p-6 sm:col-span-2">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Lock size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold">No login, no account, no trail</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      We never ask for OAuth or an archive upload. Handles are
                      cached as public stats for a few hours, then they expire.
                      Recent lookups stay in your browser only. Pages are{" "}
                      <span className="font-mono text-[12px] text-ink/70">noindex</span>,
                      and search engines are disallowed in robots.txt.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-b border-line/60 py-20 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                How it works
              </div>
              <h2 className="mt-4 text-balance text-4xl font-black tracking-[-0.045em] sm:text-5xl">
                Three steps. No account.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              The whole thing runs server-side against public endpoints. Your
              browser never talks to X.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Type a handle",
                body: "Yours, a friend's, a founder you follow. Any public account works. No @ required.",
              },
              {
                step: "02",
                title: "We read public data",
                body: "Profile totals and the most-liked posts X exposes. Timeouts, caching, and fallbacks included.",
              },
              {
                step: "03",
                title: "Take the card",
                body: "Download 4:5 for the feed or 9:16 for stories. Post it, reply with it, send it to one friend.",
              },
            ].map((item, index) => (
              <div key={item.step} className="relative rounded-3xl border border-line bg-[#070707] p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-[0.18em] text-accent">
                    {item.step}
                  </span>
                  {index < 2 ? (
                    <ArrowRight size={18} className="hidden text-line md:block" />
                  ) : (
                    <Check size={18} className="text-[#00BA7C]" />
                  )}
                </div>
                <h3 className="mt-8 text-xl font-extrabold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <div className="h-[460px] w-[460px] glow-accent blur-3xl" />
        </div>
        <div className="container-page relative">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
              Takes about ten seconds
            </div>
            <h2 className="mt-6 text-balance text-5xl font-black leading-[0.98] tracking-[-0.05em] sm:text-6xl">
              See your year
              <br />
              in one card.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-muted">
              No login. No archive. No thirty-slide story. Just the numbers you
              can actually see, in the visual language you already post in.
            </p>
            <div className="mx-auto mt-8 max-w-[540px] text-left">
              <HandleForm id="handle-bottom" />
            </div>
            <div className="mt-4 flex justify-center">
              <ExampleLinks label="Or start with" />
            </div>
            <p className="mt-8 text-xs text-muted/60">
              Built from public profile totals and top posts. Not every post is counted.
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
