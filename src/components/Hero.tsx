"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, UtensilsCrossed } from "lucide-react";

type HeroSlide = {
  id: string;
  typedLine: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
};

const FIXED_HEADLINE_TOP = "One Destination for";

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "food",
    typedLine: "Authentic Dining.",
    subtitle:
      "From crisp morning tiffins and traditional thalis to signature biryanis and hot chai — freshly prepared every day on the Hyderabad–Vijayawada Highway, Jaggayyapeta.",
    ctaLabel: "Reserve Table",
    ctaHref: "#reserve",
    image: "/hero/food.jpg",
    imageAlt:
      "South Indian thali, aromatic dum biryani, gulab jamun, and masala chai at Sri Venkata Sai Food Plaza",
  },
  {
    id: "catering",
    typedLine: "Royal Catering.",
    subtitle:
      "Live copper-handi counters, traditional vegetarian & non-veg spreads, and attentive hospitality crafted for weddings, receptions, and corporate events.",
    ctaLabel: "Book Catering",
    ctaHref: "#catering",
    image: "/hero/catering.jpg",
    imageAlt:
      "Copper handi catering buffet spread at Sri Venkata Sai Food Plaza",
  },
  {
    id: "stay",
    typedLine: "Restful AC Stays.",
    subtitle:
      "Spacious air-conditioned rooms and family suites with spotless interiors, peaceful ambiance, and direct access to fresh dining right downstairs.",
    ctaLabel: "Book a Room",
    ctaHref: "#stay",
    image: "/hero/stay.jpg",
    imageAlt:
      "Air-conditioned twin-bed luxury stay room at Sri Venkata Sai Food Plaza",
  },
  {
    id: "banquet",
    typedLine: "Grand Banquets.",
    subtitle:
      "Air-conditioned banquet hall featuring floral stage decor, crystal backdrops, and comfortable seating for memorable weddings, engagements, and family functions.",
    ctaLabel: "Book Banquet",
    ctaHref: "#banquet",
    image: "/hero/banquet.jpg",
    imageAlt:
      "Decorated banquet hall and floral stage at Sri Venkata Sai Food Plaza",
  },
  {
    id: "ev",
    typedLine: "Fast EV Charging.",
    subtitle:
      "Ultra-fast EVgo charging bays located right at Sri Venkata Sai Food Plaza on NH-65 — plug in your vehicle and relax over a fresh meal.",
    ctaLabel: "Charge & Dine",
    ctaHref: "#ev-charging",
    image: "/hero/ev.jpg",
    imageAlt:
      "EVgo ultra-fast electric vehicle charging station at Sri Venkata Sai Food Plaza",
  },
];

const TYPE_SPEED_MS = 50;
const DELETE_SPEED_MS = 28;
const HOLD_DELAY_MS = 3600;
const NEXT_PAUSE_MS = 240;
const SOFT_EASE = [0.4, 0, 0.2, 1] as const;

// Deterministic organic hand-torn paper edge points (safe for SSR hydration)
function buildTornPaperPaths(width = 400, height = 420) {
  const points: Array<[number, number]> = [];
  const margin = 12;

  const jitter = (seed: number, amp: number) => {
    const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return ((x - Math.floor(x)) - 0.5) * 2 * amp;
  };

  const stepsX = 28;
  const stepsY = 30;

  // Top edge (left -> right)
  for (let i = 0; i <= stepsX; i++) {
    const t = i / stepsX;
    const x = margin + t * (width - margin * 2) + jitter(i + 1, 2.5);
    const wave = Math.sin(t * Math.PI * 3.2) * 3.5;
    const y = margin + wave + jitter(i + 101, 5.5);
    points.push([x, y]);
  }

  // Right edge (top -> bottom)
  for (let i = 1; i <= stepsY; i++) {
    const t = i / stepsY;
    const wave = Math.cos(t * Math.PI * 2.7) * 3.5;
    const x = width - margin + wave + jitter(i + 203, 5.5);
    const y = margin + t * (height - margin * 2) + jitter(i + 307, 2.5);
    points.push([x, y]);
  }

  // Bottom edge (right -> left)
  for (let i = 1; i <= stepsX; i++) {
    const t = i / stepsX;
    const x = width - margin - t * (width - margin * 2) + jitter(i + 409, 2.5);
    const wave = Math.sin(t * Math.PI * 3.6 + 1.1) * 4;
    const y = height - margin + wave + jitter(i + 503, 5.8);
    points.push([x, y]);
  }

  // Left edge (bottom -> top)
  for (let i = 1; i < stepsY; i++) {
    const t = i / stepsY;
    const wave = Math.cos(t * Math.PI * 3.1 + 0.7) * 3.5;
    const x = margin + wave + jitter(i + 607, 5.5);
    const y = height - margin - t * (height - margin * 2) + jitter(i + 709, 2.5);
    points.push([x, y]);
  }

  return (
    points
      .map(
        ([x, y], idx) =>
          `${idx === 0 ? "M" : "L"}${(x / width).toFixed(4)},${(y / height).toFixed(4)}`
      )
      .join(" ") + " Z"
  );
}

