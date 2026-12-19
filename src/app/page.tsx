import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";

export default function Home() {
  return (
    <div className="relative flex min-h-dvh flex-col text-ink">
      {/* Fixed Full-Viewport Matte Painted-Wall Backdrop (Never Stretches or Blurs) */}
      <div
        aria-hidden="true"
        className="wall-texture pointer-events-none fixed inset-0 -z-10"
      />

      {/* First Screen: Seamless No-Scroll Above-the-Fold (Navbar + Hero) */}
      <div className="flex min-h-dvh flex-col">
        <Navbar />
        <Hero />
      </div>

      {/* Second Section: Horizontal Menu Categories + Biryanis Order Now */}
      <main>
        <MenuSection />
      </main>
    </div>
  );
}
