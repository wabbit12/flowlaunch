import { motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Describe the offer",
    body: "Audience, problem, promise, price, and proof points. Plain language is enough — FlowLaunch maps it into page sections automatically.",
  },
  {
    step: "02",
    title: "Pick the funnel mode",
    body: "Launch, evergreen, waitlist, or live workshop. Each mode loads a narrative template and CTA pattern matched to that buyer journey.",
  },
  {
    step: "03",
    title: "Edit like a document",
    body: "Rewrite any line, swap section order, and regenerate variants. Layout stays clean while you focus on the message.",
  },
  {
    step: "04",
    title: "Publish and measure",
    body: "Connect your domain, turn on analytics, and run headline or CTA tests. Promote winners without leaving FlowLaunch.",
  },
];

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="border-b border-border bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            How it works
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Four steps from blank brief to booked calendar.
          </h2>
          <p className="text-base leading-relaxed text-muted-fg">
            Opinionated defaults keep you moving. You stay in control of voice,
            offer details, and when something goes live.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((item, index) => (
            <motion.li
              key={item.step}
              className="relative"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: reduceMotion ? 0 : index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className="font-display text-4xl font-semibold tracking-tight text-teal/25">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-fg">
                {item.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
