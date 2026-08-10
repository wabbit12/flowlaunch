const faqs = [
  {
    q: "Who is FlowLaunch for?",
    a: "Course creators, indie SaaS founders, and small growth teams who need to ship landing pages and offer funnels faster than a design sprint allows — without sacrificing structure or measurement.",
  },
  {
    q: "What do I get during the free trial?",
    a: "Full access to drafting, templates, analytics, and publishing for 14 days. You can connect a custom domain and run live traffic. No credit card is required to start.",
  },
  {
    q: "Can I keep my existing brand fonts and colors?",
    a: "Yes. Upload a brand kit — logo, colors, and preferred type — and FlowLaunch applies it across generated sections. Growth and Studio plans support shared kits for teams.",
  },
  {
    q: "How does A/B testing work?",
    a: "Create a variant on any headline or primary CTA, split traffic evenly, and watch conversion by source. On Growth and Studio you can auto-promote a winner after a confidence threshold.",
  },
  {
    q: "Do you replace my website builder entirely?",
    a: "FlowLaunch is optimized for offer pages and funnels — launch pages, waitlists, checkout intros, and post-purchase follow-ups. Many teams keep a main marketing site elsewhere and point campaign traffic here.",
  },
  {
    q: "Can agencies use FlowLaunch for clients?",
    a: "Studio includes client workspaces, approval flows, white-label publish links, and code export when you need to hand a page to an engineering team.",
  },
];

export default function Faq() {
  return (
    <section
      id="faq"
      className="border-b border-border bg-mist py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 lg:px-6">
        <div className="space-y-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            FAQ
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Answers before you start a trial.
          </h2>
          <p className="text-base text-muted-fg">
            Still unsure? Email support@flowlaunch.com — we typically reply
            within one business day.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group border-b border-border py-4 open:pb-5"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left font-display text-base font-semibold tracking-tight text-ink transition-colors duration-200 hover:text-teal">
                <span>{item.q}</span>
                <span
                  className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-muted-fg transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-10 text-sm leading-relaxed text-muted-fg">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
