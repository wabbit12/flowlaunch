import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function ClosingCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80"
          alt="Team collaborating at a long table with laptops"
          fill
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-ink/88" />
      </div>

      <motion.div
        className="mx-auto max-w-3xl px-4 text-center lg:px-6"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Ship the next offer page this week — not next quarter.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/70">
          Start a trial, paste your brief, and publish a funnel your audience
          can buy from today. Keep iterating with analytics and tests built in.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#pricing"
            className="inline-flex cursor-pointer items-center rounded-full bg-ember px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ember-hover"
          >
            Start free trial
          </a>
          <a
            href="mailto:hello@flowlaunch.com"
            className="inline-flex cursor-pointer items-center rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/16"
          >
            Book a walkthrough
          </a>
        </div>
      </motion.div>
    </section>
  );
}
