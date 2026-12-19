"use client";

import { useState } from "react";
import {
  Flame,
  MessageCircle,
  PhoneCall,
  UtensilsCrossed,
} from "lucide-react";

const CATERING_PHONE_DISPLAY = "+91 98483 67235";
const CATERING_PHONE_HREF = "tel:+919848367235";
const CATERING_WHATSAPP = "919848367235";

const CATERING_EVENTS = [
  "Wedding",
  "Birthday",
  "Housewarming",
  "Corporate lunch",
  "Other",
] as const;

export function CateringSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState<string>("Wedding");
  const [eventDate, setEventDate] = useState("");
  const [guests, setGuests] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");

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
      "*CATERING ENQUIRY — Sri Venkata Sai Food Plaza*",
      "────────────────────────",
      `*Name:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Event Type:* ${eventType}`,
      `*Event Date:* ${eventDate || "To be decided"}`,
      `*Number of Guests:* ${guests.trim() || "Not specified"}`,
      `*Event Location:* ${location.trim() || "Not specified"}`,
      "",
      "_(Please plan the menu with us and share a price per plate quote)_",
      "────────────────────────",
    ];

    const message = encodeURIComponent(lines.join("\n"));
    window.open(
      `https://wa.me/${CATERING_WHATSAPP}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="catering"
      className="relative border-t border-white/[0.07] py-12 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-8 px-4 sm:space-y-10 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Catering for{" "}
              <span className="text-brand-red">Your Event.</span>
            </h2>
            <p className="font-subtitle max-w-2xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
              Freshly cooked food from our kitchen for your event, in the
              quantity you need.
            </p>
          </div>
        </div>

        {/* 2 Landscape Highlights */}
        <div className="font-subtitle grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green">
              <UtensilsCrossed className="h-4.5 w-4.5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white">
                Menu planned with you
              </h3>
              <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
                Tell us the date, the number of guests and your budget. We will
                plan the menu with you and quote a price per plate.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green">
              <Flame className="h-4.5 w-4.5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white">
                Fresh from SVS Kitchen
              </h3>
              <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
                Authentic Veg &amp; Non-Veg spreads prepared fresh for weddings,
                birthdays, housewarmings, and corporate lunches.
              </p>
            </div>
          </div>
        </div>

        {/* Catering Enquiry Form */}
        <form
          onSubmit={handleSubmit}
          className="font-subtitle space-y-5 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Catering <span className="text-brand-red">Enquiry</span>
            </h3>
          </div>

          {/* Event Type Pills */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-white/80">
              Event type
            </label>
            <div className="flex flex-wrap gap-2">
              {CATERING_EVENTS.map((type) => {
                const active = eventType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setEventType(type)}
                    className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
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

          {/* Name & Phone */}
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

          {/* Event Date, Number of Guests, Event Location */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label
                htmlFor="catering-date"
                className="block text-xs font-medium text-white/80"
              >
                Event date
              </label>
              <input
                id="catering-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white scheme-dark focus:border-brand-red/60 focus:outline-none sm:text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="catering-guests"
                className="block text-xs font-medium text-white/80"
              >
                Number of guests
              </label>
              <input
                id="catering-guests"
                type="text"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                placeholder="e.g., 150"
                className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="catering-location"
                className="block text-xs font-medium text-white/80"
              >
                Event location
              </label>
              <input
                id="catering-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Venue / Town"
                className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-brand-red">{error}</p>
          )}

          {/* Balanced Action Buttons */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={CATERING_PHONE_HREF}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:border-white/40 hover:bg-white/[0.08] sm:w-auto sm:text-sm"
            >
              <PhoneCall className="h-4 w-4 text-brand-red" />
              <span>Call the catering desk {CATERING_PHONE_DISPLAY}</span>
            </a>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-opacity hover:opacity-90 sm:w-auto sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send enquiry on WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
