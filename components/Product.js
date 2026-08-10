import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const capabilities = [
  {
    title: "Brief-to-page drafting",
    body: "Paste who you sell to, the promise, and the offer stack. FlowLaunch writes headlines, section copy, and CTA variants tuned for your buyer — not generic filler.",
  },
  {
    title: "Funnel structure that holds",
    body: "Every page ships with a narrative arc: promise, proof, unpack, close. Sections reflow for mobile without losing the sales logic.",
  },
  {
    title: "Live experiments, not guesswork",
    body: "Spin A/B variants on headlines and CTAs, watch conversion by traffic source, and promote winners without redeploying code.",
  },
];

export default function Product() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="product" className="border-b border-border bg-mist py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <motion.div
            className="space-y-5"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
              Product
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              One studio for the page, the offer, and the proof.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-muted-fg">
              FlowLaunch is built for founders who outgrow Notion docs and Canva
              templates but do not want a full design sprint for every launch.
              Describe the offer once; we keep structure, messaging, and
              measurement aligned.
            </p>
            <ul className="space-y-6 pt-2">
              {capabilities.map((item) => (
                <li key={item.title} className="border-t border-border pt-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-fg">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] sm:aspect-[5/4] lg:aspect-[4/5]"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80"
              alt="Laptop displaying marketing analytics charts on a wooden desk"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <p className="font-display text-lg font-semibold text-white">
                Draft → refine → publish
              </p>
              <p className="mt-1 max-w-sm text-sm text-white/80">
                Average time from first brief to first live page: under three
                hours for solo founders.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
