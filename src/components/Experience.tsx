"use client";

import { motion } from "framer-motion";
import { experienceData } from "./Data";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24 sm:px-12 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-t border-black/15 pt-16 dark:border-white/15 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
            Experience
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
            Where I&apos;ve been building.
          </h2>
        </div>

        <div className="space-y-12 lg:col-span-8">
          {experienceData.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-base text-black/60 dark:text-white/60">
                    {item.institution}
                  </p>
                </div>
                <span className="font-mono text-xs text-black/50 dark:text-white/50">
                  {item.year}
                </span>
              </div>

              {item.projects && (
                <ul className="mt-8 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
                  {item.projects.map((bullet, idx) => (
                    <li
                      key={bullet}
                      className="flex items-baseline gap-6 py-4 text-sm leading-relaxed text-black/75 dark:text-white/75 sm:text-base"
                    >
                      <span className="font-mono text-xs text-black/35 dark:text-white/35">
                        0{idx + 1}
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
