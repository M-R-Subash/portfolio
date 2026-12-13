"use client";

import { useState } from "react";

const LINES = [
  "function goToFooter() {",
  "  const bottom = document.body.scrollHeight;",
  "  window.scrollTo({ top: bottom });",
  "}",
  "",
  "// the visitor says: I cannot reach the footer",
];

/** The wrong line is the one that passes the full height to scrollTo. */
const WRONG_LINE = 2;

export default function BugHunt() {
  const [picked, setPicked] = useState<number | null>(null);
  const solved = picked === WRONG_LINE;

  return (
    <div>
      <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--panel-accent)]">
        BUG HUNT · CLICK THE WRONG LINE
      </p>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--panel-muted)]">
        This page scrolls, but it stops before the footer. One line is wrong. Can you find it?
      </p>

      <div className="mt-3 overflow-hidden rounded-md border border-[var(--panel-line)]">
        {LINES.map((line, index) => {
          const chosen = picked === index;
          const isWrongLine = index === WRONG_LINE;
          const state = picked === null ? "idle" : isWrongLine && solved ? "right" : chosen ? "miss" : "idle";

          return (
            <button
              key={index}
              type="button"
              onClick={() => setPicked(index)}
              className={`flex w-full items-baseline gap-3 px-3 py-[3px] text-left font-mono text-[11.5px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--panel-accent)] ${
                state === "right"
                  ? "bg-emerald-400/15 text-emerald-300"
                  : state === "miss"
                    ? "bg-rose-400/15 text-rose-300"
                    : "text-[var(--panel-fg)] hover:bg-[var(--panel-chip)]"
              }`}
            >
              <span className="w-4 shrink-0 select-none text-right text-[var(--panel-muted)]">
                {index + 1}
              </span>
              <span className="whitespace-pre">{line || " "}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 min-h-[2.75rem] text-[12.5px] leading-relaxed">
        {picked === null && (
          <span className="text-[var(--panel-muted)]">No penalty for a wrong guess. That is how I work too.</span>
        )}
        {picked !== null && !solved && (
          <span className="text-rose-300">
            Not that one. Ask: what does scrollTo need at the bottom of a page?
          </span>
        )}
        {solved && (
          <span className="text-emerald-300">
            Right. It should be <code className="font-mono">scrollHeight - innerHeight</code>. Passing the
            full height overshoots, and some browsers stop short. That bug took me an hour this week.
          </span>
        )}
      </p>

      {picked !== null && (
        <button
          type="button"
          onClick={() => setPicked(null)}
          className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[var(--panel-muted)] hover:text-[var(--panel-strong)]"
        >
          TRY AGAIN
        </button>
      )}
    </div>
  );
}
