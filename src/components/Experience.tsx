"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { experienceData, type TimelineEntry } from "./Data";

type ExperienceEntryProps = {
  item: TimelineEntry;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  reduceMotion: boolean | null;
};

function ExperienceEntry({
  item,
  index,
  total,
  scrollYProgress,
  reduceMotion,
}: ExperienceEntryProps) {
  const start = index / total;
  const end = (index + 1) / total;
  const lineScale = useTransform(scrollYProgress, [start, end], [0, 1], {
    clamp: true,
  });

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
        <div>
          <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">{item.degree}</h3>
          <p className="mt-1 text-base text-black/60 dark:text-white/60">{item.institution}</p>
        </div>
        <span className="font-mono text-xs text-black/50 dark:text-white/50">{item.year}</span>
      </div>

      {item.projects && (
        <div className="relative mt-8 pl-6">
          {/* Track + sequential scroll-linked progress line */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 w-px bg-black/10 dark:bg-white/10"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduceMotion ? 1 : lineScale }}
            className="absolute bottom-0 left-0 top-0 w-[1.5px] origin-top bg-[#3b66f5]"
          />

          <ul className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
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
        </div>
      )}
    </motion.div>
  );
}

export default function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 55%"],
  });

  return (
    <section id="experience" className="px-6 py-24 sm:px-12 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-t border-black/15 pt-16 dark:border-white/15 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
            Experience
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
            Where I&apos;ve been building.
          </h2>
        </div>

        <div ref={listRef} className="space-y-12 lg:col-span-8">
          {experienceData.map((item, idx) => (
            <ExperienceEntry
              key={item.id}
              item={item}
              index={idx}
              total={experienceData.length}
              scrollYProgress={scrollYProgress}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
