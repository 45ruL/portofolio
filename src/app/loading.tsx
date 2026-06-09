export default function Loading() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-6">
      <div className="flex items-center gap-3">
        <span className="grid size-9 animate-pulse place-items-center rounded-lg border border-border/70 bg-card font-mono text-brand">
          A
        </span>
        <div className="h-4 w-40 animate-pulse rounded-md bg-muted" />
      </div>

      <div className="w-full max-w-3xl space-y-4">
        <div className="h-10 w-3/4 animate-pulse rounded-lg bg-muted" />
        <div className="h-4 w-full animate-pulse rounded-md bg-muted/70" />
        <div className="h-4 w-2/3 animate-pulse rounded-md bg-muted/70" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-xl border border-border/50 bg-muted/50"
            />
          ))}
        </div>
      </div>

      <span className="sr-only">Loading portfolio…</span>
    </div>
  );
}
