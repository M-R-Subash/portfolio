"use client";

import { useRef, type ReactNode } from "react";

type TiltProps = {
  children: ReactNode;
  className?: string;
  max?: number;
};

/**
 * Follows the pointer with a small 3D tilt and a light spot.
 * The styles are written on the element, so nothing re-renders.
 */
export default function Tilt({ children, className = "", max = 7 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
    element.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
    element.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
    element.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const element = ref.current;
    if (!element) return;
    element.style.setProperty("--rx", "0deg");
    element.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`tilt ${className}`}
    >
      {children}
    </div>
  );
}
