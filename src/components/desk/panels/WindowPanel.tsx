"use client";

import { useState } from "react";
import { CONTACT } from "../contact";
import PanelFrame from "./PanelFrame";

type WindowPanelProps = {
  open: boolean;
  onClose: () => void;
};

/** The window opens as a frosted glass card. Copy, do not retype. */
export default function WindowPanel({ open, onClose }: WindowPanelProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // The mailto link below still works if the clipboard is blocked.
    }
  };

  return (
    <PanelFrame open={open} onClose={onClose} label="Contact">
      <div className="relative max-h-[90dvh] overflow-y-auto">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--panel-accent)]/10 to-transparent" />

        <div className="relative px-5 py-6 sm:px-7">
          <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--panel-muted)]">THE WINDOW</p>
          <h2 className="mt-2 text-lg font-semibold tracking-tight text-[var(--panel-strong)]">
            Let us work together
          </h2>
          <p className="mt-1 text-[12.5px] text-[var(--panel-muted)]">
            {CONTACT.location} · {CONTACT.status}
          </p>

          <div className="mt-5 space-y-2">
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[var(--panel-line)] bg-[var(--panel-chip)] px-3 py-2.5">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--panel-muted)]">
                EMAIL
              </span>
              <a
                href={`mailto:${CONTACT.email}`}
                className="min-w-0 flex-1 truncate text-[13px] text-[var(--panel-strong)] hover:text-[var(--panel-accent)]"
              >
                {CONTACT.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="rounded border border-[var(--panel-line)] px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-[var(--panel-fg)] transition-colors hover:border-[var(--panel-accent)] hover:text-[var(--panel-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--panel-accent)]"
              >
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>

            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[var(--panel-line)] bg-[var(--panel-chip)] px-3 py-2.5 text-[13px] text-[var(--panel-strong)] transition-colors hover:border-[var(--panel-accent)]"
            >
              <span>GitHub</span>
              <span className="font-mono text-[10px] text-[var(--panel-muted)]">@M-R-Subash ↗</span>
            </a>

            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[var(--panel-line)] bg-[var(--panel-chip)] px-3 py-2.5 text-[13px] text-[var(--panel-strong)] transition-colors hover:border-[var(--panel-accent)]"
            >
              <span>LinkedIn</span>
              <span className="font-mono text-[10px] text-[var(--panel-muted)]">m-r-subash ↗</span>
            </a>
          </div>

          <a
            href={`mailto:${CONTACT.email}?subject=Hello%20Subash`}
            className="mt-5 flex w-full items-center justify-center rounded-lg bg-[var(--panel-accent)] px-4 py-2.5 text-[13px] font-semibold tracking-tight text-[var(--panel-accent-ink)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--panel-accent)]"
          >
            Write me an email
          </a>
        </div>
      </div>
    </PanelFrame>
  );
}
