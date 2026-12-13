"use client";

import Image from "next/image";
import { useState } from "react";
import { PROJECTS } from "@/components/Data";
import BugHunt from "./BugHunt";
import PanelFrame from "./PanelFrame";

type MonitorPanelProps = {
  open: boolean;
  onClose: () => void;
};

/** The monitor opens as an editor window. One tab per project, plus the bug hunt. */
export default function MonitorPanel({ open, onClose }: MonitorPanelProps) {
  const [active, setActive] = useState(0);
  const [showBug, setShowBug] = useState(false);
  const [hunting, setHunting] = useState(false);
  const project = PROJECTS[active];

  return (
    <PanelFrame open={open} onClose={onClose} label="Projects">
      <div className="flex max-h-[90dvh] flex-col">
        {/* title bar */}
        <div className="flex items-center gap-2 border-b border-[var(--panel-line)] bg-[var(--panel-bg-2)] px-3 py-2 pr-24">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-[11px] text-[var(--panel-muted)]">projects.tsx</span>
        </div>

        {/* tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-[var(--panel-line)] bg-[var(--panel-bg-2)] px-2 py-1.5">
          {PROJECTS.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setActive(index);
                setShowBug(false);
                setHunting(false);
              }}
              className={`shrink-0 rounded-t border-b-2 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--panel-accent)] ${
                index === active && !hunting
                  ? "border-[var(--panel-accent)] text-[var(--panel-accent)]"
                  : "border-transparent text-[var(--panel-muted)] hover:text-[var(--panel-strong)]"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* body */}
        <div className="overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {hunting ? (
            <BugHunt />
          ) : (
            <>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[var(--panel-line)] bg-black">
                <Image
                  src={project.image}
                  alt={`${project.name} website`}
                  fill
                  sizes="(max-width: 768px) 100vw, 736px"
                  className="object-cover"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                <h2 className="text-sm font-semibold tracking-tight text-[var(--panel-strong)]">
                  {project.name}
                </h2>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[var(--panel-line)] bg-[var(--panel-chip)] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[var(--panel-accent)] transition-colors hover:border-[var(--panel-accent)]"
                >
                  VISIT SITE ↗
                </a>
              </div>

              <p className="mt-2 text-[13px] leading-relaxed text-[var(--panel-fg)]">
                {project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tools.split(",").map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-[var(--panel-line)] bg-[var(--panel-chip)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--panel-muted)]"
                  >
                    {tool.trim()}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowBug((value) => !value)}
                className="mt-4 font-mono text-[10px] tracking-[0.16em] text-amber-300/90 transition-colors hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                aria-expanded={showBug}
              >
                {showBug ? "HIDE THE HARD PART" : "THE HARDEST PART"}
              </button>

              {showBug && (
                <p className="mt-2 border-l-2 border-amber-400/40 pl-3 text-[12.5px] leading-relaxed text-[var(--panel-fg)]">
                  {project.hardestBug}
                </p>
              )}
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--panel-line)] bg-[var(--panel-bg-2)] px-3 py-1.5 font-mono text-[10px] text-[var(--panel-muted)]">
          <span>
            {hunting ? "TASK" : `${active + 1} / ${PROJECTS.length}`}
          </span>
          <button
            type="button"
            onClick={() => setHunting((value) => !value)}
            className="tracking-[0.14em] transition-colors hover:text-[var(--panel-strong)]"
          >
            {hunting ? "BACK TO PROJECTS" : "BUG HUNT →"}
          </button>
        </div>
      </div>
    </PanelFrame>
  );
}
