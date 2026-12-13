"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { technicalSkills } from "@/components/Data";
import Tilt from "../Tilt";

type Filter = "all" | "frontend" | "cms" | "tools";

const GROUPS: Record<Exclude<Filter, "all">, string[]> = {
  frontend: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Tailwind", "Bootstrap"],
  cms: ["WordPress", "Elementor", "WooCommerce", "Shopify"],
  tools: ["GitHub"],
};

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "cms", label: "CMS / Shop" },
  { id: "tools", label: "Workflow" },
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const list =
    filter === "all"
      ? technicalSkills
      : technicalSkills.filter((skill) => GROUPS[filter].includes(skill.name));

  return (
    <section ref={ref} id="skills" className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-36">
      <motion.div
        style={{ y: drift }}
        className="j-aura pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40"
      />

      <div className="relative mx-auto w-full max-w-[1180px]">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="j-mono text-[10px] text-violet-300/80">03 / the toolkit</p>
            <h2 className="mt-4 text-[clamp(2.6rem,6vw,4.6rem)] font-black leading-[0.9] tracking-[-0.03em]">
              TOOLS I
              <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(190,210,245,0.45)" }}>
                USE DAILY
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`j-mono rounded-full border px-4 py-2 text-[9px] transition-all duration-300 ${
                  filter === item.id
                    ? "border-sky-300 bg-sky-300 text-[#05060a]"
                    : "border-white/15 text-slate-400 hover:border-white/40 hover:text-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {list.map((skill) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Tilt className="j-card group h-full p-4">
                <div className="flex items-start justify-between">
                  <span className="flex h-8 w-8 items-center justify-center border border-white/10 bg-white/5 [&>svg]:text-lg">
                    {skill.icon}
                  </span>
                  <span className="j-mono text-[8px] text-slate-500">
                    {String(skill.level).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-slate-200">
                  {skill.name.toUpperCase()}
                </p>

                <div className="mt-3 h-px w-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="h-px bg-gradient-to-r from-sky-400 via-violet-400 to-emerald-300"
                  />
                </div>
              </Tilt>
            </motion.div>
          ))}
        </motion.div>

        <p className="j-mono mt-6 text-[9px] text-slate-500">
          {list.length} of {technicalSkills.length} shown — tap a filter to change the view
        </p>
      </div>
    </section>
  );
}
