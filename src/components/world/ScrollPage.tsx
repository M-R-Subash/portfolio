"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { pointerState, scrollState } from "./scrollState";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

const World = dynamic(() => import("./World"), { ssr: false });

const SECTIONS = [
  { id: "top", label: "Intro" },
  { id: "work", label: "Route" },
  { id: "skills", label: "Toolkit" },
  { id: "projects", label: "Builds" },
  { id: "contact", label: "Contact" },
];

export default function ScrollPage() {
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState("top");

  // Scroll position and pointer feed the 3D world without React re-renders.
  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      scrollState.progress = progress;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      if (pctRef.current) pctRef.current.textContent = String(Math.round(progress * 100));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    const onPointer = (event: PointerEvent) => {
      pointerState.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerState.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Smooth scrolling, unless the visitor asked for less motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: true,
      smoothWheel: true,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const observer = new ResizeObserver(() => lenis.resize());
    observer.observe(document.body);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    SECTIONS.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="journey relative min-h-screen overflow-x-clip">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>

      {/* The 3D world sits behind everything and never takes a click. */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <World />
      </div>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(5,6,10,0)_35%,rgba(5,6,10,0.85)_100%)]" />

      {/* Scroll progress */}
      <div className="fixed inset-x-0 top-0 z-50 h-px bg-white/10">
        <div
          ref={barRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-sky-400 via-violet-400 to-emerald-300"
        />
      </div>

      <header className="fixed inset-x-0 top-0 z-40 px-5 py-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center border border-white/20 bg-[#05060a]/70 font-mono text-[10px] text-sky-200">
              {"//"}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.28em] text-slate-300 sm:block">
              SUBASH.MR
            </span>
          </a>

          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[8px] tracking-[0.2em] text-slate-500 sm:block">
              INDEX
            </span>
            <span className="font-mono text-[9px] text-sky-300">
              <span ref={pctRef}>0</span>%
            </span>
            <a
              href="/desk"
              className="j-mono ml-2 rounded-full border border-white/15 px-3 py-1.5 text-[8px] text-slate-300 transition-colors hover:border-emerald-400/60 hover:text-white"
            >
              3 AM room
            </a>
          </div>
        </div>
      </header>

      {/* Section rail */}
      <nav
        aria-label="Sections"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-5 lg:flex"
      >
        {SECTIONS.map((section) => {
          const on = active === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="group flex items-center gap-3"
              aria-current={on ? "true" : undefined}
            >
              <span
                className={`j-mono text-[8px] transition-all duration-300 ${
                  on
                    ? "text-sky-200 opacity-100"
                    : "text-slate-500 opacity-0 group-hover:opacity-100"
                }`}
              >
                {section.label}
              </span>
              <span
                className={`j-dot block h-px transition-all duration-300 ${
                  on ? "w-8 bg-sky-300" : "w-4 bg-white/25 group-hover:w-6 group-hover:bg-white/60"
                }`}
              />
            </a>
          );
        })}
      </nav>

      <main className="relative z-10">
        <Hero />
        <Work />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
