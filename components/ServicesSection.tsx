function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
      <div className="mb-3 flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-myna-gold sm:w-14" />
        <span className="text-sm font-bold uppercase tracking-wider text-myna-gold">
          {kicker}
        </span>
        <span className="h-px w-10 bg-myna-gold sm:w-14" />
      </div>
      <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">{title}</h2>
    </div>
  );
}

function IconBlob({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto mb-5 flex h-20 w-20 rotate-6 items-center justify-center rounded-2xl bg-myna-purple text-white shadow-lg">
      <div className="-rotate-6">{children}</div>
    </div>
  );
}

function MagnifyIcon() {
  return (
    <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" strokeLinecap="round" />
    </svg>
  );
}

function LaptopCodeIcon() {
  return (
    <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M2 19h20" strokeLinecap="round" />
      <path d="M8 10l-2 2 2 2M12 10h4M16 14l2 2-2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const cards = [
  {
    title: "Software Development",
    body: "Crafting bespoke software solutions that drive efficiency, innovation, and growth.",
    icon: MagnifyIcon,
  },
  {
    title: "Cloud Solutions",
    body: "Crafting bespoke software solutions that drive efficiency, innovation, and growth.",
    icon: LaptopCodeIcon,
  },
  {
    title: "Cyber Security",
    body: '"We fortify your business assets against digital threats."',
    icon: LaptopCodeIcon,
  },
] as const;

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="Our Services" title="What Solutions We Provide" />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ title, body, icon: Icon }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl bg-myna-card px-6 py-10 text-center shadow-sm ring-1 ring-neutral-100"
            >
              <IconBlob>
                <Icon />
              </IconBlob>
              <h3 className="text-lg font-bold text-neutral-900">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
