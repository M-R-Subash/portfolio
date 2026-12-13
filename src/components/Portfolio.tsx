"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import Info from "./Info";
import Preloader from "./Preloader";
import HUDTracker from "./HUDTracker";
import Experience from "./Experience";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Footer from "./Footer";

type Theme = "light" | "dark";

const THEME_KEY = "portfolio-theme";
const PRELOADER_KEY = "portfolio-preloader-loaded-at";
const ONE_DAY = 24 * 60 * 60 * 1000;

const Portfolio = () => {
  const [theme, setThemeState] = useState<Theme>("light");
  const [isLoading, setIsLoading] = useState(true);

  // Sync the React state with the theme that the inline script already applied.
  // The saved theme only exists in the browser, so it cannot be read during render.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setThemeState(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  // Skip the preloader if the page was opened in the last 24 hours.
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

  const setTheme = (nextTheme: Theme) => {
    setThemeState(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    try {
      localStorage.setItem(THEME_KEY, nextTheme);
    } catch {
      // Ignore storage errors.
    }
  };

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

    return () => {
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
      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <Info />
        <Experience />
        <Education />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </>
  );
};

export default Portfolio;
