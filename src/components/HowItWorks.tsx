const steps = [
  {
    step: "01",
    title: "Describe your ideal customer",
    description:
      "Tell us who you sell to — industry, company size, role, location, or tech stack. No complex filters required.",
  },
  {
    step: "02",
    title: "AI scans & qualifies",
    description:
      "Our engine searches 200M+ profiles, cross-references intent signals, and scores each lead for fit and reachability.",
  },
  {
    step: "03",
    title: "Export & outreach",
    description:
      "Download your list or sync to your CRM. Start personalized outreach the same day with enriched context on every contact.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            From zero to 100 leads in three steps
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step} className="relative">
              <span className="text-5xl font-bold text-accent/15">{item.step}</span>
              <h3 className="mt-2 text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
