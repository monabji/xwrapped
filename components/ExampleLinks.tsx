import Link from "next/link";

const EXAMPLES = ["levelsio", "naval", "paulg", "elonmusk"];

export function ExampleLinks({ label = "Try one" }: { label?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-medium uppercase tracking-[0.14em] text-muted">
        {label}
      </span>
      {EXAMPLES.map((handle) => (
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
