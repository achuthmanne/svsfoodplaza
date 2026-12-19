import type { Metadata } from "next";
import { MenuBook } from "@/components/MenuBook";

export const metadata: Metadata = {
  title: "Menu Book — Sri Venkata Sai Food Plaza",
  description:
    "Browse the full 27-chapter menu book at Sri Venkata Sai Food Plaza. Order for delivery/pickup or reserve your table with pre-selected dishes.",
};

export default function MenuPage() {
  return (
    <div className="relative min-h-dvh pb-20 text-ink lg:h-dvh lg:overflow-hidden lg:pb-0">
      <div
        aria-hidden="true"
        className="wall-texture pointer-events-none fixed inset-0 -z-10"
      />
      <MenuBook />
    </div>
  );
}
