"use client";

import { useEffect, useRef } from "react";

type CircleFillProps = {
  className?: string;
};

/**
 * Direction-aware circular fill overlay.
 * Drop inside any `group relative overflow-hidden` button or link.
 * Expands from the exact pointer entry point and collapses toward the exit point.
 */
export default function CircleFill({ className = "bg-[#3b66f5]" }: CircleFillProps) {
  const circleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const circle = circleRef.current;
    const parent = circle?.parentElement;
    if (!circle || !parent) return;

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const getCoords = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        size: Math.hypot(rect.width, rect.height) * 2,
      };
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduceMotionQuery.matches) return;

      const { x, y, size } = getCoords(e);
      circle.style.width = `${size}px`;
      circle.style.height = `${size}px`;
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;
      circle.style.transition = "none";
      circle.style.transform = "translate(-50%, -50%) scale(0)";

      // Flush initial position/scale before animating in
      void circle.offsetWidth;

      circle.style.transition = "transform 1.4s cubic-bezier(0.45, 0, 0.25, 1)";
      circle.style.transform = "translate(-50%, -50%) scale(1)";
    };

    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      const { x, y } = getCoords(e);
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;
      circle.style.transition =
        "transform 0.65s cubic-bezier(0.4, 0, 0.2, 1), left 0.65s cubic-bezier(0.4, 0, 0.2, 1), top 0.65s cubic-bezier(0.4, 0, 0.2, 1)";
      circle.style.transform = "translate(-50%, -50%) scale(0)";
    };

    parent.addEventListener("pointerenter", onEnter);
    parent.addEventListener("pointerleave", onLeave);

    return () => {
      parent.removeEventListener("pointerenter", onEnter);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <span
      ref={circleRef}
      aria-hidden="true"
      style={{ transform: "translate(-50%, -50%) scale(0)" }}
      className={`pointer-events-none absolute rounded-full ${className}`}
    />
  );
}
