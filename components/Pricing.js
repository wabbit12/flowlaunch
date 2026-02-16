import { useId, useState } from "react";
import { motion } from "framer-motion";

export default function Pricing() {
  const [billing, setBilling] = useState("monthly"); // "monthly" | "yearly"
  const [selectedPlan, setSelectedPlan] = useState("Growth");
  const billingId = useId();

  const plans = [
    {
      name: "Starter",
      blurb: "Launch your first funnel and validate a single offer.",
      priceMonthly: 19,
      priceYearly: 15, // effective monthly when billed yearly
      yearlyNote: "Billed yearly ($180). Save 21%.",
      features: ["Up to 3 live funnels", "Preset funnel templates", "Basic conversion analytics"],
      cta: "Try Starter",
      variant: "outline",
    },
    {
      name: "Growth",
      blurb: "For teams running multiple launches and evergreen funnels.",
      priceMonthly: 49,
      priceYearly: 39,
      yearlyNote: "Billed yearly ($468). Save 20%.",
      features: [
        "Unlimited funnels and pages",
        "AI copy suggestions and rewrites",
        "A/B testing with simple winners",
        "Custom domains & white‑labeling",
      ],
      cta: "Start free trial",
      variant: "featured",
      badge: "Most popular",
    },
    {
      name: "Studio",
      blurb: "For agencies shipping funnels for multiple clients per month.",
      priceMonthly: 129,
      priceYearly: 99,
      yearlyNote: "Billed yearly ($1188). Save 23%.",
      features: ["Client workspaces & approvals", "Export to production code", "Priority support & onboarding"],
      cta: "Talk to sales",
      variant: "outline",
    },
  ];

  const isYearly = billing === "yearly";

  return (
    <section
      id="pricing"
      className="border-b border-slate-200 bg-white py-10 sm:py-12 lg:py-14"
    >
      <motion.div
        className="mx-auto max-w-6xl px-4 lg:px-6"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Simple, creator‑friendly pricing.
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              Start for free, then upgrade when launching funnels becomes your weekly habit.
              Every plan includes unlimited drafts, responsive layouts, and built‑in A/B
              testing.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="text-xs text-slate-500">
              <span className="font-semibold text-slate-800">14‑day free trial</span>
              <span> · Cancel anytime · No credit card up front</span>
            </p>
            <fieldset className="flex items-center gap-3">
              <legend className="sr-only">Billing period</legend>
              <label
                htmlFor={`${billingId}-monthly`}
                className={`text-xs font-semibold ${
                  billing === "monthly" ? "text-slate-900" : "text-slate-500"
                }`}
              >
                Monthly
              </label>

              <button
                type="button"
                role="switch"
                aria-checked={isYearly}
                aria-label="Toggle yearly billing"
                onClick={() => setBilling(isYearly ? "monthly" : "yearly")}
                className={`relative inline-flex h-7 w-12 items-center rounded-full border px-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isYearly
                    ? "border-sky-300 bg-sky-600"
                    : "border-slate-200 bg-slate-100"
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${
                    isYearly ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>

              <label
                htmlFor={`${billingId}-yearly`}
                className={`text-xs font-semibold ${
                  isYearly ? "text-slate-900" : "text-slate-500"
                }`}
              >
                Yearly{" "}
                <span className="ml-1 inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  Save ~20%
                </span>
              </label>

              <input
                id={`${billingId}-monthly`}
                type="radio"
                name={`${billingId}-billing`}
                className="sr-only"
                checked={billing === "monthly"}
                onChange={() => setBilling("monthly")}
              />
              <input
                id={`${billingId}-yearly`}
                type="radio"
                name={`${billingId}-billing`}
                className="sr-only"
                checked={billing === "yearly"}
                onChange={() => setBilling("yearly")}
              />
            </fieldset>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => {
            const price = isYearly ? plan.priceYearly : plan.priceMonthly;
            const period = isYearly ? "/mo" : "/month";
            const isSelected = selectedPlan === plan.name;

            const cardClass = isSelected
              ? "relative flex h-full flex-col gap-4 rounded-2xl border border-sky-500/70 bg-gradient-to-b from-sky-50 to-white p-5 text-sm shadow-[0_18px_45px_rgba(56,189,248,0.25)] transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:border-sky-500/80 hover:shadow-[0_20px_60px_rgba(56,189,248,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              : "relative flex h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-sm transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400";

            const buttonClass =
              isSelected
                ? "mt-2 inline-flex items-center justify-center rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-slate-800"
                : "mt-2 inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm hover:bg-slate-50";

            return (
              <motion.article
                key={plan.name}
                className={cardClass}
                layout
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => setSelectedPlan(plan.name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedPlan(plan.name);
                  }
                }}
              >
                {plan.badge ? (
                  <div className="absolute -top-2 right-4 rounded-full bg-sky-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-50">
                    {plan.badge}
                  </div>
                ) : null}
                {isSelected ? (
                  <div className="absolute -top-2 left-4 rounded-full bg-sky-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-700">
                    Selected
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{plan.name}</h3>
                    <p className="text-xs text-slate-600">{plan.blurb}</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-semibold text-slate-900">${price}</span>
                      <span className="text-xs text-slate-500">{period}</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {isYearly ? plan.yearlyNote : "Billed monthly. Cancel anytime."}
                    </p>
                  </div>

                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`${buttonClass} mt-2`}
                  onClick={(e) => {
                    // Keep card selection behavior; CTA can be wired later.
                    e.stopPropagation();
                    setSelectedPlan(plan.name);
                  }}
                >
                  {plan.cta}
                </button>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

