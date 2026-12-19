"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BedDouble,
  Car,
  Check,
  MessageCircle,
  PhoneCall,
  Users,
} from "lucide-react";

const BANQUET_PHONE_DISPLAY = "+91 98483 67235";
const BANQUET_PHONE_HREF = "tel:+919848367235";
const BANQUET_WHATSAPP = "919848367235";

const EVENT_TYPES = [
  "Weddings",
  "Receptions",
  "Birthdays",
  "Corporate events",
] as const;

const GALLERY_IMAGES = [
  {
    src: "/banquet/hall.jpg",
    alt: "Sri Venkata Sai spacious air-conditioned banquet hall",
    title: "Spacious A/C Main Hall",
    caption:
      "Comfortable banquet seating for 150–200 guests with a clear view of the stage.",
  },
  {
    src: "/banquet/stage.jpg",
    alt: "Decorated celebration stage at Sri Venkata Sai banquet hall",
    title: "Custom Stage & Floral Decor",
    caption:
      "Elegant floral backdrops and warm lighting tailored to your occasion.",
  },
] as const;

export function BanquetSection() {
  const [eventType, setEventType] = useState<string>("Weddings");
  const [eventDate, setEventDate] = useState<string>("");
  const [guestCount, setGuestCount] = useState<string>("150–200");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }
    setError("");

    const lines = [
      "*BANQUET HALL ENQUIRY — Sri Venkata Sai Food Plaza*",
      "────────────────────────",
      `*Event Type:* ${eventType}`,
      `*Expected Guests:* ${guestCount || "150–200"}`,
      `*Event Date:* ${eventDate || "To be decided"}`,
      `*Name:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Notes:* ${notes.trim() ? notes.trim() : "None"}`,
      "",
      "_(Please call back with availability and a quote)_",
      "────────────────────────",
    ];

    const message = encodeURIComponent(lines.join("\n"));
    window.open(
      `https://wa.me/${BANQUET_WHATSAPP}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="banquet"
      className="relative border-t border-white/[0.07] py-12 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-8 px-4 sm:space-y-10 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Banquet Hall for{" "}
              <span className="text-brand-red">Weddings &amp; Parties.</span>
            </h2>
            <p className="font-subtitle max-w-2xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
              Room for 150 to 200 guests, with a separate A/C dining hall. Tell
              us about your event and we will call you back with availability
              and a quote.
            </p>
          </div>

          <div className="font-subtitle flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-brand-green" />
              <span>
                Capacity:{" "}
                <strong className="font-semibold text-white/90">
                  150–200 guests
                </strong>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Car className="h-3.5 w-3.5 text-brand-red" />
              <span className="font-medium text-white/85">Parking on site</span>
            </span>
          </div>
        </div>

        {/* 2-Photo Venue Showcase */}
        <div className="font-subtitle grid grid-cols-1 gap-6 lg:grid-cols-2">
          {GALLERY_IMAGES.map((item) => (
            <figure
              key={item.src}
              className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="space-y-0.5 px-4 py-3.5 sm:px-6">
                <div className="text-sm font-semibold text-white">
                  {item.title}
                </div>
                <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 3 Landscape Feature Cards */}
        <div className="font-subtitle grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Ideal For
            </span>
            <div className="flex flex-wrap gap-2">
              {EVENT_TYPES.map((type) => (
                <span
                  key={type}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-white/85"
                >
                  <Check className="h-3 w-3 text-brand-green" />
                  <span>{type}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green">
              <Users className="h-4.5 w-4.5" />
            </div>
            <div className="space-y-1">
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Capacity
              </span>
              <div className="text-xl font-bold text-white tabular-nums">
                150–200 guests
              </div>
              <p className="text-xs text-muted">
                Comfortable seating with on-site parking for guests.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green">
              <BedDouble className="h-4.5 w-4.5" />
            </div>
            <div className="space-y-1">
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Also Included
              </span>
              <p className="text-xs leading-relaxed text-white/85 sm:text-[13px]">
                Two bedrooms with attached bathrooms, and a separate A/C hall
                for dining.
              </p>
            </div>
          </div>
        </div>

        {/* Event Enquiry Form */}
        <form
          onSubmit={handleSubmit}
          className="font-subtitle space-y-5 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-xs font-medium text-white/80">
                Event Type
              </label>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {EVENT_TYPES.map((type) => {
                  const active = eventType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEventType(type)}
                      className={`rounded-full px-3.5 py-2 text-center text-xs font-medium transition-colors duration-200 ${
                        active
                          ? "bg-brand-red text-white"
                          : "border border-white/12 bg-white/[0.03] text-muted hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="banquet-date"
                  className="block text-xs font-medium text-white/80"
                >
                  Event Date
                </label>
                <input
                  id="banquet-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white scheme-dark focus:border-brand-red/60 focus:outline-none sm:text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="banquet-guests"
                  className="block text-xs font-medium text-white/80"
                >
                  Approx. Guests
                </label>
                <input
                  id="banquet-guests"
                  type="text"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  placeholder="150–200"
                  className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              aria-label="Your name"
              className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              aria-label="Phone number"
              className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
            />
          </div>

          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Event details (optional) — e.g., veg/non-veg catering, stage decor, timing"
            aria-label="Event details (optional)"
            className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
          />

          {error && (
            <p className="text-xs font-medium text-brand-red">{error}</p>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={BANQUET_PHONE_HREF}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:border-white/40 hover:bg-white/[0.08] sm:w-auto sm:text-sm"
            >
              <PhoneCall className="h-4 w-4 text-brand-red" />
              <span>Call the banquet desk {BANQUET_PHONE_DISPLAY}</span>
            </a>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-opacity hover:opacity-90 sm:w-auto sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Request Quote on WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
