import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function Pricing() {
  const [billing, setBilling] = useState("monthly");
  const billingId = useId();
  const reduceMotion = useReducedMotion();
  const isYearly = billing === "yearly";

  const plans = [
    {
      name: "Starter",
      blurb: "Validate one offer with a polished funnel and clear basics.",
      priceMonthly: 29,
      priceYearly: 23,
      yearlyNote: "Billed yearly at $276. Save 21%.",
      features: [
        "Up to 3 live funnels",
        "AI draft + rewrite assist",
        "Core conversion analytics",
        "Custom domain",
      ],
      cta: "Start with Starter",
    },
    {
      name: "Growth",
      blurb: "For teams running launches and evergreen funnels side by side.",
      priceMonthly: 79,
      priceYearly: 63,
      yearlyNote: "Billed yearly at $756. Save 20%.",
      features: [
        "Unlimited funnels and pages",
        "A/B testing with auto-promote",
        "Audience segments & UTMs",
        "Brand kit + team seats (5)",
        "Priority email support",
      ],
      cta: "Start free trial",
      badge: "Most popular",
      featured: true,
    },
    {
      name: "Studio",
      blurb: "Agencies shipping client funnels with approvals and exports.",
      priceMonthly: 199,
      priceYearly: 159,
      yearlyNote: "Billed yearly at $1,908. Save 20%.",
      features: [
        "Client workspaces & approvals",
        "White-label publish links",
        "Code export for handoff",
        "Shared brand libraries",
        "Onboarding call + SLA",
      ],
      cta: "Talk to sales",
    },
  ];

  return (
    <section
      id="pricing"
      className="border-b border-border bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
              Pricing
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Pricing that scales with how often you launch.
            </h2>
            <p className="text-base leading-relaxed text-muted-fg">
              Every plan includes unlimited drafts, responsive layouts, and a
              14-day trial. Upgrade when publishing becomes a weekly habit.
            </p>
          </div>

          <fieldset className="flex items-center gap-3">
            <legend className="sr-only">Billing period</legend>
            <span
              className={`text-sm font-semibold ${
                !isYearly ? "text-ink" : "text-muted-fg"
              }`}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isYearly}
              aria-label="Toggle yearly billing"
              id={billingId}
              onClick={() => setBilling(isYearly ? "monthly" : "yearly")}
              className={`relative inline-flex h-8 w-14 cursor-pointer items-center rounded-full border px-0.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal ${
                isYearly
                  ? "border-teal bg-teal"
                  : "border-border bg-muted"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                  isYearly ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
            <span
              className={`text-sm font-semibold ${
                isYearly ? "text-ink" : "text-muted-fg"
              }`}
            >
              Yearly
              <span className="ml-2 inline-flex items-center text-xs font-semibold text-teal">
                Save ~20%
              </span>
            </span>
          </fieldset>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const price = isYearly ? plan.priceYearly : plan.priceMonthly;

            return (
              <motion.article
                key={plan.name}
                className={`relative flex h-full flex-col rounded-2xl border p-6 transition-shadow duration-200 ${
                  plan.featured
                    ? "border-ink bg-ink text-white shadow-lift"
                    : "border-border bg-mist hover:shadow-lift"
                }`}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: reduceMotion ? 0 : index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <p
                  className={`mb-3 min-h-[1rem] text-xs font-semibold uppercase tracking-[0.16em] ${
                    plan.featured ? "text-teal-bright" : "text-teal"
                  }`}
                >
                  {plan.badge || "\u00A0"}
                </p>

                <h3
                  className={`font-display text-xl font-semibold tracking-tight ${
                    plan.featured ? "text-white" : "text-ink"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    plan.featured ? "text-white/70" : "text-muted-fg"
                  }`}
                >
                  {plan.blurb}
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-semibold tracking-tight">
                    ${price}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.featured ? "text-white/60" : "text-muted-fg"
                    }`}
                  >
                    /mo
                  </span>
                </div>
                <p
                  className={`mt-1 text-xs ${
                    plan.featured ? "text-white/55" : "text-muted-fg"
                  }`}
                >
                  {isYearly
                    ? plan.yearlyNote
                    : "Billed monthly. Cancel anytime."}
                </p>

                <ul
                  className={`mt-6 flex-1 space-y-2.5 text-sm ${
                    plan.featured ? "text-white/80" : "text-muted-fg"
                  }`}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.featured ? "text-teal-bright" : "text-teal"
                        }`}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#faq"
                  className={`mt-8 inline-flex cursor-pointer items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                    plan.featured
                      ? "bg-ember text-white hover:bg-ember-hover"
                      : "bg-ink text-white hover:bg-ink-soft"
                  }`}
                >
                  {plan.cta}
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
