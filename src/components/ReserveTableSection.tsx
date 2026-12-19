"use client";

import { useMemo, useState } from "react";
import {
  CalendarCheck,
  Clock,
  Flame,
  MessageCircle,
  Minus,
  PhoneCall,
  Plus,
  Search,
  Utensils,
  X,
} from "lucide-react";
import {
  MENU_ITEMS_BY_CATEGORY,
  formatINR,
  formatINRWithPaise,
  type DietType,
  type MenuItem,
} from "@/data/menu";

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

const POPULAR_PREORDER_IDS = [
  "svs-special-chicken-biryani",
  "chicken-fry-biryani",
  "butter-chicken",
  "paneer-butter-masala",
  "butter-naan",
  "ghee-masala-dosa",
] as const;

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function DietDot({ diet }: { diet: DietType }) {
  const borderClass =
    diet === "veg"
      ? "border-brand-green"
      : diet === "egg"
        ? "border-amber-400"
        : "border-brand-red";
  const dotClass =
    diet === "veg"
      ? "bg-brand-green"
      : diet === "egg"
        ? "bg-amber-400"
        : "bg-brand-red";

  return (
    <span
      className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${borderClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
    </span>
  );
}

export function ReserveTableSection() {
  const [guests, setGuests] = useState<string>("4");
  const [area, setArea] = useState<string>("AC Family");
  const [date, setDate] = useState<string>("");
  const [arrivalTime, setArrivalTime] = useState<string>("13:30");
  const [dishSearch, setDishSearch] = useState<string>("");
  const [preOrderCart, setPreOrderCart] = useState<Record<string, number>>({});
  const [cookingNotes, setCookingNotes] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [error, setError] = useState<string>("");

  const { allDishes, dishById, popularDishes } = useMemo(() => {
    const entries: Array<{ category: string; item: MenuItem }> = [];
    const byId = new Map<string, MenuItem>();

    Object.entries(MENU_ITEMS_BY_CATEGORY).forEach(([category, items]) => {
      items?.forEach((item) => {
        if (!byId.has(item.id)) {
          byId.set(item.id, item);
          entries.push({ category, item });
        }
      });
    });

    const popular = POPULAR_PREORDER_IDS.map((id) => byId.get(id)).filter(
      (item): item is MenuItem => Boolean(item)
    );

    return { allDishes: entries, dishById: byId, popularDishes: popular };
  }, []);

  const searchResults = useMemo(() => {
    const q = dishSearch.trim().toLowerCase();
    if (!q) return [];
    return allDishes
      .filter(
        ({ item, category }) =>
          item.name.toLowerCase().includes(q) ||
          category.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [allDishes, dishSearch]);

  const preOrderSummary = useMemo(() => {
    const items: Array<{ item: MenuItem; qty: number }> = [];
    let subtotal = 0;
    let taxableSubtotal = 0;

    Object.entries(preOrderCart).forEach(([id, qty]) => {
      const item = dishById.get(id);
      if (item && qty > 0) {
        items.push({ item, qty });
        const lineTotal = item.price * qty;
        subtotal += lineTotal;
        if ((item.gstNote ?? "+ 5% GST") !== "") {
          taxableSubtotal += lineTotal;
        }
      }
    });

    const gst = Math.round(taxableSubtotal * 0.05 * 100) / 100;
    const total = Math.round((subtotal + gst) * 100) / 100;
    return { items, subtotal, gst, total };
  }, [preOrderCart, dishById]);

  const updatePreOrderQty = (id: string, delta: number) => {
    setPreOrderCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: next };
    });
  };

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

    const lines: string[] = [
      "*TABLE RESERVATION — Sri Venkata Sai Food Plaza*",
      "────────────────────────",
      `*Name:* ${name.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Guests:* ${guests}`,
      `*Dining Area:* ${area}`,
      `*Date:* ${bookingDate}`,
      `*Expected Arrival:* ${formatTime12h(arrivalTime)}`,
      "",
    ];

    if (preOrderSummary.items.length > 0) {
      lines.push("*Pre-Ordered Dishes:*");
      preOrderSummary.items.forEach(({ item, qty }, idx) => {
        const hasGst = (item.gstNote ?? "+ 5% GST") !== "";
        lines.push(
          `${idx + 1}. ${item.name} × ${qty} = ${formatINR(item.price * qty)}${hasGst ? " (+ 5% GST)" : ""}`
        );
      });
      lines.push(
        `• Subtotal: ${formatINRWithPaise(preOrderSummary.subtotal)}`,
        `• GST (5%): ${formatINRWithPaise(preOrderSummary.gst)}`,
        `• *Est. Food Total: ${formatINRWithPaise(preOrderSummary.total)}*`,
        ""
      );
    } else {
      lines.push("*Pre-Ordered Dishes:* Will order at the table", "");
    }

    lines.push(
      `*Cooking Notes:* ${cookingNotes.trim() ? cookingNotes.trim() : "None"}`,
      "",
      "_(Please call to confirm availability & food prep)_",
      "────────────────────────"
    );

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
              pre-select your dishes so your meal is served piping hot when you
              arrive.
            </p>
          </div>
          <div className="font-subtitle flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand-green" />
              <span>
                Dine-in hours:{" "}
                <strong className="font-semibold text-white/90">
                  6 AM – 11 PM
                </strong>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Utensils className="h-3.5 w-3.5 text-brand-red" />
              <span className="font-medium text-white/85">
                Walk-ins are always welcome
              </span>
            </span>
          </div>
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

          {/* Hybrid Pre-Order Picker: Menu Search + Popular Picks + Notes */}
          <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="reserve-dish-search"
                className="text-xs font-medium text-white/85"
              >
                Pre-order food from menu (optional)
              </label>
              {preOrderSummary.items.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPreOrderCart({})}
                  className="text-[11px] font-medium text-muted transition-colors hover:text-white"
                >
                  Clear pre-order
                </button>
              )}
            </div>

            {/* Dish Search Input */}
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id="reserve-dish-search"
                type="text"
                value={dishSearch}
                onChange={(e) => setDishSearch(e.target.value)}
                placeholder="Search any dish (e.g., Biryani, Dosa, Naan, Paneer)..."
                className="w-full rounded-xl border border-white/12 bg-white/[0.03] py-2.5 pr-9 pl-10 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
              />
              {dishSearch && (
                <button
                  type="button"
                  onClick={() => setDishSearch("")}
                  aria-label="Clear dish search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Search Results OR Popular Quick Picks */}
            {dishSearch.trim() ? (
              searchResults.length === 0 ? (
                <p className="py-2 text-xs text-muted">
                  No dishes matched &ldquo;{dishSearch}&rdquo;. You can also
                  mention it in cooking notes below.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {searchResults.map(({ item, category }) => {
                    const qty = preOrderCart[item.id] ?? 0;
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <DietDot diet={item.diet} />
                            <span className="truncate text-xs font-semibold text-white">
                              {item.name}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate pl-5 text-[11px] text-muted">
                            {category} · {formatINR(item.price)}
                          </p>
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => updatePreOrderQty(item.id, 1)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/18 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:border-brand-red hover:bg-brand-red"
                          >
                            <Plus className="h-3 w-3" />
                            <span>Add</span>
                          </button>
                        ) : (
                          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-red px-1.5 py-0.5 text-white">
                            <button
                              type="button"
                              onClick={() => updatePreOrderQty(item.id, -1)}
                              aria-label={`Decrease ${item.name}`}
                              className="flex h-5 w-5 items-center justify-center rounded-full bg-black/20"
                            >
                              <Minus className="h-2.5 w-2.5" />
                            </button>
                            <span className="min-w-[14px] text-center text-[11px] font-bold tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updatePreOrderQty(item.id, 1)}
                              aria-label={`Increase ${item.name}`}
                              className="flex h-5 w-5 items-center justify-center rounded-full bg-black/20"
                            >
                              <Plus className="h-2.5 w-2.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )
            ) : (
              <div className="space-y-2">
                <span className="block text-[11px] text-muted">
                  Popular quick-add picks:
                </span>
                <div className="flex flex-wrap gap-2">
                  {popularDishes.map((item) => {
                    const qty = preOrderCart[item.id] ?? 0;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => updatePreOrderQty(item.id, 1)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors ${
                          qty > 0
                            ? "border-brand-red/70 bg-brand-red/15 text-white"
                            : "border-white/12 bg-white/[0.03] text-white/80 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        <DietDot diet={item.diet} />
                        <span>{item.name}</span>
                        <span className="text-muted tabular-nums">
                          {formatINR(item.price)}
                        </span>
                        {qty > 0 ? (
                          <span className="ml-0.5 rounded-full bg-brand-red px-1.5 py-0.2 text-[10px] font-bold text-white tabular-nums">
                            ×{qty}
                          </span>
                        ) : (
                          <Plus className="h-3 w-3 text-brand-green" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Selected Pre-Order Summary */}
            {preOrderSummary.items.length > 0 && (
              <div className="space-y-2 border-t border-white/[0.08] pt-3">
                <div className="space-y-1.5">
                  {preOrderSummary.items.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <DietDot diet={item.diet} />
                        <span className="truncate font-medium text-white">
                          {item.name}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-1.5 py-0.5 text-white">
                          <button
                            type="button"
                            onClick={() => updatePreOrderQty(item.id, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white/10 hover:bg-brand-red"
                          >
                            <Minus className="h-2.5 w-2.5" />
                          </button>
                          <span className="min-w-[14px] text-center text-[11px] font-bold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updatePreOrderQty(item.id, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white/10 hover:bg-brand-red"
                          >
                            <Plus className="h-2.5 w-2.5" />
                          </button>
                        </div>
                        <span className="min-w-[48px] text-right font-semibold text-white tabular-nums">
                          {formatINR(item.price * qty)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.06] pt-2 text-xs">
                  <span className="text-muted">
                    Est. Food Total (incl. 5% GST)
                  </span>
                  <span className="font-bold text-brand-green tabular-nums">
                    {formatINRWithPaise(preOrderSummary.total)}
                  </span>
                </div>
              </div>
            )}

            {/* Cooking / Spice Notes */}
            <input
              type="text"
              value={cookingNotes}
              onChange={(e) => setCookingNotes(e.target.value)}
              placeholder="Cooking notes (optional) — e.g., less spicy, extra raita, serve hot at 1:30 PM"
              aria-label="Cooking notes (optional)"
              className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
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
              <span>Call the reserve desk +91 86867 86888</span>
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
