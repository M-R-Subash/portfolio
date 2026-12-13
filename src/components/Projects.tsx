"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { PROJECTS } from "./Data";
import MagneticButton from "./home/MagneticButton";
import CircleFill from "./home/CircleFill";

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const selected = selectedIndex !== null ? PROJECTS[selectedIndex] : null;

  const cursorX = useMotionValue(-999);
  const cursorY = useMotionValue(-999);
  const smoothX = useSpring(cursorX, { stiffness: 260, damping: 26, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 260, damping: 26, mass: 0.35 });

  const velocityX = useVelocity(smoothX);
  const rawTilt = useTransform(velocityX, [-1800, 0, 1800], [-4.5, 0, 4.5]);
  const smoothTilt = useSpring(rawTilt, { stiffness: 220, damping: 24 });

  useEffect(() => {
    const onWindowMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", onWindowMove, { passive: true });
    return () => window.removeEventListener("mousemove", onWindowMove);
  }, [cursorX, cursorY]);

  const handleRowEnter = (index: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (hoveredIndex === null) {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      smoothX.jump(e.clientX);
      smoothY.jump(e.clientY);
    }
    setHoveredIndex(index);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") setSelectedIndex((i) => (i === null ? 0 : (i + 1) % PROJECTS.length));
      if (e.key === "ArrowLeft")
        setSelectedIndex((i) => (i === null ? 0 : (i - 1 + PROJECTS.length) % PROJECTS.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex]);

  return (
    <section id="projects" className="relative px-6 py-24 sm:px-12 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
            Selected Work ({PROJECTS.length})
          </p>
          <p className="hidden text-xs text-black/45 dark:text-white/45 sm:block">
            Hover to preview · Click for details
          </p>
        </div>

        {/* Clean hairline project rows */}
        <div className="border-t border-black/15 dark:border-white/15">
          {PROJECTS.map((project, index) => {
            const isDimmed = hoveredIndex !== null && hoveredIndex !== index;
            return (
              <button
                key={project.name}
                type="button"
                onClick={() => setSelectedIndex(index)}
                onMouseEnter={(e) => handleRowEnter(index, e)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group flex w-full flex-col justify-between gap-4 border-b border-black/15 py-9 text-left transition-opacity duration-300 dark:border-white/15 sm:flex-row sm:items-center sm:py-12 ${
                  isDimmed ? "opacity-35" : "opacity-100"
                }`}
              >
                <div className="flex items-baseline gap-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
                  <span className="font-mono text-xs text-black/40 dark:text-white/40">
                    0{index + 1}
                  </span>
                  <h2 className="text-3xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
                    {project.name}
                  </h2>
                </div>

                {/* Compact preview image on mobile where hover doesn't exist */}
                <div className="relative aspect-[16/8] w-full overflow-hidden rounded-xl bg-black/5 dark:bg-white/5 md:hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    quality={90}
                    sizes="92vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex items-center justify-between gap-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:group-hover:-translate-x-3">
                  <span className="text-sm text-black/55 dark:text-white/55">{project.tools}</span>
                  <span
                    aria-hidden="true"
                    className="text-lg text-black/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-current dark:text-white/40"
                  >
                    ↗
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating cursor-following studio preview on desktop */}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY, rotate: reduceMotion ? 0 : smoothTilt }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
      >
        <motion.div
          initial={false}
          animate={{
            scale: hoveredIndex !== null ? 1 : 0.85,
            opacity: hoveredIndex !== null ? 1 : 0,
          }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-black/10 bg-[#f7f7f5]/95 p-2.5 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.45)] backdrop-blur-xl dark:border-white/15 dark:bg-[#18191e]/95"
        >
          <div className="flex items-center gap-2 px-1.5 pb-2">
            <span className="h-2 w-2 rounded-full bg-[#3b66f5]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/60 dark:text-white/60">
              0{(hoveredIndex ?? 0) + 1} · {PROJECTS[hoveredIndex ?? 0]?.name}
            </span>
          </div>

          <div className="relative aspect-[16/8] w-full overflow-hidden rounded-xl bg-zinc-900">
            <div
              className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
              style={{
                transform: `translateY(-${(hoveredIndex ?? 0) * 100}%)`,
              }}
            >
              {PROJECTS.map((project) => (
                <div key={project.name} className="relative h-full w-full">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    quality={95}
                    sizes="800px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Clean Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl bg-[#f7f7f5] text-[#141517] shadow-2xl dark:bg-[#17181c] dark:text-[#f2f2ef]"
            >
              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[16/8] w-full overflow-hidden bg-black/10"
              >
                <Image
                  src={selected.image}
                  alt={selected.name}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </a>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-black/50 dark:text-white/50">
                      0{(selectedIndex ?? 0) + 1} / 0{PROJECTS.length} · {selected.tools}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-medium tracking-tight sm:text-3xl">
                      {selected.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close modal"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/15 text-sm transition-colors hover:bg-black hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-black"
                  >
                    ✕
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-black/70 dark:text-white/70 sm:text-base">
                  {selected.description}
                </p>

                {selected.highlight && (
                  <p className="mt-4 border-l-2 border-[#3b66f5] pl-3.5 text-xs leading-relaxed text-black/65 dark:text-white/65 sm:text-sm">
                    <span className="font-medium text-black dark:text-white">Highlight: </span>
                    {selected.highlight}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((i) => (i === null ? 0 : (i - 1 + PROJECTS.length) % PROJECTS.length))
                      }
                      aria-label="Previous project"
                      className="rounded-full border border-black/15 px-3.5 py-2 text-xs font-medium transition-colors hover:bg-black hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-black"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((i) => (i === null ? 0 : (i + 1) % PROJECTS.length))
                      }
                      aria-label="Next project"
                      className="rounded-full border border-black/15 px-3.5 py-2 text-xs font-medium transition-colors hover:bg-black hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-black"
                    >
                      Next →
                    </button>
                  </div>

                  <MagneticButton strength={0.2}>
                    <a
                      href={selected.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#141517] px-6 py-3 text-sm font-medium text-[#f7f7f5] transition-colors duration-300 hover:text-white dark:bg-[#f2f2ef] dark:text-[#111215] dark:hover:text-white"
                    >
                      <CircleFill className="bg-[#3b66f5]" />
                      <span className="relative z-10 flex items-center gap-2">
                        Visit Live Site <span aria-hidden="true">↗</span>
                      </span>
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
