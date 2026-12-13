"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const THEME_KEY = "desk-panel-theme";

type Theme = "light" | "dark";

function readTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // localStorage can be blocked; fall through to the system setting.
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

type PanelFrameProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
};

/**
 * One shell for every object panel: backdrop, Escape, click outside, focus on open.
 * On a phone it becomes a bottom sheet. The theme button flips every panel at once.
 */
export default function PanelFrame({ open, onClose, label, children }: PanelFrameProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Not saved, but the panel still changes.
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[3px]" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            onClick={(event) => event.stopPropagation()}
            initial={{ y: 28, opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 18, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            data-theme={theme}
            className="desk-panel relative z-10 max-h-[90dvh] w-full max-w-[46rem] overflow-hidden rounded-t-2xl sm:rounded-xl"
          >
            <div className="absolute right-2 top-2 z-20 flex items-center gap-1">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Switch panel theme"
                className="grid h-8 w-8 place-items-center rounded-md border border-[var(--panel-line)] bg-[var(--panel-chip)] text-[11px] text-[var(--panel-fg)] transition-colors hover:text-[var(--panel-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--panel-accent)]"
              >
                Aa
              </button>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-8 w-8 place-items-center rounded-md border border-[var(--panel-line)] bg-[var(--panel-chip)] text-[var(--panel-fg)] transition-colors hover:text-[var(--panel-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--panel-accent)]"
              >
                <span aria-hidden="true" className="text-sm leading-none">
                  ×
                </span>
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
