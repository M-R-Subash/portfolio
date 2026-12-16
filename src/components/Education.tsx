"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { educationData } from "./Data";
import { LuPlus } from "react-icons/lu";

export default function Education() {
  const [openId, setOpenId] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section id="education" className="px-6 py-24 sm:px-12 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-t border-black/15 pt-16 dark:border-white/15 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
            Education
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
            Academic foundation.
          </h2>
        </div>

        <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10 lg:col-span-8">
          {educationData.map((entry, idx) => {
            const hasDetails = Boolean(entry.projects?.length || entry.description);
            const isOpen = openId === entry.id;

            return (
              <motion.div
                key={entry.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="py-6"
              >
                <button
                  type="button"
                  disabled={!hasDetails}
                  onClick={() => hasDetails && setOpenId(isOpen ? null : entry.id)}
                  aria-expanded={hasDetails ? isOpen : undefined}
                  className="group flex w-full flex-col justify-between gap-3 text-left sm:flex-row sm:items-baseline"
                >
                  <div>
                    <h3 className="text-lg font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                      {entry.degree}
                    </h3>
                    <p className="mt-1 text-sm text-black/60 dark:text-white/60">
                      {entry.institution}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-xs text-black/50 dark:text-white/50">
                    <span>{entry.year}</span>
                    <span>·</span>
                    <span>{entry.grade}</span>
                    {hasDetails && (
                      <span
                        aria-hidden="true"
                        className={`ml-1 inline-flex h-4 w-4 items-center justify-center text-black/45 transition-transform duration-300 group-hover:text-current dark:text-white/45 ${
                          isOpen ? "rotate-45" : "rotate-0"
                        }`}
                      >
                        <LuPlus className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && hasDetails && (
                    <motion.div
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-2 border-l border-black/15 pl-4 text-sm text-black/65 dark:border-white/15 dark:text-white/65">
                        {entry.description && <p>{entry.description}</p>}
                        {entry.projects?.map((proj) => (
                          <p key={proj}>{proj}</p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
