"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import MagneticButton from "./home/MagneticButton";
import CircleFill from "./home/CircleFill";
import { useDialogTrap } from "./home/useDialogTrap";
import { clientConfig } from "@/lib/config";
import { LuArrowUpRight, LuCopyright, LuMoon, LuSun } from "react-icons/lu";

const SECTIONS = [
  { num: "01", label: "Home", href: "#", id: "home" },
  { num: "02", label: "Work", href: "#projects", id: "projects" },
  { num: "03", label: "Experience", href: "#experience", id: "experience" },
  { num: "04", label: "Skills", href: "#skills", id: "skills" },
  { num: "05", label: "Education", href: "#education", id: "education" },
  { num: "06", label: "Contact", href: "#contact", id: "contact" },
];

const HERO_ITEMS = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <LuSun aria-hidden="true" className="h-4 w-4" />
  ) : (
    <LuMoon aria-hidden="true" className="h-4 w-4" />
  );
}

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);

  useDialogTrap(menuOpen, drawerRef);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const nextScrolled = window.scrollY > 140;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const triggerY = window.innerHeight * 0.45;
      let current = 0;
      SECTIONS.forEach((item, idx) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = idx;
        }
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
        current = SECTIONS.length - 1;
      }
      setActiveIndex((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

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
          duration: 550,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
      await anim.finished;
    } finally {
      document.documentElement.classList.remove("theme-switching");
    }
  };

  const currentSection = SECTIONS[activeIndex] ?? SECTIONS[0];

  return (
    <>
      {/* Editorial Top Bar in Hero */}
      <motion.header
        animate={{
          opacity: scrolled ? 0 : 1,
          y: scrolled ? -16 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-40 w-full px-5 py-6 sm:px-12 sm:py-7 ${
          scrolled ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="#" className="group flex items-center gap-1.5 text-sm font-medium tracking-tight">
            <span className="inline-flex h-4 w-4 shrink-0 origin-center items-center justify-center transition-transform duration-500 ease-out group-hover:rotate-[360deg]">
              <LuCopyright aria-hidden="true" className="h-3.5 w-3.5" />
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

          <div className="flex items-center gap-3 sm:gap-9">
            <nav aria-label="Primary" className="hidden items-center gap-9 sm:flex">
              {HERO_ITEMS.map((item) => (
                <MagneticButton key={item.href} strength={0.25}>
                  <a
                    href={item.href}
                    className="group relative flex items-center text-sm font-medium"
                  >
                    <span>{item.label}</span>
                    <span className="pointer-events-none absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 scale-0 rounded-full bg-current transition-transform duration-300 ease-out group-hover:scale-100" />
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
                <span className="relative z-10 flex items-center justify-center">
                  <ThemeIcon dark={dark} />
                </span>
              </button>
            </MagneticButton>

            {/* Mobile Menu trigger visible right in the Hero top bar */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-3.5 py-2 text-xs font-medium transition-colors hover:bg-black hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-black sm:hidden"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#3b66f5]" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Creative Floating Corner Controls: Rolling Section Pill + Scroll-Ring Menu Trigger */}
      <AnimatePresence>
        {(scrolled || menuOpen) && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.85 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-5 top-5 z-[70] flex items-center gap-3 sm:right-9 sm:top-7"
          >
            {/* Rolling current section + theme pill */}
            <div className="flex items-center gap-2 rounded-full border border-black/10 bg-[#f7f7f5]/85 py-1.5 pl-4 pr-1.5 shadow-[0_12px_35px_-10px_rgba(0,0,0,0.2)] backdrop-blur-xl dark:border-white/15 dark:bg-[#17181c]/85 dark:shadow-[0_12px_35px_-10px_rgba(0,0,0,0.65)]">
              <div className="relative flex h-5 w-28 items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentSection.id}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-2 text-xs font-medium tracking-tight"
                  >
                    <span className="font-mono text-[10px] text-[#3b66f5]">
                      {currentSection.num}
                    </span>
                    <span className="truncate">{currentSection.label}</span>
                  </motion.span>
                </AnimatePresence>
              </div>

              <MagneticButton strength={0.2}>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                  className="group relative grid h-8 w-8 place-items-center overflow-hidden rounded-full border border-black/10 transition-colors duration-300 hover:border-transparent hover:text-white dark:border-white/15 dark:hover:text-black"
                >
                  <CircleFill className="bg-[#141517] dark:bg-[#f2f2ef]" />
                  <span className="relative z-10 flex items-center justify-center">
                    <ThemeIcon dark={dark} />
                  </span>
                </button>
              </MagneticButton>
            </div>

            {/* Magnetic Circular Menu Trigger with Live Scroll-Progress Ring */}
            <MagneticButton strength={0.35}>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="group relative grid h-14 w-14 place-items-center overflow-hidden rounded-full border border-black/10 bg-[#f7f7f5]/90 text-[#141517] shadow-2xl backdrop-blur-xl transition-colors duration-300 hover:border-transparent hover:text-white dark:border-white/15 dark:bg-[#17181c]/90 dark:text-[#f2f2ef] dark:hover:text-white"
              >
                <CircleFill className="bg-[#3b66f5]" />

                {/* Live circular scroll progress ring */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 56 56"
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full -rotate-90"
                >
                  <circle
                    cx="28"
                    cy="28"
                    r="25"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.14"
                    strokeWidth="1.5"
                  />
                  <motion.circle
                    cx="28"
                    cy="28"
                    r="25"
                    fill="none"
                    stroke="#3b66f5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{ pathLength: scrollYProgress }}
                    className="transition-colors duration-300 group-hover:stroke-white"
                  />
                </svg>

                {/* Animated two-bar hamburger -> X */}
                <span className="relative z-10 flex h-4 w-5 flex-col items-center justify-center group-hover:text-white">
                  <span
                    className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                      menuOpen ? "translate-y-[1px] rotate-45" : "-translate-y-1"
                    }`}
                  />
                  <span
                    className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                      menuOpen ? "-translate-y-[0.5px] -rotate-45" : "translate-y-1"
                    }`}
                  />
                </span>
              </button>
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Curved Elastic Side Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-xs"
            />

            <motion.aside
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: "calc(100% + 100px)" }}
              animate={{ x: 0 }}
              exit={{ x: "calc(100% + 100px)" }}
              transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-md flex-col justify-between bg-[#f7f7f5] px-10 pb-10 pt-24 text-[#141517] shadow-2xl dark:bg-[#17181c] dark:text-[#f2f2ef] sm:px-14"
            >
              {/* Animated SVG Curved Left Edge */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 1000"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -left-[99px] top-0 h-full w-[100px] fill-[#f7f7f5] dark:fill-[#17181c]"
              >
                <motion.path
                  initial={{ d: "M100 0 L100 1000 Q-120 500 100 0" }}
                  animate={{ d: "M100 0 L100 1000 Q100 500 100 0" }}
                  exit={{ d: "M100 0 L100 1000 Q-120 500 100 0" }}
                  transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
                />
              </svg>

              <div>
                <p className="border-b border-black/15 pb-4 text-[11px] uppercase tracking-[0.22em] text-black/45 dark:border-white/15 dark:text-white/45">
                  Navigation
                </p>

                <ul className="mt-8 space-y-3">
                  {SECTIONS.map((item, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <motion.li
                        key={item.id}
                        initial={{ x: 70, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 60, opacity: 0 }}
                        transition={{
                          duration: 0.65,
                          delay: 0.04 * idx,
                          ease: [0.76, 0, 0.24, 1],
                        }}
                      >
                        <MagneticButton strength={0.18}>
                          <a
                            href={item.href}
                            onClick={(e) => {
                              e.preventDefault();
                              setMenuOpen(false);
                              const target = item.href;
                              window.requestAnimationFrame(() => {
                                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                                  if (target === "#") {
                                    window.scrollTo({ top: 0 });
                                  } else {
                                    document.querySelector(target)?.scrollIntoView();
                                  }
                                } else {
                                  window.dispatchEvent(
                                    new CustomEvent("portfolio:scroll-to", { detail: target }),
                                  );
                                }
                              });
                            }}
                            className="group flex items-center gap-4 py-1 text-4xl font-medium tracking-tight transition-opacity hover:opacity-75 sm:text-5xl"
                          >
                            <span
                              className={`h-2.5 w-2.5 rounded-full bg-current transition-transform duration-300 ${
                                isActive ? "scale-100" : "scale-0 group-hover:scale-100"
                              }`}
                            />
                            <span>{item.label}</span>
                          </a>
                        </MagneticButton>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <div className="space-y-4 border-t border-black/15 pt-6 dark:border-white/15">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-black/45 dark:text-white/45">
                    Contact &amp; Links
                  </p>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(clientConfig.email);
                        setCopiedEmail(true);
                        window.setTimeout(() => setCopiedEmail(false), 1800);
                      } catch {
                        // Ignore clipboard errors
                      }
                    }}
                    className="font-mono text-[11px] text-black/75 underline decoration-black/30 underline-offset-4 transition-opacity hover:opacity-70 dark:text-white/75 dark:decoration-white/30"
                  >
                    {copiedEmail ? "Copied!" : clientConfig.email}
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-opacity hover:opacity-60"
                  >
                    Resume <LuArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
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
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
