"use client";

import { motion } from "framer-motion";
import { educationData } from "./Data";

export default function Education() {
  return (
    <section id="education" className="px-6 py-24 sm:px-12 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-t border-black/15 pt-16 dark:border-white/15 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
            Education
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
            Academic foundation.
          </h2>
        </div>

        <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10 lg:col-span-8">
          {educationData.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-baseline"
            >
              <div>
                <h3 className="text-lg font-medium tracking-tight sm:text-xl">{entry.degree}</h3>
                <p className="mt-1 text-sm text-black/60 dark:text-white/60">{entry.institution}</p>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs text-black/50 dark:text-white/50">
                <span>{entry.year}</span>
                <span>·</span>
                <span>{entry.grade}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
