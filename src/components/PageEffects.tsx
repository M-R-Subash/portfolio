"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence } from "framer-motion";
import Preloader from "./Preloader";
import HUDTracker from "./HUDTracker";

const PRELOADER_KEY = "portfolio-preloader-loaded-at";
const ONE_DAY = 24 * 60 * 60 * 1000;

/**
 * Browser-only extras: boot screen, smooth scrolling and the HUD readout.
 * The page content itself is rendered on the server.
 */
const PageEffects = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Skip the preloader if the page was opened in the last 24 hours.
  // The inline script in layout.tsx also hides it before the first paint.
  useEffect(() => {
    try {
      const lastLoaded = localStorage.getItem(PRELOADER_KEY);
      if (lastLoaded && Date.now() - parseInt(lastLoaded, 10) < ONE_DAY) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsLoading(false);
      }
    } catch {
      // localStorage can be blocked; show the preloader instead.
    }
  }, []);

  const handlePreloaderComplete = () => {
    try {
      localStorage.setItem(PRELOADER_KEY, Date.now().toString());
    } catch {
      // Ignore storage errors.
    }
    setIsLoading(false);
  };

  useEffect(() => {
    // Only initialize Lenis on desktop (width >= 768px)
    if (window.innerWidth < 768) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Lenis remembers the page height. Images and reveal animations change it,
    // so tell Lenis the new height, or the scroll stops short of the footer.
    const resizeObserver = new ResizeObserver(() => lenis.resize());
    resizeObserver.observe(document.body);
    window.addEventListener("load", () => lenis.resize());

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      </AnimatePresence>
      <HUDTracker />
    </>
  );
};

export default PageEffects;
