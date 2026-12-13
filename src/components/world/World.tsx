"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { pointerState, scrollState } from "./scrollState";

/** Small seeded random, so the world looks the same on every load. */
function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

const ACCENTS = ["#7cc4ff", "#9b8cff", "#5ef2c7"];

/** The camera flies down the corridor as the page scrolls. */
function Rig() {
  const camera = useThree((state) => state.camera);
  const reduced = useRef(false);
  const position = useRef(new THREE.Vector3(0, 0, 6));
  const look = useRef(new THREE.Vector3(0, 0, -6));
  const target = useRef(new THREE.Vector3(0, 0, 6));
  const lookTarget = useRef(new THREE.Vector3(0, 0, -6));

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = query.matches;
    const onChange = (event: MediaQueryListEvent) => {
      reduced.current = event.matches;
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useFrame((_, delta) => {
    const p = scrollState.progress;
    const sway = reduced.current ? 0.15 : 1;
    const k = reduced.current ? 1 : 1 - Math.exp(-3.4 * delta);

    target.current.set(
      pointerState.x * 0.6 * sway + Math.sin(p * Math.PI * 2) * 0.7,
      -pointerState.y * 0.4 * sway + Math.sin(p * Math.PI * 3) * 0.55,
      6 - p * 96,
    );
    position.current.lerp(target.current, k);
    camera.position.copy(position.current);

    lookTarget.current.set(
      pointerState.x * 0.9 * sway,
      -pointerState.y * 0.5 * sway,
      camera.position.z - 8,
    );
    look.current.lerp(lookTarget.current, k);
    camera.lookAt(look.current);
  });

  return null;
}

/** Glowing gates that you pass through while scrolling. */
function Gates() {
  const group = useRef<THREE.Group>(null);

  const gates = useMemo(() => {
    const random = seeded(31);
    return Array.from({ length: 27 }, (_, index) => ({
      z: -5 - index * 3.7,
      radius: 2.3 + random() * 2.6,
      x: (random() - 0.5) * 2.6,
      y: (random() - 0.5) * 1.8,
      tilt: (random() - 0.5) * 0.8,
      color: ACCENTS[index % ACCENTS.length],
    }));
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    group.current.children.forEach((child, index) => {
      child.rotation.z = gates[index].tilt + state.clock.elapsedTime * 0.06 * (index % 2 ? 1 : -1);
    });
  });

  return (
    <group ref={group}>
      {gates.map((gate) => (
        <mesh key={gate.z} position={[gate.x, gate.y, gate.z]}>
          <torusGeometry args={[gate.radius, 0.012, 6, 96]} />
          <meshBasicMaterial color={gate.color} transparent opacity={0.45} />
        </mesh>
      ))}
    </group>
  );
}

/** A large wireframe shell near the start, so the hero has a shape behind it. */
function Shell() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.05;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.15;
  });

  return (
    <mesh ref={mesh} position={[0, 0, -11]}>
      <icosahedronGeometry args={[3.4, 1]} />
      <meshBasicMaterial color="#22304d" wireframe transparent opacity={0.55} />
    </mesh>
  );
}

/** Distant dust, the depth cue of the whole scene. */
function Dust() {
  const positions = useMemo(() => {
    const random = seeded(7);
    const array = new Float32Array(1300 * 3);
    for (let i = 0; i < 1300; i += 1) {
      array[i * 3] = (random() - 0.5) * 44;
      array[i * 3 + 1] = (random() - 0.5) * 30;
      array[i * 3 + 2] = -random() * 120;
    }
    return array;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#9bb4d8"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/** Wireframe shapes that drift past the corridor. */
function Shards() {
  const group = useRef<THREE.Group>(null);

  const shards = useMemo(() => {
    const random = seeded(53);
    return Array.from({ length: 18 }, (_, index) => ({
      id: index,
      position: [
        (random() - 0.5) * 16 + (random() > 0.5 ? 5 : -5),
        (random() - 0.5) * 9,
        -8 - random() * 78,
      ] as [number, number, number],
      size: 0.25 + random() * 0.75,
      color: ACCENTS[index % ACCENTS.length],
      speed: 0.1 + random() * 0.25,
    }));
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    group.current.children.forEach((child, index) => {
      const shard = shards[index];
      child.rotation.x = state.clock.elapsedTime * shard.speed;
      child.rotation.y = state.clock.elapsedTime * shard.speed * 0.7;
      child.position.y = shard.position[1] + Math.sin(state.clock.elapsedTime * 0.3 + index) * 0.25;
    });
  });

  return (
    <group ref={group}>
      {shards.map((shard) => (
        <mesh key={shard.id} position={shard.position}>
          <icosahedronGeometry args={[shard.size, 0]} />
          <meshBasicMaterial color={shard.color} wireframe transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function Floor() {
  return (
    <gridHelper
      args={[220, 110, "#1d2c4a", "#0d1526"]}
      position={[0, -3.1, -42]}
    />
  );
}

export default function World() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6], fov: 62, near: 0.1, far: 140 }}
      style={{ pointerEvents: "none" }}
    >
      <color attach="background" args={["#05060a"]} />
      <fog attach="fog" args={["#05060a", 10, 54]} />

      <Rig />
      <Shell />
      <Gates />
      <Dust />
      <Shards />
      <Floor />
    </Canvas>
  );
}
