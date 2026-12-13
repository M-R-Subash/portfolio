"use client";

import { educationData } from "@/components/Data";
import PanelFrame from "./PanelFrame";

type NotebookPanelProps = { open: boolean; onClose: () => void };

const CV_PATH = "/Fresher%20-%20Frontend%20Developer%20-%20Subash%20M%20R.pdf";

/** The notebook is a two-column spread: schooling on the left, the CV on the right. */
export default function NotebookPanel({ open, onClose }: NotebookPanelProps) {
  return (
    <PanelFrame open={open} onClose={onClose} label="Education and CV">
      <div className="max-h-[90dvh] overflow-y-auto">
        <div className="grid grid-cols-1 gap-0 sm:grid-cols-[1.15fr_1fr]">
          {/* left page */}
          <div className="desk-paper px-5 py-6 sm:px-6">
            <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--panel-muted)]">
              THE LEFT PAGE
            </p>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-[var(--panel-strong)]">
              Where I studied
            </h2>

            <ol className="mt-4 space-y-4">
              {educationData.map((entry) => (
                <li key={entry.id} className="border-l border-[var(--panel-line)] pl-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="text-[13px] font-semibold text-[var(--panel-strong)]">
                      {entry.degree}
                    </h3>
                    <span className="font-mono text-[10px] text-[var(--panel-muted)]">{entry.year}</span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-[var(--panel-muted)]">{entry.institution}</p>
                  {entry.grade && (
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.1em] text-[var(--panel-accent)]">
                      {entry.grade}
                    </p>
                  )}
                  {entry.projects && (
                    <ul className="mt-1.5 space-y-0.5">
                      {entry.projects.map((project) => (
                        <li key={project} className="text-[11.5px] leading-relaxed text-[var(--panel-fg)]">
                          · {project}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* right page */}
          <div className="border-t border-[var(--panel-line)] px-5 py-6 sm:border-l sm:border-t-0 sm:px-6">
            <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--panel-muted)]">
              THE RIGHT PAGE
            </p>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-[var(--panel-strong)]">
              The CV
            </h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--panel-fg)]">
              One page, frontend focus. Fresher, but with shipped client work behind it.
            </p>

            <a
              href={CV_PATH}
              download
              className="mt-4 flex items-center justify-between rounded-lg border border-[var(--panel-line)] bg-[var(--panel-chip)] px-3 py-3 transition-colors hover:border-[var(--panel-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--panel-accent)]"
            >
              <span>
                <span className="block text-[12.5px] font-medium text-[var(--panel-strong)]">
                  Subash M R — Frontend Developer
                </span>
                <span className="mt-0.5 block font-mono text-[10px] text-[var(--panel-muted)]">
                  PDF · download
                </span>
              </span>
              <span aria-hidden="true" className="text-[var(--panel-accent)]">
                ↓
              </span>
            </a>

            <p className="mt-4 font-mono text-[10px] leading-relaxed text-[var(--panel-muted)]">
              Prefer to read here? Every section of the CV is already on this page and the monitor.
            </p>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}
