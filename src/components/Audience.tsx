const audiences = [
  {
    title: "Small businesses",
    description:
      "Compete with bigger players without a dedicated research team. Get enterprise-grade prospecting on a startup budget.",
    points: ["Self-serve in minutes", "Affordable monthly plans", "No long-term contracts"],
  },
  {
    title: "Agencies",
    description:
      "Deliver qualified lead lists for every client campaign. White-label reports and multi-workspace management included.",
    points: ["Unlimited client workspaces", "Bulk list generation", "Team collaboration tools"],
  },
];

export function Audience() {
  return (
    <section className="border-y border-border bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Built for teams that move fast
          </h2>
          <p className="mt-4 text-lg text-muted">
            Whether you&apos;re a 5-person shop or a 50-person agency, ProspectAI
            adapts to how you sell.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="rounded-2xl border border-border bg-surface p-8 shadow-sm"
            >
              <h3 className="text-2xl font-semibold text-foreground">{audience.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{audience.description}</p>
              <ul className="mt-6 space-y-3">
                {audience.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
