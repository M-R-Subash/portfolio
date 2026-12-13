"use client";

import { RoundedBox } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import MonitorScreen from "./MonitorScreen";
import type { DeskFocus, HiddenId } from "./types";

const COLORS = {
  wood: "#3b2a1e",
  woodDark: "#2a1d14",
  wall: "#0d0d11",
  floor: "#08080a",
  metal: "#1a1a1f",
  metalLight: "#2a2a31",
  paper: "#e8e0d0",
  keyCap: "#c9c1b4",
  mug: "#cfc7b8",
  ink: "#141414",
  screenGlow: "#0a1220",
};

const NOTES = [
  { pos: [-1.55, 1.62, -0.95], rot: 0.05, color: "#f2d06b" },
  { pos: [-1.28, 1.78, -0.95], rot: -0.07, color: "#f2a2a2" },
  { pos: [1.28, 1.55, -0.95], rot: 0.06, color: "#a9d7f2" },
  { pos: [1.56, 1.72, -0.95], rot: -0.04, color: "#b9e8bf" },
] as const;

type RoomProps = {
  lampOn: boolean;
  onToggleLamp: () => void;
  screenVisible: boolean;
  onFocus: (target: DeskFocus) => void;
  onHover: (name: string | null) => void;
  found: Record<HiddenId, boolean>;
  onFind: (id: HiddenId) => void;
};

/** Kept outside the component: it touches the DOM and runs only on events. */
function pointCursor(on: boolean) {
  document.body.style.cursor = on ? "pointer" : "default";
}

