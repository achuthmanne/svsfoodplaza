"use client";

import { useState } from "react";
import { SpecialsSection } from "@/components/SpecialsSection";
import { MenuSection } from "@/components/MenuSection";

export function OrderExperience() {
  const [cart, setCart] = useState<Record<string, number>>({});

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  return (
    <>
      <SpecialsSection cart={cart} onUpdateQty={updateQty} />
      <MenuSection
        cart={cart}
        onUpdateQty={updateQty}
        onClearCart={() => setCart({})}
      />
    </>
  );
}