const TORN_PAPER_CLIP_PATH = buildTornPaperPaths();

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [typedText, setTypedText] = useState(HERO_SLIDES[0].typedLine);
  const [phase, setPhase] = useState<"holding" | "deleting" | "typing">(
    "holding"
  );

  useEffect(() => {
    const target = HERO_SLIDES[activeIndex].typedLine;

    if (phase === "holding") {
      const timer = setTimeout(() => setPhase("deleting"), HOLD_DELAY_MS);
      return () => clearTimeout(timer);
    }

    if (phase === "deleting") {
      if (typedText.length > 0) {
        const timer = setTimeout(() => {
          setTypedText((prev) => prev.slice(0, -1));
        }, DELETE_SPEED_MS);
        return () => clearTimeout(timer);
      }

      const timer = setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
        setPhase("typing");
      }, NEXT_PAUSE_MS);
      return () => clearTimeout(timer);
    }

    // phase === "typing"
    if (typedText.length < target.length) {
      const timer = setTimeout(() => {
        setTypedText(target.slice(0, typedText.length + 1));
      }, TYPE_SPEED_MS);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => setPhase("holding"), 0);
    return () => clearTimeout(timer);
  }, [activeIndex, phase, typedText]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section className="relative flex flex-1 items-center overflow-hidden py-4 sm:py-6 lg:py-4">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-7 px-4 sm:gap-8 sm:px-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Fixed Powerful Top Line + Typing Animated Line + Smooth Subtitle & CTAs */}
        <div className="space-y-5 sm:space-y-6 lg:col-span-7">
          <div className="space-y-4 sm:space-y-5">
            <h1 className="font-display text-[clamp(1.9rem,4.1vw,3.8rem)] font-bold leading-[1.18] tracking-tight text-white">
              <span className="block">{FIXED_HEADLINE_TOP}</span>
              <span className="block min-h-[1.18em] text-brand-red">
                <span>{typedText || "\u200B"}</span>
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="ml-1.5 inline-block h-[0.78em] w-[2.5px] translate-y-[0.06em] rounded-full bg-brand-red"
                />
              </span>
            </h1>

            {/* Subtitle cross-dissolves silently in sync */}
            <div className="grid">
              <AnimatePresence initial={false}>
                <motion.p
                  key={activeSlide.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: SOFT_EASE }}
                  className="font-subtitle col-start-1 row-start-1 max-w-2xl text-[clamp(0.95rem,1.15vw,1.125rem)] font-normal leading-relaxed text-white/75"
                >
                  {activeSlide.subtitle}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4">
            <Link
              href={activeSlide.ctaHref}
              className="group inline-flex items-center gap-2.5 rounded-full bg-brand-red py-1.5 pr-1.5 pl-5 text-xs font-semibold tracking-wide text-white shadow-sm transition-colors duration-300 hover:bg-brand-red-deep sm:gap-3.5 sm:py-2 sm:pr-2 sm:pl-6 sm:text-sm"
            >
              <span className="grid min-w-[92px] text-left sm:min-w-[106px]">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={activeSlide.ctaLabel}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: SOFT_EASE }}
                    className="col-start-1 row-start-1 inline-block whitespace-nowrap"
                  >
                    {activeSlide.ctaLabel}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-canvas text-white transition-transform duration-200 group-hover:scale-105 group-hover:rotate-12 sm:h-8 sm:w-8">
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
            </Link>

            <Link
              href="#order"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-all duration-200 hover:border-white/45 hover:bg-white/[0.08] sm:gap-2.5 sm:px-6 sm:py-3 sm:text-sm"
            >
              <UtensilsCrossed className="h-3.5 w-3.5 text-brand-green sm:h-4 sm:w-4" />
              <span>View Menu</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Natural Hand-Torn Paper Editorial Cutout */}
        <div className="relative flex items-center justify-center lg:col-span-5 lg:justify-end">
          {/* Hidden SVG ClipPath definition for crisp responsive torn edge */}
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <clipPath id="svs-torn-paper" clipPathUnits="objectBoundingBox">
                <path d={TORN_PAPER_CLIP_PATH} />
              </clipPath>
            </defs>
          </svg>

          <div className="relative w-full max-w-[min(320px,42vh)] sm:max-w-[min(380px,46vh)] lg:max-w-[min(470px,55vh)]">
            {/* Main Photo Clipped Naturally to Hand-Torn Paper Silhouette (No Elevation) */}
            <div
              className="relative aspect-[400/420] w-full overflow-hidden"
              style={{
                clipPath: "url(#svs-torn-paper)",
                WebkitClipPath: "url(#svs-torn-paper)",
              }}
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 1.0, ease: SOFT_EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeSlide.image}
                    alt={activeSlide.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 85vw, 470px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Soft edge vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(12,12,14,0.45)_100%)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
