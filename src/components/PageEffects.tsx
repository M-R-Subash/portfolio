"use client";

import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence } from "framer-motion";
import Preloader from "./Preloader";

/**
 * Browser-only extras: clean curtain preloader and Lenis inertial smooth scrolling.
 */
export default function PageEffects() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      gestureOrientation: "vertical",
      smoothWheel: true,
      anchors: { duration: 1.3 },
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const resizeObserver = new ResizeObserver(() => lenis.resize());
    resizeObserver.observe(document.body);

    const onScrollLock = (e: Event) => {
      const locked = (e as CustomEvent<boolean>).detail;
      if (locked) lenis.stop();
      else lenis.start();
    };
    const onScrollTo = (e: Event) => {
      const target = (e as CustomEvent<string>).detail;
      lenis.start();
      if (!target || target === "#") {
        lenis.scrollTo(0, { duration: 1.3 });
        return;
      }
      const el = document.querySelector(target);
      if (el instanceof HTMLElement) {
        lenis.scrollTo(el, { duration: 1.3 });
      }
    };
    window.addEventListener("portfolio:scroll-lock", onScrollLock);
    window.addEventListener("portfolio:scroll-to", onScrollTo);

    return () => {
      window.removeEventListener("portfolio:scroll-lock", onScrollLock);
      window.removeEventListener("portfolio:scroll-to", onScrollTo);
      resizeObserver.disconnect();
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
    </AnimatePresence>
  );
}
