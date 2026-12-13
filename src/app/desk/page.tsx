import type { Metadata } from "next";
import DeskRoom from "@/components/desk/DeskRoom";

export const metadata: Metadata = {
  title: "The Desk | Subash M R",
  description: "A room, a desk, and the work. Move the mouse, click the lamp.",
  // Phase 1 is a preview with no content yet, so keep it out of search engines.
  robots: { index: false, follow: false },
};

export default function DeskPage() {
  return <DeskRoom />;
}
