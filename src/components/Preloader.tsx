"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const WORDS = ["Hello", "வணக்கம்", "Subash M R"];

type PreloaderProps = {
  onComplete: () => void;
};

/**
 * Minimal editorial curtain reveal inspired by Dennis Snellenberg.
 */
export default function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= WORDS.length - 1) {
      const doneTimer = window.setTimeout(onComplete, 420);
      return () => window.clearTimeout(doneTimer);
    }
    const nextTimer = window.setTimeout(
      () => setIndex((i) => i + 1),
      index === 0 ? 360 : 240,
    );
    return () => window.clearTimeout(nextTimer);
  }, [index, onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
      }}
      className="preloader-overlay fixed inset-0 z-[9999] flex items-center justify-center bg-[#141517] text-[#f7f7f5] select-none"
    >
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="flex items-center gap-3 text-3xl font-medium tracking-tight sm:text-5xl"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-current" />
        <span>{WORDS[index]}</span>
      </motion.div>
    </motion.div>
  );
}
