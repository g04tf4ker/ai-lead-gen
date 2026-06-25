const prospects = [
  { name: "Sarah Chen", role: "Marketing Director", company: "BrightPath Co.", score: 94 },
  { name: "Marcus Webb", role: "Founder", company: "ScaleUp Agency", score: 91 },
  { name: "Elena Rodriguez", role: "VP Sales", company: "Northline SaaS", score: 88 },
  { name: "James Okonkwo", role: "CEO", company: "Vertex Digital", score: 96 },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Built for small businesses &amp; agencies
          </div>

          <h1 className="animate-fade-up text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl md:leading-[1.1]">
            Find 100 qualified prospects in{" "}
            <span className="bg-gradient-to-r from-accent to-violet-500 bg-clip-text text-transparent">
              60 seconds
            </span>
          </h1>

          <p className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            Stop wasting hours on manual research. ProspectAI scans millions of
            signals to deliver verified leads with emails, firmographics, and
            intent scores — ready for your next campaign.
          </p>

          <div className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#book-demo"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-base font-medium text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-hover hover:shadow-accent/40"
            >
              Book Demo
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-surface px-8 text-base font-medium text-foreground transition-colors hover:bg-slate-50"
            >
              See how it works
            </a>
          </div>

          <div className="animate-fade-up mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted">
            <span className="flex items-center gap-2">
              <CheckIcon /> No credit card required
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon /> 14-day free trial
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon /> Cancel anytime
            </span>
          </div>
        </div>

        <div className="animate-float relative mx-auto mt-16 max-w-4xl">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-accent/10">
            <div className="flex items-center gap-2 border-b border-border bg-slate-50 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs text-muted">ProspectAI — Lead search results</span>
            </div>

            <div className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">100 prospects found</p>
                  <p className="text-xs text-muted">Generated in 58 seconds</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  94% match rate
                </span>
              </div>

              <div className="space-y-2">
                {prospects.map((prospect) => (
                  <div
                    key={prospect.name}
                    className="flex items-center justify-between rounded-lg border border-border bg-slate-50/50 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                        {prospect.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{prospect.name}</p>
                        <p className="text-xs text-muted">
                          {prospect.role} · {prospect.company}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-accent">{prospect.score}</p>
                      <p className="text-xs text-muted">fit score</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
