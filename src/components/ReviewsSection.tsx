"use client";

import { useState } from "react";
import { ArrowUpRight, Quote, Star } from "lucide-react";

const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/JG4EQqUjkwCQqmHV8";
const WRITE_REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJnx_R4s2pNToR7cGcct6IBc0";

const TRAVELER_NOTES = [
  {
    id: "north-indian",
    highlight: "Cuisine & Variety",
    quote: "Good variety of food, especially the North Indian dishes.",
    source: "Google Traveler Note",
  },
  {
    id: "hygiene-parking",
    highlight: "Hygiene & Hospitality",
    quote: "Clean washrooms, tasty food, attentive staff and good parking.",
    source: "Google Traveler Note",
  },
] as const;

const MOOD_MESSAGES: Record<number, string> = {
  1: "We’d love to hear how we can make your next stop better.",
  2: "Thank you for visiting — every note helps us improve.",
  3: "Glad you stopped by — share what stood out on your trip.",
  4: "Wonderful to hear! Help fellow NH-65 travelers find us.",
  5: "That means the world to our kitchen & crew — share your story!",
};

export function ReviewsSection() {
  const [hoveredStar, setHoveredStar] = useState<number>(0);
  const [selectedStar, setSelectedStar] = useState<number>(5);

  const activeStar = hoveredStar || selectedStar;

  return (
    <section
      id="reviews"
      className="relative border-t border-white/[0.07] py-12 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-8 px-4 sm:space-y-10 sm:px-10">
        {/* Section Header + Clean Rating Summary */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Stories from{" "}
              <span className="text-brand-red">11,500+ Travelers.</span>
            </h2>
            <p className="font-subtitle max-w-2xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
              A bustling NH-65 landmark trusted by thousands of families,
              highway commuters, and food lovers across every season.
            </p>
          </div>

          {/* Crisp Architectural Rating Pill */}
          <div className="font-subtitle inline-flex w-fit items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-3">
            <div className="text-3xl font-bold leading-none text-white tabular-nums">
              3.9
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-3.5 w-3.5 ${
                      star <= 4
                        ? "fill-amber-400 text-amber-400"
                        : "fill-white/10 text-white/25"
                    }`}
                  />
                ))}
              </div>
              <div className="text-[11px] font-medium text-muted tabular-nums">
                11,574 reviews on Google
              </div>
            </div>
          </div>
        </div>

        {/* Traveler Quote Cards + Interactive Hospitality Invitation */}
        <div className="font-subtitle grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 2 Editorial Quote Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {TRAVELER_NOTES.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between gap-6 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand-green/12 px-3 py-1 text-[11px] font-semibold text-brand-green">
                      {item.highlight}
                    </span>
                    <Quote className="h-4 w-4 text-white/20" />
                  </div>
                  <p className="font-display text-xl leading-snug font-semibold text-white sm:text-2xl">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs text-muted">
                  <span>{item.source}</span>
                  <span className="text-[11px] text-white/45">Paraphrased</span>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Interactive Dignified Guestbook Card */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 lg:col-span-5">
            <div className="space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-red">
                NH-65 Guestbook
              </span>
              <h3 className="font-display text-2xl font-bold text-white sm:text-[28px]">
                Dined with us recently?
              </h3>
              <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
                {MOOD_MESSAGES[activeStar]}
              </p>

              {/* Interactive Star Selector */}
              <div
                className="flex items-center gap-2 pt-2"
                onMouseLeave={() => setHoveredStar(0)}
                role="radiogroup"
                aria-label="Rate your experience"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = star <= activeStar;
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoveredStar(star)}
                      onClick={() => setSelectedStar(star)}
                      aria-label={`Select ${star} stars`}
                      className="rounded-full p-1 transition-transform duration-150 hover:scale-110 focus:outline-none"
                    >
                      <Star
                        className={`h-6 w-6 transition-colors duration-150 ${
                          filled
                            ? "fill-amber-400 text-amber-400"
                            : "text-white/25"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white/80 transition-colors hover:text-white"
              >
                <span>Read Google stories</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-brand-red" />
              </a>

              <a
                href={WRITE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-green px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-opacity hover:opacity-90"
              >
                <span>Share Your Experience</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
