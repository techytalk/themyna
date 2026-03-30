function StatIconUsersCog() {
  return (
    <svg className="h-11 w-11" viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="18" cy="20" r="6" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M8 36c0-5 4.5-9 10-9s10 4 10 9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="34" cy="22" r="5" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M28 36c0-3.5 3-6.5 7-6.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="36" cy="14" r="3.5" fill="currentColor" />
      <path
        d="M36 10.5v2M36 15.5v2M32.5 14h2M37.5 14h2"
        stroke="#7029d9"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StatIconUsers() {
  return (
    <svg className="h-11 w-11" viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="16" cy="18" r="6" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M6 38c0-5.5 5-10 11-10s11 4.5 11 10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="20" r="5" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M26 38c0-4 3.5-7.5 8-7.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StatIconCheck() {
  return (
    <svg className="h-11 w-11" viewBox="0 0 48 48" fill="none" aria-hidden>
      <path
        d="M12 24l9 9 16-18"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const items = [
  { icon: StatIconUsersCog, value: "80", label: "Skilled Experts" },
  { icon: StatIconUsers, value: "20", label: "Happy Clients" },
  { icon: StatIconCheck, value: "70", label: "Finished Project" },
] as const;

export function StatsBanner() {
  return (
    <section className="relative overflow-hidden bg-myna-purple-bright py-14 text-white sm:py-20">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full bg-white/10 blur-2xl"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:grid-cols-3 sm:gap-8 sm:px-6 lg:px-8">
        {items.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex flex-col items-center text-center sm:items-center"
          >
            <div className="mb-4 text-myna-orange">
              <Icon />
            </div>
            <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">{value}</p>
            <p className="mt-2 text-base font-medium text-white/90">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
