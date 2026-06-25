export function CTA() {
  return (
    <section id="book-demo" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-violet-600 px-8 py-16 text-center md:px-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />

          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready to fill your pipeline?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
              Book a 15-minute demo and see ProspectAI find 100 qualified
              prospects live — tailored to your business or agency.
            </p>

            <a
              href="mailto:hello@prospectai.com?subject=Book%20Demo"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-base font-semibold text-accent shadow-lg transition-transform hover:scale-105"
            >
              Book Demo
            </a>

            <p className="mt-4 text-sm text-indigo-200">
              Free trial included · Setup in under 5 minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
