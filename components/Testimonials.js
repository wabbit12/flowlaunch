import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const quotes = [
  {
    quote:
      "We replaced a three-week agency sprint with a Thursday afternoon in FlowLaunch. The first webinar page converted at 18% on cold traffic.",
    name: "Maya Chen",
    role: "Founder, Lumen Cohort",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "Our team ships a new offer page every sprint. Copy suggestions are strong enough to publish, and A/B winners are obvious within a week.",
    name: "Jordan Hale",
    role: "Head of Growth, ParcelOps",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "I run three courses. FlowLaunch keeps each funnel on-brand without me hiring a designer for every launch window.",
    name: "Priya Nair",
    role: "Instructor, Northline Courses",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
];

export default function Testimonials() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="customers"
      className="border-b border-border bg-mist py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            Customers
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Built for people who launch on a schedule.
          </h2>
          <p className="text-base leading-relaxed text-muted-fg">
            Course creators, boutique SaaS teams, and agencies use FlowLaunch
            when speed and clarity matter more than reinventing the layout.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {quotes.map((item, index) => (
            <motion.figure
              key={item.name}
              className="flex h-full flex-col justify-between border-t border-border pt-6"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: reduceMotion ? 0 : index * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <blockquote className="text-base leading-relaxed text-ink">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">{item.name}</p>
                  <p className="text-xs text-muted-fg">{item.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
