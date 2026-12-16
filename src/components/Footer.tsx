"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "./home/MagneticButton";
import CircleFill from "./home/CircleFill";
import { clientConfig } from "@/lib/config";
import { LuArrowUpRight } from "react-icons/lu";

const EMAIL = clientConfig.email;

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-140, 0]);
  const curveScaleY = useTransform(scrollYProgress, [0, 1], [1, 0.28]);

  useEffect(() => {
    const updateTime = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date()),
        );
      } catch {
        setLocalTime("");
      }
    };
    updateTime();
    const id = window.setInterval(updateTime, 30000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback handled by mailto link
    }
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative z-0 overflow-hidden bg-[#141517] px-6 pb-10 pt-28 text-[#f7f7f5] dark:bg-[#f7f7f5] dark:text-[#141517] sm:px-12 sm:pt-32"
    >
      {/* Curved arc from main section that flattens as the footer reveals */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: reduceMotion ? 0.28 : curveScaleY }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[150px] origin-top drop-shadow-[0_30px_35px_rgba(0,0,0,0.35)]"
      >
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="h-full w-full fill-[#f7f7f5] dark:fill-[#111215]"
        >
          <path d="M0,0 L1440,0 L1440,16 Q720,150 0,16 Z" />
        </svg>
      </motion.div>

      <motion.div style={{ y: reduceMotion ? 0 : y }} className="mx-auto max-w-7xl">
        <div className="flex items-center gap-5">
          <div className="relative h-14 w-14 overflow-hidden rounded-full sm:h-16 sm:w-16">
            <Image src="/profile.webp" alt="Subash M R" fill sizes="64px" className="object-cover" />
          </div>
          <h2 className="text-4xl font-medium leading-none tracking-tight sm:text-6xl">
            Let&apos;s work
            <br />
            together
          </h2>
        </div>

        {/* Hairline divider with overlapping circular magnetic CTA */}
        <div className="relative my-14 border-b border-white/15 dark:border-black/15 sm:my-16">
          <div className="flex justify-end sm:pr-16">
            <div className="translate-y-1/2">
              <MagneticButton strength={0.35}>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="group relative grid h-28 w-28 place-items-center overflow-hidden rounded-full bg-[#3b66f5] text-sm font-medium text-white shadow-xl transition-colors duration-300 hover:text-[#141517] dark:hover:text-[#f7f7f5] sm:h-36 sm:w-36"
                >
                  <CircleFill className="bg-white dark:bg-[#141517]" />
                  <span className="relative z-10">{copied ? "Copied!" : "Get in touch"}</span>
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton strength={0.2}>
            <a
              href={`mailto:${EMAIL}`}
              className="group relative inline-flex items-center overflow-hidden rounded-full border border-white/20 px-6 py-3.5 text-sm transition-colors duration-300 hover:border-transparent hover:text-[#141517] dark:border-black/20 dark:hover:text-[#f7f7f5]"
            >
              <CircleFill className="bg-white dark:bg-[#141517]" />
              <span className="relative z-10">{EMAIL}</span>
            </a>
          </MagneticButton>

          <MagneticButton strength={0.2}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center overflow-hidden rounded-full border border-white/20 px-6 py-3.5 text-sm transition-colors duration-300 hover:border-transparent hover:text-[#141517] dark:border-black/20 dark:hover:text-[#f7f7f5]"
            >
              <CircleFill className="bg-white dark:bg-[#141517]" />
              <span className="relative z-10 flex items-center gap-2">
                Download Resume <LuArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
            </a>
          </MagneticButton>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-white/10 pt-6 text-xs text-white/50 dark:border-black/10 dark:text-black/50 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <div>
              <p className="uppercase tracking-widest text-white/35 dark:text-black/40">
                Availability
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-white/80 dark:text-black/80">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    clientConfig.openToWork
                      ? "bg-emerald-400 dark:bg-emerald-600"
                      : "bg-amber-400 dark:bg-amber-600"
                  }`}
                />
                {clientConfig.availabilityText}
              </p>
            </div>
            <div>
              <p className="uppercase tracking-widest text-white/35 dark:text-black/40">
                Last Updated
              </p>
              <p className="mt-1 text-white/80 dark:text-black/80">{clientConfig.lastUpdated}</p>
            </div>
            <div>
              <p className="uppercase tracking-widest text-white/35 dark:text-black/40">
                Location
              </p>
              <p className="mt-1 text-white/80 dark:text-black/80">Coimbatore, IN</p>
            </div>
            {localTime && (
              <div>
                <p className="uppercase tracking-widest text-white/35 dark:text-black/40">
                  Local Time
                </p>
                <p className="mt-1 text-white/80 dark:text-black/80">{localTime} IST</p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-6 text-white/80 dark:text-black/80">
            <a
              href="https://github.com/M-R-Subash"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-60"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/subash-m-r/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-60"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#3b66f5] px-5 py-2.5 text-xs font-medium text-white shadow-xl"
          >
            {EMAIL} copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
