"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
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
import { useDialogTrap } from "./home/useDialogTrap";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuX } from "react-icons/lu";

const CARD_VARIANTS = {
  enter: (dir: number) => ({
    x: dir > 0 ? 64 : -64,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -64 : 64,
    opacity: 0,
    scale: 0.96,
  }),
};

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const reduceMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);

  const selected = selectedIndex !== null ? PROJECTS[selectedIndex] : null;
  useDialogTrap(selected !== null, modalRef);

  const stepProject = useCallback((delta: 1 | -1) => {
    setDirection(delta);
    setSelectedIndex((i) =>
      i === null ? 0 : (i + delta + PROJECTS.length) % PROJECTS.length,
    );
  }, []);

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

    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      setExpandedIndex(index);
    }, 2000);
  };

  const handleRowLeave = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setHoveredIndex(null);
    setExpandedIndex(null);
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") stepProject(1);
      if (e.key === "ArrowLeft") stepProject(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, stepProject]);

  return (
    <section id="projects" className="relative px-6 py-24 sm:px-12 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
            Selected Work ({PROJECTS.length})
          </h2>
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
                onClick={() => {
                  if (hoverTimerRef.current !== null) {
                    window.clearTimeout(hoverTimerRef.current);
                    hoverTimerRef.current = null;
                  }
                  setExpandedIndex(null);
                  setSelectedIndex(index);
                }}
                onMouseEnter={(e) => handleRowEnter(index, e)}
                onMouseLeave={handleRowLeave}
                className={`group flex w-full flex-col justify-between gap-4 border-b border-black/15 py-9 text-left transition-opacity duration-300 dark:border-white/15 sm:flex-row sm:items-center sm:py-12 ${
                  isDimmed ? "opacity-35" : "opacity-100"
                }`}
              >
                <div className="flex items-baseline gap-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
                  <span className="font-mono text-xs text-black/40 dark:text-white/40">
                    0{index + 1}
                  </span>
                  <span className="text-3xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
                    {project.name}
                  </span>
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
                  <span className="text-black/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-current dark:text-white/40">
                    <LuArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating cursor-following studio preview on desktop (expands smoothly after 2s hover) */}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY, rotate: reduceMotion ? 0 : smoothTilt }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
      >
        <motion.div
          initial={false}
          animate={{
            width: expandedIndex !== null && expandedIndex === hoveredIndex ? 540 : 440,
            scale: hoveredIndex !== null ? 1 : 0.85,
            opacity: hoveredIndex !== null ? 1 : 0,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-2xl border border-black/10 bg-[#f7f7f5]/95 p-2.5 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.45)] backdrop-blur-xl dark:border-white/15 dark:bg-[#17181c]/95"
        >
          <div className="flex items-center justify-between gap-2 px-1.5 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#3b66f5]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/60 dark:text-white/60">
                0{(hoveredIndex ?? 0) + 1} · {PROJECTS[hoveredIndex ?? 0]?.name}
              </span>
            </div>
            {expandedIndex !== null && expandedIndex === hoveredIndex && (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#3b66f5]">
                {PROJECTS[hoveredIndex ?? 0]?.category}
              </span>
            )}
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
                    quality={80}
                    sizes="800px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence initial={false}>
            {expandedIndex !== null &&
              expandedIndex === hoveredIndex &&
              PROJECTS[expandedIndex] && (
                <motion.div
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  {/* Fixed inner width prevents text from re-wrapping and snapping height while the card widens */}
                  <div className="w-[518px] space-y-3 px-2 pb-1.5 pt-3">
                    <p className="text-xs leading-relaxed text-black/75 dark:text-white/75">
                      {PROJECTS[expandedIndex].description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-2.5 dark:border-white/10">
                      <div className="flex flex-wrap gap-1.5">
                        {PROJECTS[expandedIndex].tools.split(",").map((tool) => (
                          <span
                            key={tool.trim()}
                            className="rounded-full border border-black/10 px-2 py-0.5 font-mono text-[10px] text-black/65 dark:border-white/15 dark:text-white/65"
                          >
                            {tool.trim()}
                          </span>
                        ))}
                      </div>
                      <span className="font-mono text-[10px] text-black/45 dark:text-white/45">
                        Click for full view
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
          </AnimatePresence>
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
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[610px] max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-[#f7f7f5] text-[#141517] shadow-2xl dark:bg-[#17181c] dark:text-[#f2f2ef] sm:h-[630px]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-black/15 bg-[#f7f7f5]/90 text-[#141517] backdrop-blur-md transition-colors hover:bg-black hover:text-white dark:border-white/20 dark:bg-[#17181c]/90 dark:text-[#f2f2ef] dark:hover:bg-white dark:hover:text-black"
              >
                <LuX aria-hidden="true" className="h-4 w-4" />
              </button>

              {/* Card-switching viewport */}
              <div className="relative flex-1 overflow-hidden">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={selected.name}
                    custom={direction}
                    variants={reduceMotion ? undefined : CARD_VARIANTS}
                    initial={reduceMotion ? false : "enter"}
                    animate="center"
                    exit={reduceMotion ? undefined : "exit"}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col"
                  >
                    <a
                      href={selected.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative block h-[200px] w-full shrink-0 overflow-hidden bg-black/10 sm:h-[260px]"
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

                    <div className="flex flex-1 flex-col justify-center p-5 sm:p-7">
                      <p className="font-mono text-xs text-black/50 dark:text-white/50">
                        0{(selectedIndex ?? 0) + 1} / 0{PROJECTS.length} · {selected.tools}
                      </p>
                      <h3 className="mt-1.5 text-2xl font-medium tracking-tight sm:text-3xl">
                        {selected.name}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-black/70 dark:text-white/70 sm:text-[15px]">
                        {selected.description}
                      </p>

                      {selected.highlight && (
                        <p className="mt-3.5 border-l-2 border-[#3b66f5] pl-3.5 text-xs leading-relaxed text-black/65 dark:text-white/65 sm:text-sm">
                          <span className="font-medium text-black dark:text-white">
                            Highlight:{" "}
                          </span>
                          {selected.highlight}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Fixed bottom controls */}
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-black/10 px-6 py-4 dark:border-white/10 sm:px-8">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepProject(-1)}
                    aria-label="Previous project"
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-3.5 py-2 text-xs font-medium transition-colors hover:bg-black hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-black"
                  >
                    <LuArrowLeft aria-hidden="true" className="h-3.5 w-3.5" /> Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => stepProject(1)}
                    aria-label="Next project"
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-3.5 py-2 text-xs font-medium transition-colors hover:bg-black hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-black"
                  >
                    Next <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                  <span className="hidden pl-2 font-mono text-[10px] text-black/40 dark:text-white/40 sm:inline">
                    ← → · Esc
                  </span>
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
                      Visit Live Site <LuArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
