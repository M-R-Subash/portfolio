"use client";

import { softSkills, technicalSkills } from "@/components/Data";
import PanelFrame from "./PanelFrame";

type NotesPanelProps = { open: boolean; onClose: () => void };

/** The wall of sticky notes: skills as notes, level as a drawn bar. */
export default function NotesPanel({ open, onClose }: NotesPanelProps) {
  return (
    <PanelFrame open={open} onClose={onClose} label="Skills">
      <div className="max-h-[90dvh] overflow-y-auto px-4 py-6 sm:px-6">
        <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--panel-muted)]">THE WALL</p>
        <h2 className="mt-2 text-lg font-semibold tracking-tight text-[var(--panel-strong)]">
          What I build with
        </h2>
        <p className="mt-1 text-[12.5px] text-[var(--panel-muted)]">
          The bar is honesty, not a score. WordPress and CSS are where I am strongest.
        </p>

        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {technicalSkills.map((skill) => (
            <li
              key={skill.name}
              className="rounded-md border border-[var(--panel-line)] bg-[var(--panel-chip)] px-2.5 py-2"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12px] font-medium text-[var(--panel-strong)]">{skill.name}</span>
                <span className="font-mono text-[9.5px] text-[var(--panel-muted)]">{skill.level}</span>
              </div>
              <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-[var(--panel-line)]">
                <div
                  className="h-full rounded-full bg-[var(--panel-accent)]"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        <h3 className="mt-6 font-mono text-[10px] tracking-[0.24em] text-[var(--panel-muted)]">
          HOW I WORK
        </h3>
        <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {softSkills.map((skill) => (
            <li key={skill.name} className="text-[12.5px] leading-relaxed">
              <span className="font-medium text-[var(--panel-strong)]">{skill.name}</span>
              <span className="text-[var(--panel-muted)]"> — {skill.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </PanelFrame>
  );
}