export default function Room({
  lampOn,
  onToggleLamp,
  screenVisible,
  onFocus,
  onHover,
  found,
  onFind,
}: RoomProps) {

  /** Hover shows the name, click flies the camera to the object. */
  const openable = (name: string, target: DeskFocus) => ({
    onPointerOver: (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation();
      onHover(name);
      pointCursor(true);
    },
    onPointerOut: () => {
      onHover(null);
      pointCursor(false);
    },
    onClick: (event: ThreeEvent<MouseEvent>) => {
      event.stopPropagation();
      onFocus(target);
    },
  });

  return (
    <group>
      {/* ---------- room shell ---------- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color={COLORS.floor} roughness={0.95} />
      </mesh>

      <mesh position={[0, 1.4, -1.05]} receiveShadow>
        <boxGeometry args={[4.6, 2.8, 0.12]} />
        <meshStandardMaterial color={COLORS.wall} roughness={0.9} />
      </mesh>

      {/* window: cold light from the street */}
      <group position={[1.75, 1.55, -0.98]} {...openable("Contact", "window")}>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.62, 0.82]} />
          <meshStandardMaterial
            color="#0e1a26"
            emissive="#8fb4cc"
            emissiveIntensity={0.28}
            roughness={0.2}
            metalness={0}
          />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[0.7, 0.9, 0.03]} />
          <meshStandardMaterial color={COLORS.metal} roughness={0.6} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[0.6, 0.8]} />
          <meshStandardMaterial color="#0e1a26" emissive="#8fb4cc" emissiveIntensity={0.22} />
        </mesh>
        {/* mullions */}
        <mesh position={[0, 0, 0.065]}>
          <boxGeometry args={[0.012, 0.8, 0.01]} />
          <meshStandardMaterial color={COLORS.metal} />
        </mesh>
        <mesh position={[0, 0, 0.065]}>
          <boxGeometry args={[0.6, 0.012, 0.01]} />
          <meshStandardMaterial color={COLORS.metal} />
        </mesh>
      </group>

      {/* sticky notes on the wall */}
      <group {...openable("Skills", "notes")}>
        {NOTES.map((note, i) => (
          <mesh
            key={i}
            position={note.pos as unknown as [number, number, number]}
            rotation={[0, 0, note.rot]}
          >
            <planeGeometry args={[0.15, 0.15]} />
            <meshStandardMaterial color={note.color} roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* ---------- desk ---------- */}
      <RoundedBox
        args={[2.5, 0.06, 1.08]}
        radius={0.012}
        smoothness={2}
        position={[0, 0.73, 0.12]}
        receiveShadow
        castShadow
      >
        <meshStandardMaterial color={COLORS.wood} roughness={0.62} metalness={0.05} />
      </RoundedBox>

      {[
        [-1.14, -0.32],
        [-1.14, 0.52],
        [1.14, -0.32],
        [1.14, 0.52],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.36, z]} castShadow>
          <boxGeometry args={[0.065, 0.72, 0.065]} />
          <meshStandardMaterial color={COLORS.woodDark} roughness={0.8} />
        </mesh>
      ))}

      {/* ---------- monitor ---------- */}
      <group position={[0, 1.27, -0.44]} rotation={[-0.05, 0, 0]} {...openable("Projects", "monitor")}>
        <RoundedBox args={[0.98, 0.6, 0.04]} radius={0.012} smoothness={2} castShadow>
          <meshStandardMaterial color={COLORS.metal} roughness={0.5} metalness={0.3} />
        </RoundedBox>
        <MonitorScreen visible={screenVisible} />
        <mesh position={[0, -0.285, 0.021]}>
          <boxGeometry args={[0.05, 0.008, 0.004]} />
          <meshStandardMaterial color="#2f3b4a" emissive="#7cc4ff" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* monitor stand */}
      <mesh position={[0, 0.99, -0.52]} castShadow>
        <cylinderGeometry args={[0.028, 0.036, 0.26, 20]} />
        <meshStandardMaterial color={COLORS.metalLight} roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.775, -0.46]} castShadow>
        <boxGeometry args={[0.36, 0.022, 0.2]} />
        <meshStandardMaterial color={COLORS.metalLight} roughness={0.5} metalness={0.4} />
      </mesh>

      {/* ---------- keyboard + mouse ---------- */}
      <group position={[0, 0.778, 0.24]} rotation={[-0.03, 0, 0]}>
        <RoundedBox args={[0.54, 0.024, 0.18]} radius={0.006} smoothness={2} castShadow>
          <meshStandardMaterial color={COLORS.metalLight} roughness={0.6} metalness={0.2} />
        </RoundedBox>
        <mesh position={[0, 0.013, 0]}>
          <planeGeometry args={[0.5, 0.15]} />
          <meshStandardMaterial color="#171a20" roughness={0.85} />
        </mesh>
      </group>

      <mesh position={[0.42, 0.782, 0.22]} scale={[0.036, 0.022, 0.058]} castShadow>
        <sphereGeometry args={[1, 18, 14]} />
        <meshStandardMaterial color={COLORS.metalLight} roughness={0.55} metalness={0.2} />
      </mesh>

      {/* ---------- mug ---------- */}
      <group position={[-0.68, 0.79, 0.26]} {...openable("About", "mug")}>
        <mesh castShadow>
          <cylinderGeometry args={[0.056, 0.05, 0.105, 24]} />
          <meshStandardMaterial color={COLORS.mug} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.052, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.004, 24]} />
          <meshStandardMaterial color="#3a2a1e" roughness={0.9} />
        </mesh>
        <mesh position={[0.062, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.028, 0.008, 10, 20]} />
          <meshStandardMaterial color={COLORS.mug} roughness={0.55} />
        </mesh>
      </group>

      {/* ---------- papers + notebook + pen ---------- */}
      <group {...openable("Experience", "papers")}>
        {[0, 1, 2].map((i) => (
          <RoundedBox
            key={i}
            args={[0.24, 0.005, 0.32]}
            radius={0.002}
            smoothness={1}
            position={[-0.52 + i * 0.006, 0.765 + i * 0.006, -0.02]}
            rotation={[0, 0.08 - i * 0.05, 0.02]}
            castShadow
          >
            <meshStandardMaterial color={i === 2 ? "#f4eee2" : COLORS.paper} roughness={0.95} />
          </RoundedBox>
        ))}
      </group>

      <group position={[0.58, 0.766, -0.02]} rotation={[0, -0.16, 0.01]} {...openable("Education", "notebook")}>
        <RoundedBox args={[0.23, 0.016, 0.31]} radius={0.004} smoothness={2} castShadow>
          <meshStandardMaterial color="#7a5a3e" roughness={0.85} />
        </RoundedBox>
        <mesh position={[0.004, 0.011, 0]} rotation={[0, 0.06, 0]}>
          <planeGeometry args={[0.2, 0.28]} />
          <meshStandardMaterial color="#efe6d4" roughness={0.95} />
        </mesh>
      </group>

      <mesh position={[0.26, 0.776, -0.08]} rotation={[0, 0.5, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.004, 0.004, 0.14, 8]} />
        <meshStandardMaterial color={COLORS.ink} roughness={0.5} />
      </mesh>

      {/* ---------- three hidden things (task 1) ---------- */}
      <mesh
        position={[-0.63, 0.752, 0.1]}
        rotation={[0, 0.5, 0]}
        visible={!found.key}
        onClick={(event) => {
          event.stopPropagation();
          onFind("key");
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover("a small key");
          pointCursor(true);
        }}
        onPointerOut={() => {
          onHover(null);
          pointCursor(false);
        }}
      >
        <boxGeometry args={[0.05, 0.004, 0.014]} />
        <meshStandardMaterial color="#c9a24a" metalness={0.85} roughness={0.3} />
      </mesh>

      <mesh
        position={[0.72, 0.8, -0.5]}
        rotation={[-0.32, -0.3, 0]}
        visible={!found.photo}
        onClick={(event) => {
          event.stopPropagation();
          onFind("photo");
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover("a photograph");
          pointCursor(true);
        }}
        onPointerOut={() => {
          onHover(null);
          pointCursor(false);
        }}
      >
        <planeGeometry args={[0.07, 0.09]} />
        <meshStandardMaterial color="#d9d2c2" roughness={0.8} side={2} />
      </mesh>

      <mesh
        position={[0.62, 0.786, 0.09]}
        rotation={[-Math.PI / 2, 0, 0.4]}
        visible={!found.ticket}
        onClick={(event) => {
          event.stopPropagation();
          onFind("ticket");
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover("a ticket");
          pointCursor(true);
        }}
        onPointerOut={() => {
          onHover(null);
          pointCursor(false);
        }}
      >
        <planeGeometry args={[0.06, 0.1]} />
        <meshStandardMaterial color="#e8b2a0" roughness={0.85} side={2} />
      </mesh>

      {/* ---------- lamp (clickable) ---------- */}
      <group
        position={[-0.95, 0.76, -0.35]}
        onClick={(e) => {
          e.stopPropagation();
          onToggleLamp();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          pointCursor(true);
        }}
        onPointerOut={() => pointCursor(false)}
      >
        <mesh castShadow>
          <cylinderGeometry args={[0.095, 0.11, 0.026, 28]} />
          <meshStandardMaterial color={COLORS.metal} roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[0.05, 0.28, 0]} rotation={[0, 0, -0.16]} castShadow>
          <cylinderGeometry args={[0.011, 0.013, 0.56, 12]} />
          <meshStandardMaterial color={COLORS.metalLight} roughness={0.45} metalness={0.5} />
        </mesh>
        <mesh position={[0.24, 0.62, 0.02]} rotation={[0.35, 0, 0.55]} castShadow>
          <cylinderGeometry args={[0.011, 0.011, 0.34, 12]} />
          <meshStandardMaterial color={COLORS.metalLight} roughness={0.45} metalness={0.5} />
        </mesh>
        <mesh position={[0.35, 0.78, 0.05]} rotation={[0.32, 0, 0.1]} castShadow>
          <cylinderGeometry args={[0.05, 0.125, 0.13, 28, 1, true]} />
          <meshStandardMaterial
            color={COLORS.metalLight}
            roughness={0.4}
            metalness={0.5}
            side={2}
          />
        </mesh>
        <mesh position={[0.35, 0.75, 0.05]}>
          <sphereGeometry args={[0.032, 16, 12]} />
          <meshStandardMaterial
            color="#fff2d6"
            emissive="#ffb46b"
            emissiveIntensity={lampOn ? 3.2 : 0}
            toneMapped={false}
          />
        </mesh>
        {/* a clickable hint ring, so the lamp is easy to find */}
        <mesh position={[0.35, 0.78, 0.05]} visible={false}>
          <sphereGeometry args={[0.16, 8, 6]} />
          <meshBasicMaterial />
        </mesh>
      </group>

      {/* ---------- lights ---------- */}
      <ambientLight intensity={0.09} color="#26303f" />

      <spotLight
        position={[-0.6, 1.52, -0.3]}
        target-position={[0.05, 0.74, 0.1]}
        angle={0.95}
        penumbra={0.85}
        distance={6}
        decay={1.4}
        intensity={lampOn ? 26 : 0}
        color="#ffb46b"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0012}
      />

      {/* monitor fill */}
      <pointLight
        position={[0, 1.24, -0.22]}
        intensity={2.2}
        distance={2.4}
        decay={1.8}
        color="#7cc4ff"
      />

      {/* window fill */}
      <pointLight
        position={[1.75, 1.55, -0.8]}
        intensity={1.1}
        distance={3.2}
        decay={1.9}
        color="#9fc2dc"
      />

      {/* when the lamp is off, the room must still be readable */}
      <pointLight
        position={[-1.1, 1.9, 0.4]}
        intensity={lampOn ? 0 : 0.9}
        distance={4}
        decay={2}
        color="#6f8296"
      />
    </group>
  );
}
