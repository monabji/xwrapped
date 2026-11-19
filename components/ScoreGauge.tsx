import type { Score } from "@/lib/types";

export function ScoreGauge({ score, size = 168 }: { score: Score; size?: number }) {
  const value = score.value;
  const scored = score.label === "scored" && value !== null;

  return (
    <div
      className="relative flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        background: scored
          ? `conic-gradient(#1D9BF0 ${value * 3.6}deg, #2F3336 ${value * 3.6}deg)`
          : "conic-gradient(from 0deg, #2F3336 0deg 18deg, transparent 18deg 36deg)",
      }}
      role="img"
      aria-label={scored ? `Activity score ${value} out of 100` : "Activity score unavailable"}
    >
      <div
        className="flex flex-col items-center justify-center rounded-full bg-black"
        style={{ width: size - 20, height: size - 20 }}
      >
        {scored ? (
          <>
            <span className="text-[44px] font-black leading-none tracking-[-0.05em] tabular">
              {value}
            </span>
            <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              / 100
            </span>
          </>
        ) : (
          <>
            <span className="text-[28px] font-extrabold leading-none tracking-tight">
              {score.label === "new" ? "New" : score.label === "quiet" ? "Quiet" : "—"}
            </span>
            <span className="mt-1.5 max-w-[90px] text-center text-[9px] font-medium uppercase leading-tight tracking-[0.12em] text-muted">
              {score.label === "new" ? "Under 30 days" : score.label === "quiet" ? "Few top posts" : "No rank yet"}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
