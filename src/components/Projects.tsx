"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionTemplate,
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

const HOVER_EXPAND_DELAY_MS = 1500;
const MOUSE_IDLE_DELAY_MS = 500;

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
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [slideImages, setSlideImages] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const reduceMotion = useReducedMotion();
  const modalRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const leaveTimerRef = useRef<number | null>(null);
  const lastMouseRef = useRef<{ x: number; y: number } | null>(null);
  const rawPointerRef = useRef<{ x: number; y: number } | null>(null);
  const borderAnimRef = useRef<ReturnType<typeof animate> | null>(null);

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

  const borderProgress = useMotionValue(0);
  const rightAngle = useTransform(borderProgress, (v) => `${v * 180}deg`);
  const leftAngle = useTransform(borderProgress, (v) => `${360 - v * 180}deg`);
  const borderGradient = useMotionTemplate`conic-gradient(from 0deg, #3b66f5 0deg, #3b66f5 ${rightAngle}, transparent ${rightAngle}, transparent ${leftAngle}, #3b66f5 ${leftAngle}, #3b66f5 360deg)`;

  const applyClampedPosition = useCallback(
    (rawX: number, rawY: number, jump = false) => {
      const card = cardRef.current;
      const halfW = (card && card.offsetWidth > 0 ? card.offsetWidth : 440) / 2;
      const halfH = (card && card.offsetHeight > 0 ? card.offsetHeight : 260) / 2;
      const pad = 20;

      const clampAxis = (val: number, half: number, viewport: number) => {
        const min = half + pad;
        const max = viewport - half - pad;
        if (min > max) return viewport / 2;
        return Math.min(Math.max(val, min), max);
      };

      const nextX = clampAxis(rawX, halfW, window.innerWidth);
      const nextY = clampAxis(rawY, halfH, window.innerHeight);

      cursorX.set(nextX);
      cursorY.set(nextY);
      if (jump) {
        smoothX.jump(nextX);
        smoothY.jump(nextY);
      }
    },
    [cursorX, cursorY, smoothX, smoothY],
  );

  const handleSectionMove = (e: React.MouseEvent<HTMLElement>) => {
    rawPointerRef.current = { x: e.clientX, y: e.clientY };
    applyClampedPosition(e.clientX, e.clientY);
  };

  const resetHoverProgress = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    borderAnimRef.current?.stop();
    borderAnimRef.current = null;
    borderProgress.set(0);
  }, [borderProgress]);

  const clearAllHoverTimers = useCallback(() => {
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
    resetHoverProgress();
  }, [resetHoverProgress]);

  const scheduleIdleLoader = useCallback(
    (index: number) => {
      clearAllHoverTimers();
      idleTimerRef.current = window.setTimeout(() => {
        if (reduceMotion) {
          borderProgress.set(1);
        } else {
          borderAnimRef.current = animate(borderProgress, 1, {
            duration: HOVER_EXPAND_DELAY_MS / 1000,
            ease: "linear",
          });
        }
        hoverTimerRef.current = window.setTimeout(() => {
          setExpandedIndex(index);
        }, HOVER_EXPAND_DELAY_MS);
      }, MOUSE_IDLE_DELAY_MS);
    },
    [borderProgress, clearAllHoverTimers, reduceMotion],
  );

  const handleRowEnter = (index: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    const enteringFresh = hoveredIndex === null;
    rawPointerRef.current = { x: e.clientX, y: e.clientY };
    applyClampedPosition(e.clientX, e.clientY, enteringFresh);
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
    setSlideImages(!enteringFresh);
    setActiveImageIndex(index);
    setHoveredIndex(index);
    setExpandedIndex(null);
    scheduleIdleLoader(index);
  };

  const handleRowMove = (index: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (expandedIndex === index) return;
    const prev = lastMouseRef.current;
    if (prev && Math.hypot(e.clientX - prev.x, e.clientY - prev.y) < 2) return;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
    scheduleIdleLoader(index);
  };

  const handleRowLeave = () => {
    clearAllHoverTimers();
    lastMouseRef.current = null;
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
    }
    leaveTimerRef.current = window.setTimeout(() => {
      leaveTimerRef.current = null;
      setHoveredIndex(null);
      setExpandedIndex(null);
    }, 40);
  };

  useEffect(() => {
    const card = cardRef.current;
    if (!card || hoveredIndex === null) return;

    const reClamp = () => {
      const ptr = rawPointerRef.current;
      if (ptr) applyClampedPosition(ptr.x, ptr.y);
    };

    const observer = new ResizeObserver(reClamp);
    observer.observe(card);
    window.addEventListener("resize", reClamp);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", reClamp);
    };
  }, [hoveredIndex, applyClampedPosition]);

  useEffect(() => {
    return () => {
      clearAllHoverTimers();
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
    };
  }, [clearAllHoverTimers]);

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
    <section
      id="projects"
      onMouseMove={handleSectionMove}
      className="relative px-6 py-24 sm:px-12 sm:py-32"
    >
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                y: selected ? -16 : 0,
                scale: selected ? 0.97 : 1,
                opacity: selected ? 0.4 : 1,
              }
        }
        transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        className="mx-auto max-w-7xl origin-top"
      >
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
                  if (leaveTimerRef.current !== null) {
                    window.clearTimeout(leaveTimerRef.current);
                    leaveTimerRef.current = null;
                  }
                  clearAllHoverTimers();
                  setHoveredIndex(null);
                  setExpandedIndex(null);
                  setSelectedIndex(index);
                }}
                onMouseEnter={(e) => handleRowEnter(index, e)}
                onMouseMove={(e) => handleRowMove(index, e)}
                onMouseLeave={handleRowLeave}
                className={`group flex w-full flex-col justify-between gap-4 border-b border-black/15 py-9 text-left transition-opacity duration-300 dark:border-white/15 sm:flex-row sm:items-center sm:py-12 ${
                  isDimmed ? "opacity-35" : "opacity-100"
                }`}
              >
                <div className="flex items-baseline gap-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
                  <span className="font-mono text-xs text-black/40 dark:text-white/40">
                    0{index + 1}
                  </span>
                  <span className="text-2xl font-medium tracking-tight sm:text-4xl lg:text-[52px]">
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
      </motion.div>

      {/* Floating cursor-following studio preview on desktop (expands smoothly after 1.5s idle hover) */}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY, rotate: reduceMotion ? 0 : smoothTilt }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
      >
        <motion.div
          ref={cardRef}
          initial={false}
          animate={{
            width: expandedIndex !== null && expandedIndex === hoveredIndex ? 540 : 440,
            scale: hoveredIndex !== null ? 1 : 0.85,
            opacity: hoveredIndex !== null ? 1 : 0,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-black/10 bg-[#f7f7f5]/95 p-2.5 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.18)] backdrop-blur-xl dark:border-white/15 dark:bg-[#17181c]/95 dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)]"
        >
          {/* Sweeping perimeter border progress while holding hover */}
          <motion.div
            aria-hidden="true"
            style={{
              background: borderGradient,
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "exclude",
            }}
            className="pointer-events-none absolute -inset-[1px] z-20 rounded-2xl p-[2px]"
          />
          <div className="flex items-center justify-between gap-2 px-1.5 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#3b66f5]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/60 dark:text-white/60">
                0{activeImageIndex + 1} · {PROJECTS[activeImageIndex]?.name}
              </span>
            </div>
            {expandedIndex !== null && expandedIndex === hoveredIndex ? (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#3b66f5]">
                {PROJECTS[activeImageIndex]?.category}
              </span>
            ) : (
              hoveredIndex !== null && (
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-black/45 dark:text-white/45">
                  Hold for summary
                </span>
              )
            )}
          </div>

          <div className="relative aspect-[16/8] w-full overflow-hidden rounded-xl bg-zinc-900">
            <div
              className={`h-full w-full ${
                slideImages
                  ? "transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
                  : ""
              }`}
              style={{
                transform: `translateY(-${activeImageIndex * 100}%)`,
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

      {/* Option 2: Full-Width Bottom Case-Study Sheet with Curved Top Arc */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedIndex(null)}
              className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
            />

            <motion.aside
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              initial={reduceMotion ? false : { y: "calc(100% + 120px)" }}
              animate={{ y: 0 }}
              exit={reduceMotion ? undefined : { y: "calc(100% + 120px)" }}
              transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-x-0 bottom-0 z-50 flex h-[74vh] max-h-[670px] flex-col justify-between bg-[#f7f7f5] text-[#141517] shadow-2xl dark:bg-[#17181c] dark:text-[#f2f2ef]"
            >
              {/* Animated SVG Curved Top Arc matching Footer */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1440 110"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 -top-[109px] h-[110px] w-full fill-[#f7f7f5] dark:fill-[#17181c]"
              >
                <motion.path
                  initial={{ d: "M0,110 Q720,-40 1440,110 L1440,110 L0,110 Z" }}
                  animate={{ d: "M0,110 Q720,42 1440,110 L1440,110 L0,110 Z" }}
                  exit={{ d: "M0,110 Q720,-40 1440,110 L1440,110 L0,110 Z" }}
                  transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                />
              </svg>

              {/* Centered Close Button floating in the empty space above the curve */}
              <div className="absolute -top-[88px] left-1/2 z-20 -translate-x-1/2 sm:-top-[96px]">
                <MagneticButton strength={0.3}>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close project view"
                    className="group relative grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-[#f7f7f5] text-[#141517] shadow-2xl transition-colors duration-300 hover:text-white dark:bg-[#17181c] dark:text-[#f2f2ef] dark:hover:text-white"
                  >
                    <CircleFill className="bg-[#3b66f5]" />
                    <span className="relative z-10">
                      <LuX aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </button>
                </MagneticButton>
              </div>

              {/* Top Sheet Header */}
              <div className="mx-auto flex w-full max-w-7xl shrink-0 items-center justify-between border-b border-black/10 px-6 pb-3.5 pt-1 dark:border-white/10 sm:px-12">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#3b66f5]" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-black/55 dark:text-white/55">
                    0{(selectedIndex ?? 0) + 1} / 0{PROJECTS.length} · {selected.category}
                  </span>
                </div>

                <div className="hidden items-center gap-2 sm:flex">
                  <MagneticButton strength={0.2}>
                    <button
                      type="button"
                      onClick={() => stepProject(-1)}
                      aria-label="Previous project"
                      className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-black/15 px-4 py-2 text-xs font-medium transition-colors duration-300 hover:border-transparent hover:text-[#f7f7f5] dark:border-white/20 dark:hover:text-[#111215]"
                    >
                      <CircleFill className="bg-[#141517] dark:bg-[#f2f2ef]" />
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <LuArrowLeft aria-hidden="true" className="h-3.5 w-3.5" /> Prev
                      </span>
                    </button>
                  </MagneticButton>
                  <MagneticButton strength={0.2}>
                    <button
                      type="button"
                      onClick={() => stepProject(1)}
                      aria-label="Next project"
                      className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-black/15 px-4 py-2 text-xs font-medium transition-colors duration-300 hover:border-transparent hover:text-[#f7f7f5] dark:border-white/20 dark:hover:text-[#111215]"
                    >
                      <CircleFill className="bg-[#141517] dark:bg-[#f2f2ef]" />
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        Next <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </MagneticButton>
                </div>
              </div>

              {/* Split Case-Study Body */}
              <div
                data-lenis-prevent
                className="relative min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-6 py-5 sm:px-12 lg:flex lg:items-center lg:overflow-hidden"
              >
                <div className="mx-auto w-full max-w-7xl">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={selected.name}
                      custom={direction}
                      variants={reduceMotion ? undefined : CARD_VARIANTS}
                      initial={reduceMotion ? false : "enter"}
                      animate="center"
                      exit={reduceMotion ? undefined : "exit"}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                    >
                      {/* Left: Editorial Copy & Stack */}
                      <div className="lg:col-span-5">
                        <span className="font-mono text-xs text-[#3b66f5]">
                          0{(selectedIndex ?? 0) + 1}
                        </span>
                        <h3 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl lg:text-[44px]">
                          {selected.name}
                        </h3>

                        <p className="mt-5 text-sm leading-relaxed text-black/70 dark:text-white/70 sm:text-base">
                          {selected.description}
                        </p>

                        {selected.highlight && (
                          <p className="mt-5 border-l-2 border-[#3b66f5] pl-4 text-xs leading-relaxed text-black/65 dark:text-white/65 sm:text-sm">
                            <span className="font-medium text-black dark:text-white">
                              Highlight:{" "}
                            </span>
                            {selected.highlight}
                          </p>
                        )}

                        <div className="mt-6 flex flex-wrap gap-2">
                          {selected.tools.split(",").map((tool) => (
                            <span
                              key={tool.trim()}
                              className="rounded-full border border-black/15 px-3 py-1 font-mono text-[11px] text-black/70 dark:border-white/15 dark:text-white/70"
                            >
                              {tool.trim()}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right: Full Screenshot + Overlapping Circular Magnetic CTA */}
                      <div className="relative pb-10 lg:col-span-7 lg:pb-0">
                        <a
                          href={selected.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative block aspect-[16/8] w-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.03] shadow-lg transition-colors hover:border-black/25 dark:border-white/15 dark:bg-black/30 dark:hover:border-white/30"
                        >
                          <Image
                            src={selected.image}
                            alt={selected.name}
                            fill
                            quality={95}
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          />
                        </a>

                        {/* Oversized circular magnetic CTA matching Footer */}
                        <div className="absolute -bottom-4 right-4 z-10 sm:-bottom-8 sm:right-8">
                          <MagneticButton strength={0.35}>
                            <a
                              href={selected.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group relative grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-[#3b66f5] text-xs font-medium text-white shadow-2xl transition-colors duration-300 hover:text-[#141517] sm:h-32 sm:w-32 sm:text-sm"
                            >
                              <CircleFill className="bg-white" />
                              <span className="relative z-10 flex items-center gap-1.5">
                                Visit <LuArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                              </span>
                            </a>
                          </MagneticButton>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Mobile Prev/Next + Keyboard Hint Footer */}
              <div className="mx-auto flex w-full max-w-7xl shrink-0 items-center justify-between border-t border-black/10 px-6 py-4 dark:border-white/10 sm:px-12">
                <span className="font-mono text-[11px] text-black/45 dark:text-white/45">
                  {selected.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                </span>

                <div className="flex items-center gap-2 sm:hidden">
                  <MagneticButton strength={0.2}>
                    <button
                      type="button"
                      onClick={() => stepProject(-1)}
                      aria-label="Previous project"
                      className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 hover:border-transparent hover:text-[#f7f7f5] dark:border-white/20 dark:hover:text-[#111215]"
                    >
                      <CircleFill className="bg-[#141517] dark:bg-[#f2f2ef]" />
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <LuArrowLeft aria-hidden="true" className="h-3.5 w-3.5" /> Prev
                      </span>
                    </button>
                  </MagneticButton>
                  <MagneticButton strength={0.2}>
                    <button
                      type="button"
                      onClick={() => stepProject(1)}
                      aria-label="Next project"
                      className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 hover:border-transparent hover:text-[#f7f7f5] dark:border-white/20 dark:hover:text-[#111215]"
                    >
                      <CircleFill className="bg-[#141517] dark:bg-[#f2f2ef]" />
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        Next <LuArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </MagneticButton>
                </div>

                <span className="hidden font-mono text-[10px] text-black/40 dark:text-white/40 sm:inline">
                  ← → to switch · Esc to close
                </span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
