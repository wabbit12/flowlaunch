export default function SectionsOverview() {
  const sections = [
    {
      label: "Hero",
      title: "Promise‑driven above the fold",
      body: "Lead with a specific, emotionally resonant transformation instead of a vague slogan.",
    },
    {
      label: "Authority",
      title: "Proof you can deliver",
      body: "Logos, testimonials, and outcome‑based metrics that match your ideal buyer's world.",
    },
    {
      label: "Breakdown",
      title: "Offer, de‑risked and unpacked",
      body: "Clarity on what they get, how it works, and why now is the right moment.",
    },
    {
      label: "Conversion",
      title: "One clear next step",
      body: "A single, well‑framed CTA instead of scattered options competing for attention.",
    },
  ];

  return (
    <section
      id="sections"
      className="border-b border-slate-200 bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-6 animate-fade-in-soft">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Every page ships with a proven narrative arc.
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              FlowLaunch turns your rough idea into a structured funnel that balances story,
              proof, and clear next steps. Each section is tuned for skimmers and deep readers
              alike.
            </p>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
            Hero · Authority · Breakdown · Conversion
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((section) => (
            <article
              key={section.label}
              className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 text-sm shadow-sm hover:border-sky-200 hover:bg-slate-50"
            >
              <span className="inline-flex w-fit items-center rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-700">
                {section.label}
              </span>
              <h3 className="text-sm font-semibold text-slate-900">{section.title}</h3>
              <p className="text-xs leading-relaxed text-slate-600">{section.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

