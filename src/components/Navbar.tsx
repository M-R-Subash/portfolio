"use client";

import { useEffect, useState } from "react";
import MagneticButton from "./home/MagneticButton";

const NAV_ITEMS = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("portfolio-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <header className="relative z-40 w-full px-6 py-7 sm:px-12">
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
            {NAV_ITEMS.map((item) => (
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
              className="rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-medium transition-colors hover:bg-black hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-black"
            >
              {dark ? "Light" : "Dark"}
            </button>
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
