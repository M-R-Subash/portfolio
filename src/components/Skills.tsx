"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { softSkills, technicalSkills } from "./Data";

export default function Skills() {
  const [tab, setTab] = useState<"tech" | "soft">("tech");

  return (
    <section id="skills" className="px-6 py-24 sm:px-12 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-t border-black/15 pt-16 dark:border-white/15 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
            Capabilities
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
            Tools &amp; strengths.
          </h2>

          <div className="mt-8 inline-flex rounded-full border border-black/15 p-1 dark:border-white/15">
            <button
              type="button"
              onClick={() => setTab("tech")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                tab === "tech"
                  ? "bg-[#141517] text-[#f7f7f5] dark:bg-[#f2f2ef] dark:text-[#111215]"
                  : "text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white"
              }`}
            >
              Technical
            </button>
            <button
              type="button"
              onClick={() => setTab("soft")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                tab === "soft"
                  ? "bg-[#141517] text-[#f7f7f5] dark:bg-[#f2f2ef] dark:text-[#111215]"
                  : "text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white"
              }`}
            >
              Soft Skills
            </button>
          </div>
        </div>

        <div className="lg:col-span-8">
          {tab === "tech" ? (
            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.025 }}
                  className="group flex items-center gap-3 rounded-full border border-black/15 px-5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-black dark:border-white/15 dark:hover:border-white"
                >
                  <span className="text-lg opacity-80 transition-transform duration-300 group-hover:scale-110 [&>svg]:h-4 [&>svg]:w-4">
                    {skill.icon}
                  </span>
                  <span className="text-sm font-medium">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
              {softSkills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                >
                  <span className="text-base font-medium">{skill.name}</span>
                  <span className="text-sm text-black/60 dark:text-white/60">
                    {skill.description}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
