"use client";

import { useState } from "react";
import { CalendarCheck, Flame, MessageCircle, PhoneCall } from "lucide-react";

const WHATSAPP_PRIMARY = "918686786888";

const GUEST_OPTIONS = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10+",
] as const;
const AREA_OPTIONS = ["AC Family", "Main Dining", "Group Table"] as const;

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function ReserveTableSection() {
  const [guests, setGuests] = useState<string>("4");
  const [area, setArea] = useState<string>("AC Family");
  const [date, setDate] = useState<string>("");
  const [arrivalTime, setArrivalTime] = useState<string>("13:30");
  const [foodPreference, setFoodPreference] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [error, setError] = useState<string>("");

  const formatTime12h = (time24: string) => {
    if (!time24) return "Not specified";
    const [hStr, mStr] = time24.split(":");
    let h = Number(hStr);
    const period = h >= 12 ? "PM" : "AM";
    if (h === 0) h = 12;
    else if (h > 12) h -= 12;
    return `${h}:${mStr} ${period}`;
  };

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

    const bookingDate = date || getTodayDateString();

    const lines = [
      "*TABLE RESERVATION — Sri Venkata Sai Food Plaza*",
      "────────────────────────",
      `*Name:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Guests:* ${guests}`,
      `*Dining Area:* ${area}`,
      `*Date:* ${bookingDate}`,
      `*Expected Arrival:* ${formatTime12h(arrivalTime)}`,
      "",
      "*Food / Pre-Order Preference:*",
      foodPreference.trim()
        ? foodPreference.trim()
        : "Will order at the table",
      "",
      "_(Please call to confirm availability & food prep)_",
      "────────────────────────",
    ];

    const message = encodeURIComponent(lines.join("\n"));
    window.open(
      `https://wa.me/${WHATSAPP_PRIMARY}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="reserve"
      className="relative border-t border-white/[0.07] py-12 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-8 px-4 sm:space-y-10 sm:px-10">
        {/* Top Header */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Reserve <span className="text-brand-red">Your Table.</span>
            </h2>
            <p className="font-subtitle max-w-2xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
              Driving along NH-65? Reserve a table in advance and optionally
              share your food preference so your meal is served piping hot when
              you arrive.
            </p>
          </div>
          <p className="font-subtitle text-xs text-muted">
            Dine-in hours:{" "}
            <span className="font-medium text-white/90">6 AM – 11 PM</span> ·
            Walk-ins are always welcome.
          </p>
        </div>

        {/* 3 Practical Steps in Landscape Row */}
        <div className="font-subtitle grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green">
              <CalendarCheck className="h-4.5 w-4.5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white">
                1. Send Request on WhatsApp
              </h3>
              <p className="text-xs leading-relaxed text-muted">
                Share your guest count, arrival time, and any dishes you want
                kept ready.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green">
              <PhoneCall className="h-4.5 w-4.5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white">
                2. Quick Confirmation Call
              </h3>
              <p className="text-xs leading-relaxed text-muted">
                Our desk calls to verify your arrival — food preparation starts
                only after confirmation.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green">
              <Flame className="h-4.5 w-4.5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white">
                3. Fresh &amp; Hot on Arrival
              </h3>
              <p className="text-xs leading-relaxed text-muted">
                Tables are held for 15 minutes past your expected time so
                walk-ins are never disrupted.
              </p>
            </div>
          </div>
        </div>

        {/* Reservation Form Underneath (Full Width) */}
        <form
          onSubmit={handleSubmit}
          className="font-subtitle space-y-5 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-8"
        >
          {/* Guests & Area */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-xs font-medium text-white/80">
                Guests
              </label>
              <div className="grid grid-cols-5 gap-2 sm:flex sm:flex-wrap">
                {GUEST_OPTIONS.map((option) => {
                  const active = guests === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setGuests(option)}
                      className={`rounded-full px-2 py-2 text-center text-xs font-medium transition-colors duration-200 sm:px-4 ${
                        active
                          ? "bg-brand-red text-white"
                          : "border border-white/12 bg-white/[0.03] text-muted hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-medium text-white/80">
                Dining Area
              </label>
              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
                {AREA_OPTIONS.map((option) => {
                  const active = area === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setArea(option)}
                      className={`rounded-full px-2 py-2 text-center text-[11px] font-medium transition-colors duration-200 sm:px-3.5 sm:text-xs ${
                        active
                          ? "bg-brand-red text-white"
                          : "border border-white/12 bg-white/[0.03] text-muted hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Date & Arrival Time */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="reserve-date"
                className="block text-xs font-medium text-white/80"
              >
                Date
              </label>
              <input
                id="reserve-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white scheme-dark focus:border-brand-red/60 focus:outline-none sm:text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reserve-time"
                className="block text-xs font-medium text-white/80"
              >
                Expected Arrival Time
              </label>
              <input
                id="reserve-time"
                type="time"
                value={arrivalTime}
                onChange={(e) => setArrivalTime(e.target.value)}
                className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white scheme-dark focus:border-brand-red/60 focus:outline-none sm:text-sm"
              />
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

          {/* Optional Food Preference / Pre-Order */}
          <div className="space-y-1.5">
            <label
              htmlFor="reserve-food"
              className="block text-xs font-medium text-white/80"
            >
              Pre-order food preference (optional)
            </label>
            <textarea
              id="reserve-food"
              rows={3}
              value={foodPreference}
              onChange={(e) => setFoodPreference(e.target.value)}
              placeholder="e.g., 2 Chicken Fry Biryani (less spicy), 1 Paneer Butter Masala, 4 Butter Naan — keep ready hot on arrival"
              className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
            />
          </div>

          <p className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-white/80 sm:text-[13px]">
            <span className="font-semibold text-white">Note:</span> Reserved
            tables are held for 15 minutes past your expected arrival time.
            Food preparation starts only after our team calls to confirm.
          </p>

          {error && (
            <p className="text-xs font-medium text-brand-red">{error}</p>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <a
              href="tel:+918686786888"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:border-white/40 hover:bg-white/[0.08] sm:w-auto sm:text-sm"
            >
              <PhoneCall className="h-4 w-4 text-brand-red" />
              <span>Call Desk +91 86867 86888</span>
            </a>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-opacity hover:opacity-90 sm:w-auto sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Reserve on WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
