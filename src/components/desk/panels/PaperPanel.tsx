"use client";

import { experienceData } from "@/components/Data";
import PanelFrame from "./PanelFrame";

type PaperPanelProps = { open: boolean; onClose: () => void };

/** The papers are the internship. One sheet, slightly informal, real bullets. */
export default function PaperPanel({ open, onClose }: PaperPanelProps) {
  return (
    <PanelFrame open={open} onClose={onClose} label="Experience">
      <div className="desk-paper max-h-[90dvh] overflow-y-auto px-5 py-6 font-serif sm:px-8 sm:py-8">
        <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--panel-muted)]">
          A SHEET OF NOTES
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--panel-strong)]">
          What I am doing now
        </h2>

        {experienceData.map((job) => (
          <article key={job.id} className="mt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-[15px] font-semibold text-[var(--panel-strong)]">{job.degree}</h3>
              <span className="font-mono text-[10.5px] tracking-[0.12em] text-[var(--panel-muted)]">
                {job.year}
              </span>
            </div>
            <p className="mt-0.5 text-[13px] text-[var(--panel-muted)]">{job.institution}</p>

            <ul className="mt-3 space-y-2">
              {job.projects?.map((line) => (
                <li key={line} className="flex gap-2.5 text-[13.5px] leading-relaxed">
                  <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-[var(--panel-accent)]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}

        <p className="mt-6 border-t border-[var(--panel-line)] pt-3 font-mono text-[10.5px] leading-relaxed text-[var(--panel-muted)]">
          The full list of projects is on the monitor. The CV is in the notebook.
        </p>
      </div>
    </PanelFrame>
  );
}
