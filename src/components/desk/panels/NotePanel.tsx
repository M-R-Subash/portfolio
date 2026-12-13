"use client";

import PanelFrame from "./PanelFrame";

type NotePanelProps = { open: boolean; onClose: () => void };

/**
 * The reward for finding the key, the photo, and the ticket.
 * This text appears nowhere else on the site.
 */
export default function NotePanel({ open, onClose }: NotePanelProps) {
  return (
    <PanelFrame open={open} onClose={onClose} label="A note from me">
      <div className="desk-paper max-h-[90dvh] overflow-y-auto px-5 py-7 font-serif sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--panel-muted)]">
          FOUND: 3 / 3
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--panel-strong)]">
          Why I code
        </h2>

        <div className="mt-4 space-y-3 text-[14px] leading-relaxed">
          <p>
            I did not start because I wanted to build apps. I started because I wanted one page to
            behave the way I pictured it in my head.
          </p>
          <p>
            It took me two weeks to make a button move the way I wanted. Nobody asked for that. But
            I saw the gap between how it looked and how it could feel, and I could not leave it.
          </p>
          <p>
            That is still the work. Most days it is not clever. It is a page that scrolls 40 pixels
            too little, or a screen that flashes for one second, or a light in a room that looks
            wrong until you move it two centimetres. I like those small problems more than the loud
            ones.
          </p>
          <p>
            This room is the same thing at a larger size. It is not finished. It is the page that
            is still a little wrong, in a way I want to fix tomorrow.
          </p>
        </div>

        <p className="mt-6 border-t border-[var(--panel-line)] pt-3 font-mono text-[10px] tracking-[0.2em] text-[var(--panel-muted)]">
          — SUBASH M R
        </p>
      </div>
    </PanelFrame>
  );
}
