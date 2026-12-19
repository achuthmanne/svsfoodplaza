"use client";

import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { formatINR, type DietType } from "@/data/menu";

interface SpecialDish {
  id: string;
  badge: string;
  name: string;
  description: string;
  price: number;
  gstText?: string;
  diet: DietType;
  image: string;
  imageAlt: string;
}

const SPECIAL_DISHES: SpecialDish[] = [
  {
    id: "mutton-dhum-biryani",
    badge: "Best seller",
    name: "Mutton Dhum Biryani",
    description: "Our slow-cooked mutton dhum biryani, served hot.",
    price: 500,
    gstText: "+ 5% GST",
    diet: "non-veg",
    image: "/specials/mutton-biryani.jpg",
    imageAlt: "Slow-cooked Mutton Dhum Biryani served hot in a handi",
  },
  {
    id: "special-south-indian-thali",
    badge: "Special",
    name: "Special South Indian Thali",
    description: "A full South Indian meal on one plate.",
    price: 230,
    gstText: "+ 5% GST",
    diet: "veg",
    image: "/specials/south-indian-thali.jpg",
    imageAlt: "Special South Indian Thali served on banana leaf",
  },
  {
    id: "tea",
    badge: "Guest favourite",
    name: "Tea",
    description: "A hot cup of tea for the road.",
    price: 25,
    diet: "veg",
    image: "/specials/tea.jpg",
    imageAlt: "Hot cup of freshly brewed tea",
  },
];

function DietSquare({ diet }: { diet: DietType }) {
  const isVeg = diet === "veg";
  return (
    <span
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border ${
        isVeg ? "border-brand-green" : "border-brand-red"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isVeg ? "bg-brand-green" : "bg-brand-red"
        }`}
      />
    </span>
  );
}

interface SpecialsSectionProps {
  cart: Record<string, number>;
  onUpdateQty: (id: string, delta: number) => void;
}

export function SpecialsSection({ cart, onUpdateQty }: SpecialsSectionProps) {
  return (
    <section
      id="specials"
      className="relative border-t border-white/[0.07] py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-8 px-4 sm:space-y-10 sm:px-10">
        {/* Section Header */}
        <div className="space-y-2.5">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
            SVS <span className="text-brand-red">Signature Specials.</span>
          </h2>
          <p className="font-subtitle max-w-2xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
            Guest favorites freshly prepared in our kitchen — from slow-cooked
            biryani and full meals to a hot cup of tea for the highway.
          </p>
        </div>

        {/* 3 Signature Dish Cards */}
        <div className="font-subtitle grid grid-cols-1 gap-6 md:grid-cols-3">
          {SPECIAL_DISHES.map((dish) => {
            const qty = cart[dish.id] ?? 0;

            return (
              <article
                key={dish.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] transition-colors duration-200 hover:border-white/20"
              >
                {/* Dish Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                  <Image
                    src={dish.image}
                    alt={dish.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                      dish.badge === "Best seller"
                        ? "bg-brand-red/90 text-white"
                        : dish.badge === "Guest favourite"
                          ? "bg-brand-green/90 text-white"
                          : "bg-black/65 text-white border border-white/15"
                    }`}
                  >
                    {dish.badge}
                  </span>
                </div>

                {/* Dish Details & Action */}
                <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <DietSquare diet={dish.diet} />
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {dish.name}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
                      {dish.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base font-bold text-white tabular-nums sm:text-lg">
                        {formatINR(dish.price)}
                      </span>
                      {dish.gstText && (
                        <span className="text-[11px] text-muted">
                          {dish.gstText}
                        </span>
                      )}
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onUpdateQty(dish.id, 1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:border-brand-red hover:bg-brand-red"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full bg-brand-red px-2 py-1 text-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(dish.id, -1)}
                          aria-label={`Decrease ${dish.name} quantity`}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-black/20 transition-colors hover:bg-black/35"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[16px] text-center text-xs font-bold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(dish.id, 1)}
                          aria-label={`Increase ${dish.name} quantity`}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-black/20 transition-colors hover:bg-black/35"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
