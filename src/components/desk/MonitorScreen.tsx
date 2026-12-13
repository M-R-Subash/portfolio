"use client";

import { useEffect, useMemo, useRef } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

const W = 384;
const H = 216;

type Row = { len: number; color: string; indent: number };

/** Small seeded random, so the screen looks the same on both renders. */
function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

/**
 * The live code glow on the monitor.
 * It draws abstract bars only. Real text at this size turns into mush,
 * and the room only needs the feeling of a screen that is working.
 * It redraws at 10 frames per second, not 60.
 */
export default function MonitorScreen({ visible }: { visible: boolean }) {
  const head = useRef(0);

  const screen = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 4;

    const random = seeded(7);
    const palette = ["#8fb6e0", "#7cc4ff", "#9fdfb4", "#ffcf8a", "#c3a6ff"];
    const rows: Row[] = Array.from({ length: 14 }, () => ({
      len: 40 + random() * 190,
      color: palette[Math.floor(random() * palette.length)],
      indent: random() > 0.7 ? 18 : random() > 0.5 ? 9 : 0,
    }));

    const draw = () => {
      if (!ctx) return;
      ctx.fillStyle = "#0a1220";
      ctx.fillRect(0, 0, W, H);

      const grad = ctx.createLinearGradient(0, 0, 0, 90);
      grad.addColorStop(0, "rgba(124,196,255,0.16)");
      grad.addColorStop(1, "rgba(124,196,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, 90);

      // editor tabs
      ctx.fillStyle = "#16233a";
      ctx.fillRect(0, 0, W, 22);
      ["#7cc4ff", "#9fdfb4", "#ffcf8a"].forEach((c, i) => {
        ctx.fillStyle = "#22334d";
        ctx.fillRect(14 + i * 74, 6, 62, 10);
        ctx.fillStyle = c;
        ctx.fillRect(14 + i * 74, 6, 10, 10);
      });

      // lines of "code"
      const offset = head.current % 12.5;
      rows.forEach((row, i) => {
        const y = 36 + i * 12.5 - offset;
        if (y < 26 || y > H - 14) return;
        ctx.fillStyle = row.color;
        ctx.globalAlpha = 0.85;
        ctx.fillRect(16 + row.indent, y, row.len, 3.5);
        ctx.globalAlpha = 0.35;
        ctx.fillRect(16 + row.indent, y + 5, row.len * 0.45, 2);
        ctx.globalAlpha = 1;
      });

      // blinking cursor on the line after the last one
      const cursorY = 36 + 14 * 12.5 - offset;
      if (cursorY > 26 && cursorY < H - 14) {
        ctx.fillStyle = "#7cc4ff";
        ctx.globalAlpha = 0.5 + 0.5 * Math.abs(Math.sin(head.current / 14));
        ctx.fillRect(16, cursorY, 7, 8);
        ctx.globalAlpha = 1;
      }

      // a slow scroll, so the screen never looks frozen
      head.current = (head.current + 0.9) % 175;
      texture.needsUpdate = true;
    };

    return { draw, texture };
  }, []);

  useEffect(() => {
    if (!visible) return;
    screen.draw();
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") screen.draw();
    }, 100);
    return () => window.clearInterval(id);
  }, [screen, visible]);

  return (
    <mesh position={[0, 0, 0.019]}>
      <planeGeometry args={[0.86, 0.48]} />
      <meshBasicMaterial map={screen.texture} toneMapped={false} />
    </mesh>
  );
}
