"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import MonitorPanel from "./panels/MonitorPanel";
import NotePanel from "./panels/NotePanel";
import NotebookPanel from "./panels/NotebookPanel";
import NotesPanel from "./panels/NotesPanel";
import MugPanel from "./panels/MugPanel";
import PaperPanel from "./panels/PaperPanel";
import WindowPanel from "./panels/WindowPanel";
import { DOCK_ITEMS, type DeskFocus, type HiddenId } from "./types";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <p className="font-mono text-xs tracking-[0.3em] text-zinc-500">BUILDING THE ROOM...</p>
    </div>
  ),
});

const FOUND_KEY = "desk-found";

function readFound(): Record<HiddenId, boolean> {
  const empty = { key: false, photo: false, ticket: false };
  if (typeof window === "undefined") return empty;
  try {
    const saved = window.localStorage.getItem(FOUND_KEY);
    if (!saved) return empty;
    const value = JSON.parse(saved) as Partial<Record<HiddenId, boolean>>;
    return { key: !!value.key, photo: !!value.photo, ticket: !!value.ticket };
  } catch {
    return empty;
  }
}

export default function DeskRoom() {
  const [active, setActive] = useState(true);
  const [focus, setFocus] = useState<DeskFocus | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [found, setFound] = useState<Record<HiddenId, boolean>>(readFound);
  const [noteOpen, setNoteOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState<string | null>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Stop the render loop when the tab is hidden. A hidden canvas must not cost money.
  useEffect(() => {
    const onChange = () => setActive(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onChange);
    return () => {
      document.removeEventListener("visibilitychange", onChange);
      document.body.style.cursor = "default";
    };
  }, []);

  // The tool cursor follows the mouse without a React re-render on every move.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const element = ringRef.current;
      if (!element) return;
      element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // 1-6 jump to an object, Escape closes.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = DOCK_ITEMS.find((item) => item.n === event.key);
      if (target) {
        setFocus(target.key);
        setNoteOpen(false);
        return;
      }
      if (event.key === "Escape") {
        setFocus(null);
        setNoteOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = useCallback(() => setFocus(null), []);

  const find = useCallback((id: HiddenId) => {
    setFound((current) => {
      const next = { ...current, [id]: true };
      try {
        window.localStorage.setItem(FOUND_KEY, JSON.stringify(next));
      } catch {
        // Not saved, but the find still counts for this visit.
      }
      return next;
    });
  }, []);

  const foundCount = Object.values(found).filter(Boolean).length;
  const openAll = () => {
    if (foundCount === 3) setNoteOpen(true);
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#07070a] text-zinc-200">
      {still ? (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{ backgroundImage: `url(${still})` }}
          aria-hidden="true"
        />
      ) : (
        <Scene
          active={active}
          focus={focus}
          found={found}
          onFocus={setFocus}
          onHover={setHover}
          onFind={find}
          onReady={() => setReady(true)}
          onLowFps={setStill}
        />
      )}

      {/* The tool cursor: a ring and the name of the thing under it. */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden transition-opacity duration-150 [@media(hover:hover)]:block ${
          hover && !focus && !still ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="relative -translate-x-1/2 -translate-y-1/2">
          <div className="h-9 w-9 rounded-full border border-sky-200/50" />
          <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/60 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-sky-100">
            {hover}
          </span>
        </div>
      </div>

      {/* HUD. Thin, quiet, and it never sits on the desk. */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between p-4 sm:p-8">
        <div>
          <p className="font-mono text-[10px] tracking-[0.32em] text-zinc-500">THE DESK</p>
          <h1 className="mt-2 text-sm font-semibold tracking-tight text-zinc-200 sm:text-base">
            Subash M R
          </h1>
          <p className="mt-1 hidden max-w-[17rem] text-[11px] leading-relaxed text-zinc-500 sm:block">
            3:00 AM. Click the objects. Keys 1–6 jump. Click the lamp to change the light.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/plain"
            className="pointer-events-auto rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-200"
          >
            READ AS TEXT
          </Link>
          <Link
            href="/"
            className="pointer-events-auto hidden rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-200 sm:block"
          >
            SITE
          </Link>
        </div>
      </header>

      {/* Discovery pill: a paper tab, not a game HUD. */}
      <button
        type="button"
        onClick={openAll}
        title={foundCount === 3 ? "Open the note" : "Three things are hidden in this room"}
        className="absolute bottom-4 left-4 z-30 rounded-md border border-amber-200/20 bg-amber-100/10 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-amber-100/80 backdrop-blur-sm transition-colors hover:border-amber-200/40 sm:bottom-8 sm:left-8"
      >
        {foundCount} / 3 {foundCount === 3 ? "· READ NOTE" : "FOUND"}
      </button>

      {/* The dock: late, small, and never on the desk. */}
      <nav
        aria-label="Desk objects"
        className="dock-late absolute inset-x-0 bottom-3 z-30 flex justify-center px-3 sm:bottom-6"
      >
        <div className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-white/10 bg-black/50 px-1.5 py-1.5 backdrop-blur-md">
          {DOCK_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFocus(item.key)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[10px] tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                focus === item.key
                  ? "bg-white/15 text-white"
                  : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
              }`}
            >
              <span aria-hidden="true" className="text-[9px] text-zinc-600">
                {item.n}
              </span>
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="pointer-events-none absolute bottom-4 right-4 z-20 font-mono text-[10px] tracking-[0.2em] text-zinc-600 sm:bottom-8 sm:right-8">
        <span id="desk-fps">{still ? "—" : "--"}</span> FPS
      </div>

      <MonitorPanel open={focus === "monitor"} onClose={close} />
      <PaperPanel open={focus === "papers"} onClose={close} />
      <NotesPanel open={focus === "notes"} onClose={close} />
      <MugPanel open={focus === "mug"} onClose={close} />
      <NotebookPanel open={focus === "notebook"} onClose={close} />
      <WindowPanel open={focus === "window"} onClose={close} />
      <NotePanel open={noteOpen} onClose={() => setNoteOpen(false)} />

      {/* Boot screen: honest, once per visit, and it can be skipped at any time. */}
      {!ready && !still && (
        <div className="absolute inset-0 z-[60] flex flex-col items-center justify-center bg-[#07070a] transition-opacity duration-500">
          <p className="font-mono text-[10px] tracking-[0.34em] text-zinc-500">BUILDING THE ROOM</p>
          <div className="mt-4 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
            <div className="boot-bar h-full w-full origin-left bg-sky-300/70" />
          </div>
          <Link
            href="/plain"
            className="mt-6 font-mono text-[10px] tracking-[0.2em] text-zinc-500 underline-offset-4 hover:text-zinc-300 hover:underline"
          >
            SKIP AND READ AS TEXT
          </Link>
        </div>
      )}
    </div>
  );
}
