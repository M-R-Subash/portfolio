"use client";

import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useReducedMotion } from "framer-motion";

const WORDS = ["வணக்கம்", "Hello", "Subash M R"];
const TOTAL_INTRO_MS = 2150;

type PreloaderProps = {
  onComplete: () => void;
};

/**
 * Editorial curved-curtain preloader with 00-100% progress counter and masked words.
 */
export default function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      onComplete();
      return;
    }

    const controls = animate(0, 100, {
      duration: TOTAL_INTRO_MS / 1000,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (countRef.current) {
          countRef.current.textContent = String(Math.round(latest)).padStart(2, "0");
        }
      },
    });

    const t1 = window.setTimeout(() => setIndex(1), 750);
    const t2 = window.setTimeout(() => setIndex(2), 1500);
    const done = window.setTimeout(onComplete, TOTAL_INTRO_MS + 100);

    return () => {
      controls.stop();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(done);
    };
  }, [onComplete, reduceMotion]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{
        y: "calc(-100% - 130px)",
        transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
      }}
      className="preloader-overlay fixed inset-0 z-[9999] flex select-none flex-col justify-between bg-[#141517] px-6 py-7 text-[#f7f7f5] sm:px-12 sm:py-9"
    >
      {/* Top editorial bar */}
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-white/45 sm:text-[11px]">
        <span>© Code by Subash</span>
        <span>Coimbatore, IN</span>
      </div>

      {/* Center masked greeting / name */}
      <div className="flex flex-col items-center justify-center">
        <div className="flex h-12 items-center overflow-hidden sm:h-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 text-3xl font-medium tracking-tight sm:text-5xl"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#3b66f5]" />
              <span>{WORDS[index]}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: index === WORDS.length - 1 ? 0.55 : 0 }}
          transition={{ duration: 0.3 }}
          className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white"
        >
          Full Stack &amp; Next.js Developer
        </motion.p>
      </div>

      {/* Bottom progress counter + hairline bar */}
      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
            Initializing portfolio
          </span>
          <div className="font-mono text-2xl font-medium tabular-nums tracking-tight sm:text-4xl">
            <span ref={countRef}>00</span>
            <span className="text-sm text-[#3b66f5] sm:text-base">%</span>
          </div>
        </div>

        <div className="relative h-[1.5px] w-full overflow-hidden bg-white/10">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: TOTAL_INTRO_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left bg-[#3b66f5]"
          />
        </div>
      </div>

      {/* Elastic curved bottom edge that bows upward as the curtain lifts */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-[119px] h-[120px] w-full fill-[#141517]"
      >
        <motion.path
          initial={{ d: "M0,0 L1440,0 Q720,0 0,0 Z" }}
          animate={{ d: "M0,0 L1440,0 Q720,0 0,0 Z" }}
          exit={{
            d: [
              "M0,0 L1440,0 Q720,0 0,0 Z",
              "M0,0 L1440,0 Q720,220 0,0 Z",
              "M0,0 L1440,0 Q720,0 0,0 Z",
            ],
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
        />
      </svg>
    </motion.div>
  );
}
