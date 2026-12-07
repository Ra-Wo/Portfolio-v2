export default function ProjectsLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="h-16 border-b border-border" />
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <div className="max-w-2xl space-y-4 mb-16">
          <div className="h-3 w-20 bg-muted rounded animate-pulse" />
          <div className="h-12 w-64 bg-muted rounded animate-pulse" />
          <div className="h-5 w-full max-w-lg bg-muted rounded animate-pulse" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <div className="aspect-[16/10] bg-muted animate-pulse" />
              <div className="p-6 space-y-3">
                <div className="h-3 w-24 bg-muted rounded animate-pulse" />
                <div className="h-6 w-3/4 bg-muted rounded animate-pulse" />
                <div className="h-4 w-full bg-muted rounded animate-pulse" />
                <div className="flex gap-1.5 pt-2">
                  <div className="h-5 w-14 bg-muted rounded animate-pulse" />
                  <div className="h-5 w-16 bg-muted rounded animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
