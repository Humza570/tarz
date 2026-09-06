export default function CTASection() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 py-24 md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <h2 className="max-w-xl font-display text-4xl text-bone italic md:text-5xl">
            Furnish with intention.
          </h2>
          <p className="mt-4 font-mono text-xs tracking-[0.22em] text-bone-dim uppercase">
            All prices listed in PKR · Lahore delivery included
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="/catalogue"
            className="inline-flex items-center gap-3 border border-gold px-8 py-4 font-mono text-xs tracking-[0.25em] text-gold uppercase transition hover:bg-gold hover:text-ink"
          >
            View catalogue
            <span aria-hidden>→</span>
          </a>
          <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold px-8 py-4 font-mono text-xs tracking-[0.25em] text-ink uppercase transition hover:bg-gold-bright"
          >
            Get in touch
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
