export default function Faq() {
  const faqs = [
    {
      q: "Is FlowLaunch a real product?",
      a: "For the purposes of this portfolio piece, FlowLaunch is a fictional product used to demonstrate frontend, UX, and copywriting skills. The layout and copy are structured exactly like production marketing sites.",
    },
    {
      q: "Can I hook this landing page up to a real backend?",
      a: "Yes. The page is built in Next.js and can consume any REST or GraphQL API. You could wire forms to your CRM, replace static pricing with live plans, or attach analytics in a few lines of code.",
    },
    {
      q: "How does this demo showcase responsive behavior?",
      a: "Every section uses a mobile‑first grid and flexbox system. Try resizing the viewport from 320px up to large desktop; cards, pricing, and layout all reflow without breaking the visual rhythm.",
    },
    {
      q: "How was AI used to build this?",
      a: "The code was written with the help of an AI‑assisted editor (Cursor) plus an LLM, then refined manually to ensure clean structure, readable class names, and predictable spacing scales.",
    },
  ];

  return (
    <section
      id="faq"
      className="border-b border-slate-200 bg-slate-50 py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-4xl px-4 lg:px-6 animate-fade-in-soft">
        <div className="space-y-2 text-center">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Questions you might have.
          </h2>
          <p className="text-sm text-slate-600">
            If you&apos;re reviewing this as part of a hiring process, these answers are written
            with you in mind.
          </p>
        </div>
        <div className="mt-6 space-y-4 text-sm">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-slate-200 bg-white px-4 py-3"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-left text-sm font-semibold text-slate-900">
                <span>{item.q}</span>
                <span className="shrink-0 text-xs text-slate-500 group-open:rotate-90">
                  &rsaquo;
                </span>
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

