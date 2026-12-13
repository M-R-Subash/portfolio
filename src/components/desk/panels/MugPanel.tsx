"use client";

import { CONTACT } from "../contact";
import PanelFrame from "./PanelFrame";

type MugPanelProps = { open: boolean; onClose: () => void };

/** The mug is the short, human version. Three lines, no list. */
export default function MugPanel({ open, onClose }: MugPanelProps) {
  return (
    <PanelFrame open={open} onClose={onClose} label="About me">
      <div className="max-h-[90dvh] overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
        <p className="font-mono text-[10px] tracking-[0.3em] text-[var(--panel-muted)]">
          A MUG OF COFFEE
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--panel-strong)]">
          Subash M R
        </h2>
        <p className="mt-1 font-mono text-[10.5px] tracking-[0.12em] text-[var(--panel-muted)]">
          FRONTEND · {CONTACT.location.toUpperCase()}
        </p>

        <div className="mt-5 space-y-3 text-[13.5px] leading-relaxed">
          <p>
            I build web pages that load fast and feel calm. Most of my work is WordPress and Shopify
            for real clients, and React with TypeScript when the page needs to think.
          </p>
          <p>
            I started in a school computer lab, making one page until the scroll felt right. That is
            still the part I care about: the small motion that makes a page feel alive.
          </p>
          <p>
            Right now I am learning the deeper side of React: rendering, state, and how to keep a
            page smooth when it gets heavy. This room is part of that practice.
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--panel-line)] pt-4 font-mono text-[10.5px]">
          <div>
            <dt className="text-[var(--panel-muted)]">NOW</dt>
            <dd className="mt-1 text-[var(--panel-fg)]">
              Full Stack Intern, YS Innovation
            </dd>
          </div>
          <div>
            <dt className="text-[var(--panel-muted)]">STRONGEST</dt>
            <dd className="mt-1 text-[var(--panel-fg)]">HTML · CSS · WordPress</dd>
          </div>
          <div>
            <dt className="text-[var(--panel-muted)]">LEARNING</dt>
            <dd className="mt-1 text-[var(--panel-fg)]">React · TypeScript · Three.js</dd>
          </div>
          <div>
            <dt className="text-[var(--panel-muted)]">OPEN TO</dt>
            <dd className="mt-1 text-[var(--panel-fg)]">Frontend roles</dd>
          </div>
        </dl>
      </div>
    </PanelFrame>
  );
}
