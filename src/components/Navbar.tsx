"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import MagneticButton from "./home/MagneticButton";
import CircleFill from "./home/CircleFill";

const NAV_ITEMS = [
  { label: "Work", href: "#projects", id: "projects" },
  { label: "About", href: "#experience", id: "experience" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const HERO_ITEMS = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  ) : (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("projects");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 140);

      const triggerY = window.innerHeight * 0.45;
      let current = "projects";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const applyTheme = (next: boolean) => {
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("portfolio-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  };

  const toggleTheme = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = !dark;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startViewTransition = (
      document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
        };
      }
    ).startViewTransition;

    const btn = e.currentTarget;
    if (!startViewTransition || reduceMotion || !btn) {
      applyTheme(next);
      return;
    }

    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    document.documentElement.classList.add("theme-switching");

    const transition = startViewTransition.call(document, () => {
      flushSync(() => {
        applyTheme(next);
      });
    });

    try {
      await transition.ready;

      const anim = document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 1100,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
      await anim.finished;
    } finally {
      document.documentElement.classList.remove("theme-switching");
    }
  };

  return (
    <>
      {/* Editorial Top Bar in Hero */}
      <motion.header
        animate={{
          opacity: scrolled ? 0 : 1,
          y: scrolled ? -16 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-40 w-full px-6 py-7 sm:px-12 ${
          scrolled ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Dennis-style rotating copyright mark + sliding name */}
          <MagneticButton strength={0.2}>
            <a href="#" className="group flex items-center gap-1.5 text-sm font-medium tracking-tight">
              <span className="inline-block transition-transform duration-500 ease-out group-hover:rotate-[360deg]">
                ©
              </span>
              <span className="relative flex h-5 overflow-hidden">
                <span className="flex items-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                  Code by Subash
                </span>
                <span className="absolute left-0 top-full flex items-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                  Subash M R
                </span>
              </span>
            </a>
          </MagneticButton>

          <div className="flex items-center gap-6 sm:gap-9">
            <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-9">
              {HERO_ITEMS.map((item) => (
                <MagneticButton key={item.href} strength={0.25}>
                  <a
                    href={item.href}
                    className="group relative flex flex-col items-center text-sm font-medium"
                  >
                    <span>{item.label}</span>
                    <span className="mt-1 h-1 w-1 scale-0 rounded-full bg-current transition-transform duration-300 ease-out group-hover:scale-100" />
                  </a>
                </MagneticButton>
              ))}
            </nav>

            <MagneticButton strength={0.25}>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                className="group relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-black/15 transition-colors duration-300 hover:border-transparent hover:text-white dark:border-white/20 dark:hover:text-black"
              >
                <CircleFill className="bg-[#141517] dark:bg-[#f2f2ef]" />
                <span className="relative z-10">
                  <ThemeIcon dark={dark} />
                </span>
              </button>
            </MagneticButton>
          </div>
        </div>
      </motion.header>

      {/* Smooth Floating Capsule Menu when scrolling past Hero */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ opacity: 0, y: -28, scale: 0.9, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -24, scale: 0.92, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-5 z-40 -translate-x-1/2"
          >
            <nav
              aria-label="Floating navigation"
              className="flex items-center gap-1 rounded-full border border-black/10 bg-[#f7f7f5]/85 p-1.5 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.2)] backdrop-blur-xl dark:border-white/15 dark:bg-[#141517]/85 dark:shadow-[0_12px_40px_-10px_rgba(0,0,0,0.65)]"
            >
              <MagneticButton strength={0.2}>
                <a
                  href="#"
                  aria-label="Back to top"
                  className="grid h-8 w-8 place-items-center rounded-full text-xs font-semibold tracking-tight transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                >
                  S.
                </a>
              </MagneticButton>

              <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-black/10 dark:bg-white/15" />

              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 sm:px-4 ${
                      isActive
                        ? "text-[#f7f7f5] dark:text-[#141517]"
                        : "text-black/65 hover:text-black dark:text-white/65 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="floating-nav-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#141517] dark:bg-[#f2f2ef]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}

              <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-black/10 dark:bg-white/15" />

              <MagneticButton strength={0.2}>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                  className="group relative grid h-8 w-8 place-items-center overflow-hidden rounded-full transition-colors duration-300 hover:text-white dark:hover:text-black"
                >
                  <CircleFill className="bg-[#141517] dark:bg-[#f2f2ef]" />
                  <span className="relative z-10">
                    <ThemeIcon dark={dark} />
                  </span>
                </button>
              </MagneticButton>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
