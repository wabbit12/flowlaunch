const logos = [
  "Northline Courses",
  "ParcelOps",
  "Lumen Cohort",
  "Stackfield",
  "River & Co.",
  "Brightpath SaaS",
];

export default function SocialProof() {
  return (
    <section
      aria-label="Trusted by growing teams"
      className="border-b border-border bg-surface"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        <p className="max-w-xs text-sm font-medium leading-relaxed text-muted-fg">
          Trusted by 1,400+ creators and product teams shipping weekly launches.
        </p>
        <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {logos.map((name) => (
            <li
              key={name}
              className="font-display text-sm font-semibold tracking-tight text-ink/45 sm:text-[0.95rem]"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
