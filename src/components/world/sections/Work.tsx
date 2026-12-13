"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";
import { experienceData, educationData } from "@/components/Data";

const ENTRIES = [
  ...experienceData.map((entry) => ({ ...entry, kind: "work" as const })),
  ...educationData.map((entry) => ({ ...entry, kind: "study" as const })),
];

export default function Work() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const railScale = useTransform(scrollYProgress, [0.15, 0.75], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} id="work" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto grid w-full max-w-[1180px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <motion.div style={{ y: titleY }} className="lg:sticky lg:top-32 lg:self-start">
          <p className="j-mono text-[10px] text-sky-300/80">02 / the route</p>
          <h2 className="mt-4 text-[clamp(2.6rem,6vw,4.6rem)] font-black leading-[0.9] tracking-[-0.03em]">
            TIME,
            <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(190,210,245,0.45)" }}>
              LOGGED
            </span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300/75">
            Where I worked and where I studied. Click a card to open the short version of
            what I did there.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="j-chip">2020 → now</span>
            <span className="j-chip">1 role</span>
            <span className="j-chip">4 schools</span>
          </div>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[7px] top-2 h-full w-px bg-white/8" />
          <motion.div
            style={{ scaleY: railScale }}
            className="absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-sky-400 via-violet-400 to-emerald-300"
          />

          <div className="space-y-3">
            {ENTRIES.map((entry, index) => {
              const isOpen = open === index;
              return (
                <motion.article
                  key={`${entry.kind}-${entry.id}`}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: index * 0.04 }}
                  className="relative pl-10"
                >
                  <span
                    className={`absolute left-0 top-6 flex h-[15px] w-[15px] items-center justify-center rounded-full border transition-colors duration-300 ${
                      isOpen
                        ? "border-sky-400 bg-sky-400 shadow-[0_0_18px_rgba(124,196,255,0.8)]"
                        : "border-white/25 bg-[#0a0f19]"
                    }`}
                  >
                    <span className="h-1 w-1 rounded-full bg-[#05060a]" />
                  </span>

                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className={`j-card w-full p-5 text-left transition-colors duration-300 ${
                      isOpen ? "border-sky-400/40" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="j-mono text-[8px] text-slate-500">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`j-mono rounded-full border px-2 py-0.5 text-[8px] ${
                              entry.kind === "work"
                                ? "border-emerald-400/30 text-emerald-300/90"
                                : "border-sky-400/30 text-sky-300/90"
                            }`}
                          >
                            {entry.kind === "work" ? "work" : "study"}
                          </span>
                          <span className="j-mono text-[8px] text-slate-500">{entry.year}</span>
                        </div>
                        <h3 className="mt-2 truncate text-lg font-bold tracking-tight text-slate-100">
                          {entry.degree}
                        </h3>
                        <p className="truncate text-xs text-slate-400">{entry.institution}</p>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="j-mono rounded border border-white/10 px-2 py-1 text-[9px] text-slate-300">
                          {entry.grade}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          {isOpen ? <FaMinus /> : <FaPlus />}
                        </span>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 border-t border-white/10 pt-4">
                            {entry.description && (
                              <p className="text-xs leading-relaxed text-slate-300/80">
                                {entry.description}
                              </p>
                            )}
                            {entry.projects && entry.projects.length > 0 && (
                              <ul className="mt-2 space-y-1.5">
                                {entry.projects.map((item) => (
                                  <li
                                    key={item}
                                    className="flex gap-2 text-xs leading-relaxed text-slate-300/80"
                                  >
                                    <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            )}
                            {entry.subjects && entry.subjects.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-2">
                                {entry.subjects.map((item) => (
                                  <span
                                    key={item}
                                    className="j-mono rounded border border-white/10 px-2 py-1 text-[8px] text-slate-400"
                                  >
                                    {item}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
