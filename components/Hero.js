import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=2400&q=80"
          alt="Product team collaborating around laptops in a bright studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/78 to-ink/45" />
        <div className="grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />
      </div>

      <div className="mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:pb-20 sm:pt-32 lg:px-6 lg:pb-24">
        <motion.div
          className="max-w-2xl space-y-6 text-white"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            FlowLaunch
          </p>
          <h1 className="max-w-xl text-balance text-2xl font-medium leading-snug tracking-tight text-white/95 sm:text-3xl lg:text-[2.15rem] lg:leading-snug">
            Turn a rough offer brief into a live, conversion-ready funnel before
            the day ends.
          </h1>
          <p className="max-w-lg text-pretty text-base leading-relaxed text-white/75 sm:text-lg">
            FlowLaunch drafts your landing page, checkout flow, and follow-up
            sequence from one product description — then keeps layout, copy,
            and analytics in sync as you iterate.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#pricing"
              className="inline-flex cursor-pointer items-center rounded-full bg-ember px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ember-hover"
            >
              Start 14-day free trial
            </a>
            <a
              href="#product"
              className="inline-flex cursor-pointer items-center rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/18"
            >
              See how it works
            </a>
          </div>
          <p className="text-sm text-white/55">
            No credit card to start · Publish on your domain · Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}
