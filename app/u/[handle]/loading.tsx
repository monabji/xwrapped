export default function Loading() {
  return (
    <main className="min-h-screen bg-black">
      <header className="sticky top-0 z-50 border-b border-line/60 glass">
        <div className="container-page flex h-16 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-[34px] w-[34px] animate-pulse rounded-[28%] bg-line" />
            <div className="h-4 w-24 animate-pulse rounded bg-line" />
          </div>
          <div className="h-9 w-28 animate-pulse rounded-full bg-line" />
        </div>
      </header>

      <div className="container-narrow flex flex-col items-center py-20">
        <div className="h-28 w-28 animate-pulse rounded-full bg-line" />
        <div className="mt-6 h-10 w-56 animate-pulse rounded bg-line" />
        <div className="mt-3 h-4 w-36 animate-pulse rounded bg-line/70" />
        <div className="mt-12 h-24 w-64 animate-pulse rounded-2xl bg-line/60" />
        <div className="mt-10 w-full space-y-3">
          <div className="h-4 w-full animate-pulse rounded bg-line/50" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-line/50" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-line/50" />
        </div>
        <div className="mt-16 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Reading public data
        </div>
      </div>
    </main>
  );
}
