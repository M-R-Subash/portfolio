"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import Room from "./Room";
import { CAMERA_TARGETS, type DeskFocus, type HiddenId } from "./types";

/** Small seeded random, so the dust sits in the same place on every load. */
function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

/** Camera with heavy mouse parallax, a drag pan on touch, and a flight to the focused object. */
function Rig({
  reduceMotion,
  focus,
  pan,
}: {
  reduceMotion: boolean;
  focus: DeskFocus | null;
  pan: React.RefObject<number>;
}) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const pointer = useThree((state) => state.pointer);
  const position = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3(...CAMERA_TARGETS.wide.look));
  const lookTarget = useRef(new THREE.Vector3(...CAMERA_TARGETS.wide.look));

  useFrame((_, delta) => {
    const narrow = size.width / Math.max(size.height, 1) < 1.1;
    const target = focus ? CAMERA_TARGETS[focus] : CAMERA_TARGETS.wide;
    const shift = focus ? pan.current * 0.35 : pan.current;

    // No parallax while a panel is open: the camera must hold still.
    const px = focus || reduceMotion ? 0 : pointer.x;
    const py = focus || reduceMotion ? 0 : pointer.y;

    position.current.set(
      target.pos[0] + shift + px * 0.16,
      target.pos[1] + py * 0.09,
      target.pos[2] + (narrow && !focus ? 1.35 : 0),
    );

    // Reduced motion means no flight: the camera is simply there.
    const k = reduceMotion ? 1 : 1 - Math.exp(-(focus ? 5.2 : 3.2) * delta);
    camera.position.lerp(position.current, k);

    lookTarget.current.set(
      target.look[0] + shift * 0.8,
      target.look[1] + py * 0.03,
      target.look[2],
    );
    look.current.lerp(lookTarget.current, k);
    camera.lookAt(look.current);
  });

  return null;
}

/** One finger drag on the desk moves the camera left and right. */
function TouchPan({ enabled, pan }: { enabled: boolean; pan: React.RefObject<number> }) {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const element = gl.domElement;
    let startX: number | null = null;
    let base = 0;

    const down = (event: PointerEvent) => {
      if (!enabled || event.pointerType === "mouse") return;
      startX = event.clientX;
      base = pan.current;
    };
    const move = (event: PointerEvent) => {
      if (startX === null) return;
      const dx = event.clientX - startX;
      pan.current = Math.max(-0.85, Math.min(0.85, base - dx * 0.0026));
    };
    const up = () => {
      startX = null;
    };

    element.addEventListener("pointerdown", down);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
    return () => {
      element.removeEventListener("pointerdown", down);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
    };
  }, [gl, enabled, pan]);

  return null;
}

/** A few specks of dust in the lamp light. Cheap, and it makes the room breathe. */
function Dust({ reduceMotion }: { reduceMotion: boolean }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const random = seeded(11);
    const array = new Float32Array(160 * 3);
    for (let i = 0; i < 160; i += 1) {
      array[i * 3] = (random() - 0.5) * 2.6;
      array[i * 3 + 1] = 0.8 + random() * 1.2;
      array[i * 3 + 2] = -0.7 + random() * 1.3;
    }
    return array;
  }, []);

  useFrame((state) => {
    if (!points.current || reduceMotion) return;
    points.current.position.setY(Math.sin(state.clock.elapsedTime * 0.12) * 0.03);
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.008}
        color="#ffd9a8"
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Writes the frame rate into #desk-fps, calls onReady on the first frame,
 * and on a weak device it takes one still picture so the room can fall back.
 */
function PerfGuard({ onReady, onLowFps }: { onReady: () => void; onLowFps: (url: string) => void }) {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);
  const frames = useRef(0);
  const elapsed = useRef(0);
  const slowSeconds = useRef(0);
  const ready = useRef(false);
  const warned = useRef(false);

  useFrame((_, delta) => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }

    frames.current += 1;
    elapsed.current += delta;
    if (elapsed.current < 1) return;

    const fps = frames.current / elapsed.current;
    frames.current = 0;
    elapsed.current = 0;

    const element = document.getElementById("desk-fps");
    if (element) element.textContent = String(Math.round(fps));

    if (warned.current) return;
    if (fps < 26) {
      slowSeconds.current += 1;
      if (slowSeconds.current >= 3) {
        warned.current = true;
        gl.render(scene, camera);
        onLowFps(gl.domElement.toDataURL("image/jpeg", 0.82));
      }
    } else {
      slowSeconds.current = 0;
    }
  });

  return null;
}

type SceneProps = {
  active: boolean;
  focus: DeskFocus | null;
  found: Record<HiddenId, boolean>;
  onFocus: (target: DeskFocus) => void;
  onHover: (name: string | null) => void;
  onFind: (id: HiddenId) => void;
  onReady: () => void;
  onLowFps: (url: string) => void;
};

export default function Scene({
  active,
  focus,
  found,
  onFocus,
  onHover,
  onFind,
  onReady,
  onLowFps,
}: SceneProps) {
  const [lampOn, setLampOn] = useState(true);
  const pan = useRef(0);
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => setReduceMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 1.52, 3.15], fov: 38, near: 0.1, far: 30 }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.06;
      }}
    >
      <color attach="background" args={["#07070a"]} />
      <fog attach="fog" args={["#07070a", 4.5, 10]} />

      <Rig reduceMotion={reduceMotion} focus={focus} pan={pan} />
      <TouchPan enabled={!focus} pan={pan} />
      <Room
        lampOn={lampOn}
        onToggleLamp={() => setLampOn((on) => !on)}
        screenVisible={active}
        onFocus={onFocus}
        onHover={onHover}
        found={found}
        onFind={onFind}
      />
      <Dust reduceMotion={reduceMotion} />
      <PerfGuard onReady={onReady} onLowFps={onLowFps} />
    </Canvas>
  );
}
