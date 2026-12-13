export type DeskFocus = "monitor" | "papers" | "notes" | "mug" | "notebook" | "window";

export type HiddenId = "key" | "photo" | "ticket";

export type Vec3 = [number, number, number];

export const CAMERA_TARGETS: Record<"wide" | DeskFocus, { pos: Vec3; look: Vec3 }> = {
  wide: { pos: [0, 1.52, 3.15], look: [0, 1.03, -0.2] },
  monitor: { pos: [0, 1.32, 0.78], look: [0, 1.27, -0.44] },
  papers: { pos: [-0.35, 1.16, 0.86], look: [-0.55, 0.78, -0.02] },
  notes: { pos: [0, 1.62, 1.25], look: [0, 1.66, -0.95] },
  mug: { pos: [-0.6, 1.1, 1.0], look: [-0.68, 0.82, 0.26] },
  notebook: { pos: [0.5, 1.12, 0.95], look: [0.55, 0.79, -0.02] },
  window: { pos: [1.3, 1.52, 0.35], look: [1.75, 1.55, -0.95] },
};

/** Short names for the dock, the hover label, and the keyboard. */
export const DOCK_ITEMS: { key: DeskFocus; label: string; n: string }[] = [
  { key: "monitor", label: "Projects", n: "1" },
  { key: "papers", label: "Experience", n: "2" },
  { key: "notes", label: "Skills", n: "3" },
  { key: "mug", label: "About", n: "4" },
  { key: "notebook", label: "Education", n: "5" },
  { key: "window", label: "Contact", n: "6" },
];
