import type { Metadata } from "next";
import { GallerySection } from "@/components/GallerySection";

export const metadata: Metadata = {
  title: "Gallery — Sri Venkata Sai Food Plaza",
  description:
    "Explore photos and video tour of Sri Venkata Sai Food Plaza, Prasadam Residency Rooms, Banquet Hall, and EVGO Charging on NH-65.",
};

export default function GalleryPage() {
  return (
    <div className="relative min-h-dvh pb-16 text-ink">
      <div
        aria-hidden="true"
        className="wall-texture pointer-events-none fixed inset-0 -z-10"
      />
      <GallerySection />
    </div>
  );
}
