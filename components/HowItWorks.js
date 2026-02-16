export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Tell us what you're selling.",
      body: "Describe your offer in simple language — who it's for, what problem it solves, and the outcome you promise.",
    },
    {
      step: "02",
      title: "Choose your funnel angle.",
      body: "Pick from narrative templates like Launch, Evergreen, or Live Event, each tuned for different buyer journeys.",
    },
    {
      step: "03",
      title: "Generate and fine‑tune your page.",
      body: "FlowLaunch drafts headlines, body copy, sections, and CTAs. You edit like a doc while we keep the layout clean.",
    },
    {
      step: "04",
      title: "Publish and measure in one click.",
      body: "Ship to your domain, track key metrics, and spin up A/B variants without touching a line of code.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="border-b border-slate-200 bg-slate-50 py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-6 animate-fade-in-soft">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              From blank page to booked‑out calendar in four steps.
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              FlowLaunch pairs AI suggestions with a clean, opinionated layout system so you
              can stay focused on your message instead of wrestling CSS.
            </p>
          </div>
          <div className="text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Built for solo teams</span>
            <span> · No designer or developer required</span>
          </div>
        </div>

        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          {steps.map((step) => (
            <li
              key={step.step}
              className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Step {step.step}
                </span>
                <span className="h-6 w-6 rounded-full border border-slate-200 text-center text-[11px] leading-[22px] text-slate-600">
                  {step.step}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
              <p className="text-xs leading-relaxed text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

