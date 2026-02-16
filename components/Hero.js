import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-white to-sky-50/60">
      <motion.div
        className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 lg:flex-row lg:items-center lg:py-16"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-700">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-sky-500 text-[9px] text-white">
              AI
            </span>
            <span className="uppercase tracking-[0.16em]">
              Funnel launchpad for creators
            </span>
          </div>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Launch a conversion‑ready funnel in an afternoon,{" "}
            <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
              without a dev team.
            </span>
          </h1>
          <p className="text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
            FlowLaunch is an AI‑powered landing page and funnel studio for course creators
            and SaaS founders. Describe your offer once, and we generate a responsive,
            on‑brand funnel — headlines, sections, layout, and all.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold tracking-tight text-white shadow-sm hover:bg-slate-800">
              Start 14‑day free trial
              <span className="text-[11px] text-slate-300">No credit card</span>
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm hover:bg-slate-50">
              Watch 2‑minute tour
            </button>
          </div>
          <dl className="mt-3 grid max-w-md grid-cols-2 gap-4 text-xs text-slate-600">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Teams launched
              </dt>
              <dd className="text-base font-semibold text-slate-900">1,200+</dd>
              <dd className="text-[11px] text-slate-500">
                From solo founders to product‑market‑fit SaaS.
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Avg. build time
              </dt>
              <dd className="text-base font-semibold text-slate-900">&lt; 3 hours</dd>
              <dd className="text-[11px] text-slate-500">
                From idea to ready‑to‑ship funnel draft.
              </dd>
            </div>
          </dl>
        </div>
        <motion.div
          className="relative flex-1"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-sky-200/70 via-indigo-100/60 to-white blur-3xl"
            animate={{ opacity: [0.5, 0.9, 0.6], y: [0, -4, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="relative mx-auto w-full max-w-md rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-[0_18px_60px_rgba(15,23,42,0.09)]"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-white">
                  FL
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-slate-900">
                    Creator Funnel · Wellness Course
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Hero + social proof + guarantee
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live preview
              </span>
            </div>
            <motion.div
              className="mt-4 space-y-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="space-y-1">
                <p className="text-sm font-semibold leading-tight text-slate-900">
                  Feel calmer in 10 minutes a day — without forcing “perfect” habits.
                </p>
                <p className="text-[11px] leading-snug text-slate-600">
                  A 14‑day guided reset for busy creators. Short lessons, gentle routines, and a
                  simple plan you’ll actually follow.
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-700">
                    14 days
                  </span>
                  <span className="inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                    Mobile friendly
                  </span>
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    Money‑back guarantee
                  </span>
                </div>
              </div>
              <div className="overflow-hidden rounded-lg border border-slate-100 bg-white shadow-sm">
                <Image
                  src="/images/wellness-preview.svg"
                  alt="Preview image of a wellness course funnel page"
                  width={1200}
                  height={600}
                  className="h-24 w-full object-cover sm:h-28"
                  priority
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg border border-slate-100 bg-white p-2 shadow-sm">
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-50 text-sky-700">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <path d="M12 20V10" />
                        <path d="M18 20V4" />
                        <path d="M6 20v-6" />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-slate-900">
                        Tiny lessons
                      </p>
                      <p className="text-[10px] leading-snug text-slate-600">
                        10 min/day
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-100 bg-white p-2 shadow-sm">
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <path d="M20 7L10 17l-5-5" />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-slate-900">
                        Gentle plan
                      </p>
                      <p className="text-[10px] leading-snug text-slate-600">
                        No perfection
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-100 bg-white p-2 shadow-sm">
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-700">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <path d="M12 3l8 4.5v9L12 21 4 16.5v-9L12 3z" />
                        <path d="M12 12l8-4.5" />
                        <path d="M12 12v9" />
                        <path d="M12 12L4 7.5" />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-slate-900">
                        Templates
                      </p>
                      <p className="text-[10px] leading-snug text-slate-600">
                        Copy + layout
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-white px-3 py-2 text-[11px] text-slate-600 shadow-sm">
                <span className="font-semibold text-slate-900">$49</span>
                <span className="text-slate-500">One‑time</span>
                <span className="ml-auto inline-flex items-center rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-white">
                  Get instant access
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 text-[11px] text-slate-600 shadow-sm">
                <span>“We built our first profitable funnel in a weekend.”</span>
                <span className="font-semibold text-slate-900">— Luma Studio</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

