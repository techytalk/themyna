const placeholders = [
  "Enterprise platform modernization",
  "Secure cloud migration",
  "Custom product engineering",
  "24/7 managed support",
] as const;

export function OurWorkSection() {
  return (
    <section
      id="work"
      className="scroll-mt-20 bg-myna-card px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-myna-gold sm:w-14" />
            <span className="text-sm font-bold uppercase tracking-wider text-myna-gold">
              Our Work
            </span>
            <span className="h-px w-10 bg-myna-gold sm:w-14" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
            Outcomes we deliver
          </h2>
          <p className="mt-4 text-neutral-600">
            Representative engagements across industries — we&apos;d love to add your story.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {placeholders.map((title) => (
            <div
              key={title}
              className="flex min-h-[140px] flex-col justify-end rounded-2xl bg-gradient-to-br from-myna-purple to-violet-800 p-6 text-white shadow-lg"
            >
              <p className="text-lg font-semibold">{title}</p>
              <p className="mt-2 text-sm text-white/80">Case study coming soon</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
