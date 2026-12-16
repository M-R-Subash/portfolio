"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { softSkills, technicalSkills } from "./Data";

const TECH_GROUPS = [
  {
    num: "01",
    title: "Full Stack & Core",
    names: ["Next.js", "React", "TypeScript", "Prisma", "SQL", "JavaScript", "GitHub"],
  },
  {
    num: "02",
    title: "UI & Styling",
    names: ["Tailwind", "CSS3", "Bootstrap", "HTML5"],
  },
  {
    num: "03",
    title: "CMS & E-Commerce",
    names: ["WordPress", "Elementor", "WooCommerce", "Shopify"],
  },
];

const SKILL_BY_NAME = new Map(technicalSkills.map((s) => [s.name, s]));

export default function Skills() {
  const [tab, setTab] = useState<"tech" | "soft">("tech");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="px-6 py-24 sm:px-12 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-t border-black/15 pt-16 dark:border-white/15 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
            Capabilities
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
            Tools &amp; strengths.
          </h2>

          <div className="mt-8 inline-flex rounded-full border border-black/15 p-1 dark:border-white/15">
            {(
              [
                { id: "tech", label: "Technical" },
                { id: "soft", label: "Soft Skills" },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-300 ${
                    active
                      ? "text-[#f7f7f5] dark:text-[#111215]"
                      : "text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#141517] dark:bg-[#f2f2ef]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 min-h-[2.75rem]">
            <AnimatePresence mode="wait">
              {tab === "tech" && hoveredSkill && SKILL_BY_NAME.get(hoveredSkill) ? (
                <motion.p
                  key={hoveredSkill}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="border-l-2 border-[#3b66f5] pl-3 text-xs leading-relaxed text-black/65 dark:text-white/65"
                >
                  <span className="font-medium text-black dark:text-white">{hoveredSkill}: </span>
                  {SKILL_BY_NAME.get(hoveredSkill)?.proof}
                </motion.p>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-black/40 dark:text-white/40"
                >
                  {tab === "tech"
                    ? "Hover or tap any skill to see where it shipped."
                    : "Core team & delivery habits."}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:col-span-8 lg:min-h-[370px]">
          <AnimatePresence mode="wait">
            {tab === "tech" ? (
              <motion.div
                key="tech"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10 lg:grid lg:h-[370px] lg:grid-rows-3"
              >
                {TECH_GROUPS.map((group) => (
                  <div
                    key={group.num}
                    className="grid grid-cols-1 gap-5 py-7 sm:grid-cols-12 sm:items-center lg:py-0"
                  >
                    <div className="flex items-baseline gap-3 sm:col-span-4">
                      <span className="font-mono text-xs text-black/35 dark:text-white/35">
                        {group.num}
                      </span>
                      <span className="text-sm font-medium text-black/60 dark:text-white/60">
                        {group.title}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-7 gap-y-4 sm:col-span-8">
                      {group.names.map((name) => {
                        const skill = SKILL_BY_NAME.get(name);
                        if (!skill) return null;
                        const isHovered = hoveredSkill === skill.name;
                        const isDimmed = hoveredSkill !== null && !isHovered;

                        return (
                          <button
                            key={skill.name}
                            type="button"
                            onClick={() =>
                              setHoveredSkill((prev) => (prev === skill.name ? null : skill.name))
                            }
                            onMouseEnter={() => setHoveredSkill(skill.name)}
                            onMouseLeave={() => setHoveredSkill(null)}
                            onFocus={() => setHoveredSkill(skill.name)}
                            onBlur={() => setHoveredSkill(null)}
                            aria-pressed={isHovered}
                            className={`group relative flex items-center gap-2.5 pb-1.5 text-left transition-opacity duration-300 ${
                              isDimmed ? "opacity-35" : "opacity-100"
                            }`}
                          >
                            <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 [&>svg]:h-4 [&>svg]:w-4">
                              {skill.icon}
                            </span>
                            <span className="text-base font-medium tracking-tight sm:text-lg">
                              {skill.name}
                            </span>

                            {/* Animated accent underline when active or hovered */}
                            <span
                              className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[#3b66f5] transition-transform duration-300 ${
                                isHovered
                                  ? "scale-x-100"
                                  : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="soft"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10 lg:grid lg:h-[370px] lg:grid-rows-5"
              >
                {softSkills.map((skill, idx) => (
                  <div
                    key={skill.name}
                    className="group flex flex-col justify-between gap-2 py-5 transition-opacity duration-300 sm:flex-row sm:items-center lg:py-0"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="font-mono text-xs text-black/35 dark:text-white/35">
                        0{idx + 1}
                      </span>
                      <span className="text-[#3b66f5]/80 transition-transform duration-300 group-hover:scale-110 [&>svg]:h-4 [&>svg]:w-4">
                        {skill.icon}
                      </span>
                      <span className="text-base font-medium tracking-tight sm:text-lg">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-sm text-black/60 dark:text-white/60">
                      {skill.description}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
