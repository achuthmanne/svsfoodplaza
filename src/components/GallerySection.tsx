"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Play, X } from "lucide-react";

type GalleryCategory =
  | "All"
  | "Exterior & Parking"
  | "Dining & Hygiene"
  | "Rooms & Banquet"
  | "EV Charging";

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  type: "image" | "video";
}

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Exterior & Parking",
  "Dining & Hygiene",
  "Rooms & Banquet",
  "EV Charging",
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "exterior-night-aerial",
    src: "/gallery/exterior-night-aerial.jpg",
    title: "SVS Food Plaza & Prasadam Residency at Night",
    category: "Exterior & Parking",
    type: "image",
  },
  {
    id: "exterior-day",
    src: "/gallery/exterior-day.jpg",
    title: "NH-65 Highway Frontage & Spacious Parking",
    category: "Exterior & Parking",
    type: "image",
  },
  {
    id: "exterior-night-front",
    src: "/gallery/exterior-night-front.jpg",
    title: "Illuminated Main Entrance",
    category: "Exterior & Parking",
    type: "image",
  },
  {
    id: "plaza-entrance",
    src: "/gallery/plaza-entrance.jpg",
    title: "Food Plaza Entrance & Live Counters",
    category: "Dining & Hygiene",
    type: "image",
  },
  {
    id: "snacks-counter",
    src: "/gallery/snacks-counter.jpg",
    title: "Bakery, Snacks & Travel Counter",
    category: "Dining & Hygiene",
    type: "image",
  },
  {
    id: "clean-washrooms",
    src: "/gallery/clean-washrooms.jpg",
    title: "Clean & Hygienic Washrooms",
    category: "Dining & Hygiene",
    type: "image",
  },
  {
    id: "deluxe-room",
    src: "/gallery/deluxe-room.jpg",
    title: "Deluxe A/C Room — Prasadam Residency",
    category: "Rooms & Banquet",
    type: "image",
  },
  {
    id: "suite-room",
    src: "/gallery/suite-room.jpg",
    title: "Twin-Bed Suite Room — Prasadam Residency",
    category: "Rooms & Banquet",
    type: "image",
  },
  {
    id: "banquet-hall",
    src: "/gallery/banquet-hall.jpg",
    title: "Air-Conditioned Banquet Hall",
    category: "Rooms & Banquet",
    type: "image",
  },
  {
    id: "ev-station-live",
    src: "/gallery/ev-station-live.jpg",
    title: "EVGO Ultra-Fast Charging Bay",
    category: "EV Charging",
    type: "image",
  },
  {
    id: "chef-team",
    src: "/gallery/chef-team.jpg",
    title: "SVS Kitchen & Culinary Team",
    category: "Dining & Hygiene",
    type: "image",
  },
  {
    id: "service-crew",
    src: "/gallery/service-crew.jpg",
    title: "Uniformed Hospitality & Service Crew",
    category: "Dining & Hygiene",
    type: "image",
  },
  {
    id: "ac-dining-hall",
    src: "/gallery/ac-dining-hall.jpg",
    title: "Air-Conditioned Family Dining Hall",
    category: "Dining & Hygiene",
    type: "image",
  },
  {
    id: "staff-table-service",
    src: "/gallery/staff-table-service.jpg",
    title: "Attentive Table Service",
    category: "Dining & Hygiene",
    type: "image",
  },
  {
    id: "hospitality-service",
    src: "/gallery/hospitality-service.jpg",
    title: "Warm Family Hospitality",
    category: "Dining & Hygiene",
    type: "image",
  },
  {
    id: "fresh-juices",
    src: "/gallery/fresh-juices.jpg",
    title: "Fresh Juices & Milkshakes Bar",
    category: "Dining & Hygiene",
    type: "image",
  },
  {
    id: "svs-tour",
    src: "/gallery/svs-tour.mp4",
    title: "SVS Food Plaza Campus Tour",
    category: "Exterior & Parking",
    type: "video",
  },
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const stepLightbox = (delta: number) => {
    if (lightboxIndex === null) return;
    const next =
      (lightboxIndex + delta + filteredItems.length) % filteredItems.length;
    setLightboxIndex(next);
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-8 px-4 py-6 sm:space-y-10 sm:px-10 sm:py-8">
      {/* Top Gallery Page Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/[0.08]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-brand-red" />
            <span>Back to Home</span>
          </Link>

          <div className="hidden items-center gap-2.5 sm:flex">
            <Image
              src="/svs-logo.png"
              alt="Sri Venkata Sai Food Plaza"
              width={930}
              height={594}
              unoptimized
              className="h-10 w-auto object-contain"
            />
            <span className="font-display text-lg font-bold text-white">
              SVS <span className="text-brand-red">Gallery</span>
            </span>
          </div>
        </div>
      </header>

      {/* Header + Filter Pills */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2.5">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
            Inside <span className="text-brand-red">SVS Food Plaza.</span>
          </h1>
          <p className="font-subtitle max-w-2xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
            Take a look around our highway plaza — spacious parking, bright
            dining counters, clean washrooms, A/C rooms, banquet hall, and EVGO
            charging bays.
          </p>
        </div>

        <div className="font-subtitle no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                  active
                    ? "bg-brand-red text-white"
                    : "border border-white/10 bg-white/[0.025] text-muted hover:border-white/25 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Grid — Pure Sharp Clean Media (No Text Captions) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            aria-label={item.title}
            className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-surface focus:outline-none"
          >
            {item.type === "video" ? (
              <>
                <video
                  src={item.src}
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/15">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-white">
                    <Play className="ml-0.5 h-5 w-5 fill-white" />
                  </span>
                </div>
              </>
            ) : (
              <Image
                src={item.src}
                alt={item.title}
                fill
                quality={95}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            )}
          </button>
        ))}
      </div>

      {/* Flat Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-surface"
            >
              <div className="flex items-center justify-end gap-2 border-b border-white/[0.08] px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous media"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white hover:border-white/35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next media"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white hover:border-white/35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close gallery preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-muted hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-black">
                {activeLightboxItem.type === "video" ? (
                  <video
                    src={activeLightboxItem.src}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Image
                    src={activeLightboxItem.src}
                    alt={activeLightboxItem.title}
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-contain"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
