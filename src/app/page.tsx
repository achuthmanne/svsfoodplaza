import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { OrderExperience } from "@/components/OrderExperience";
import { ReserveTableSection } from "@/components/ReserveTableSection";
import { RoomsSection } from "@/components/RoomsSection";
import { BanquetSection } from "@/components/BanquetSection";
import { CateringSection } from "@/components/CateringSection";
import { EvChargingSection } from "@/components/EvChargingSection";
import { TeamHygieneSection } from "@/components/TeamHygieneSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip text-ink">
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

      {/* Main Sections */}
      <main>
        <OrderExperience />
        <ReserveTableSection />
        <RoomsSection />
        <BanquetSection />
        <CateringSection />
        <EvChargingSection />
        <TeamHygieneSection />
        <ReviewsSection />
        <ContactSection />
      </main>
    </div>
  );
}
