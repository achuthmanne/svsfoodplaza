"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS_BY_CATEGORY,
  formatINR,
  formatINRWithPaise,
  type DietType,
  type MenuItem,
} from "@/data/menu";

const WHATSAPP_PRIMARY = "918686786888";

type BookActionMode = "order" | "reserve";
type OrderType = "delivery" | "pickup";
type DietFilter = "all" | "veg" | "non-veg";

function DietMark({ diet }: { diet: DietType }) {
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

export function MenuBook() {
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [actionMode, setActionMode] = useState<BookActionMode>("order");

  // Order & Reservation form fields
  const [orderType, setOrderType] = useState<OrderType>("delivery");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [guests, setGuests] = useState("4");
  const [area, setArea] = useState("AC Family");
  const [date, setDate] = useState("");
  const [arrivalTime, setArrivalTime] = useState("13:30");
  const [formError, setFormError] = useState("");

  const activeCategory = MENU_CATEGORIES[pageIndex];

  const allItemsMap = useMemo(() => {
    const map = new Map<string, MenuItem>();
    Object.values(MENU_ITEMS_BY_CATEGORY).forEach((items) => {
      items?.forEach((item) => map.set(item.id, item));
    });
    return map;
  }, []);

  const currentItems = useMemo(() => {
    const list = MENU_ITEMS_BY_CATEGORY[activeCategory] ?? [];
    const q = searchQuery.trim().toLowerCase();
    return list.filter((item) => {
      const matchesDiet =
        dietFilter === "all"
          ? true
          : dietFilter === "veg"
            ? item.diet === "veg"
            : item.diet === "non-veg" || item.diet === "egg";
      const matchesQuery = !q || item.name.toLowerCase().includes(q);
      return matchesDiet && matchesQuery;
    });
  }, [activeCategory, dietFilter, searchQuery]);

  const cartSummary = useMemo(() => {
    const entries: Array<{ item: MenuItem; qty: number }> = [];
    let count = 0;
    let subtotal = 0;
    let taxableSubtotal = 0;

    Object.entries(cart).forEach(([id, qty]) => {
      const item = allItemsMap.get(id);
      if (item && qty > 0) {
        entries.push({ item, qty });
        count += qty;
        const lineTotal = item.price * qty;
        subtotal += lineTotal;
        if ((item.gstNote ?? "+ 5% GST") !== "") {
          taxableSubtotal += lineTotal;
        }
      }
    });

    const gst = Math.round(taxableSubtotal * 0.05 * 100) / 100;
    const total = Math.round((subtotal + gst) * 100) / 100;
    return { entries, count, subtotal, gst, total };
  }, [cart, allItemsMap]);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: next };
    });
  };

  const goToPage = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= MENU_CATEGORIES.length) return;
    setDirection(nextIndex >= pageIndex ? 1 : -1);
    setPageIndex(nextIndex);
    setSearchQuery("");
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

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError("Please enter your name.");
      return;
    }
    if (!phone.trim()) {
      setFormError("Please enter your phone number.");
      return;
    }
    if (actionMode === "order" && orderType === "delivery" && !address.trim()) {
      setFormError("Please enter your delivery address.");
      return;
    }
    setFormError("");

    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    const lines: string[] = [];

    if (actionMode === "order") {
      lines.push(
        "*NEW ORDER — Sri Venkata Sai Food Plaza*",
        "────────────────────────",
        `*Order Type:* ${orderType === "delivery" ? "Home Delivery" : "Pickup"}`,
        `*Name:* ${customerName.trim()}`,
        `*Phone:* ${phone.trim()}`
      );
      if (orderType === "delivery") {
        lines.push(`*Delivery Address:* ${address.trim()}`);
      }
      lines.push(`*Notes:* ${notes.trim() || "None"}`, "", "*Items:*");
      cartSummary.entries.forEach(({ item, qty }, idx) => {
        const hasGst = (item.gstNote ?? "+ 5% GST") !== "";
        lines.push(
          `${idx + 1}. ${item.name} × ${qty} = ${formatINR(item.price * qty)}${hasGst ? " (+ 5% GST)" : ""}`
        );
      });
      lines.push(
        "",
        `• Subtotal: ${formatINRWithPaise(cartSummary.subtotal)}`,
        `• GST (5%): ${formatINRWithPaise(cartSummary.gst)}`,
        `• *Total Payable: ${formatINRWithPaise(cartSummary.total)}*`,
        "────────────────────────"
      );
    } else {
      lines.push(
        "*TABLE RESERVATION — Sri Venkata Sai Food Plaza*",
        "────────────────────────",
        `*Name:* ${customerName.trim()}`,
        `*Phone:* ${phone.trim()}`,
        `*Guests:* ${guests}`,
        `*Dining Area:* ${area}`,
        `*Date:* ${date || todayStr}`,
        `*Expected Arrival:* ${formatTime12h(arrivalTime)}`,
        ""
      );
      if (cartSummary.entries.length > 0) {
        lines.push("*Pre-Ordered Dishes:*");
        cartSummary.entries.forEach(({ item, qty }, idx) => {
          const hasGst = (item.gstNote ?? "+ 5% GST") !== "";
          lines.push(
            `${idx + 1}. ${item.name} × ${qty} = ${formatINR(item.price * qty)}${hasGst ? " (+ 5% GST)" : ""}`
          );
        });
        lines.push(
          `• *Est. Food Total: ${formatINRWithPaise(cartSummary.total)}*`,
          ""
        );
      }
      lines.push(
        `*Cooking Notes:* ${notes.trim() || "None"}`,
        "────────────────────────"
      );
    }

    const encoded = encodeURIComponent(lines.join("\n"));
    window.open(
      `https://wa.me/${WHATSAPP_PRIMARY}?text=${encoded}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col px-4 py-5 sm:px-10 sm:py-6 lg:h-dvh">
      {/* Top Book Header */}
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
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
              SVS <span className="text-brand-red">Menu Book</span>
            </span>
          </div>
        </div>

        {/* Mode Switcher: Order or Reserve Table */}
        <div className="font-subtitle inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.03] p-1">
          <button
            type="button"
            onClick={() => setActionMode("order")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              actionMode === "order"
                ? "bg-brand-red text-white"
                : "text-muted hover:text-white"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Order Food</span>
          </button>
          <button
            type="button"
            onClick={() => setActionMode("reserve")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              actionMode === "reserve"
                ? "bg-brand-red text-white"
                : "text-muted hover:text-white"
            }`}
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            <span>Reserve Table</span>
          </button>
        </div>
      </header>

      {/* Book Layout: Left Chapter Index + Open Menu Spread (Viewport-Fit on Desktop) */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:min-h-0 lg:flex-1 lg:grid-cols-12">
        {/* Chapter Index (Horizontal Scroll on Mobile, Full-Height Spine on Desktop) */}
        <aside className="lg:col-span-3 lg:flex lg:min-h-0 lg:flex-col">
          <div className="flex flex-col rounded-3xl border border-white/[0.08] bg-white/[0.025] p-3.5 sm:p-5 lg:min-h-0 lg:flex-1">
            <div className="mb-3 flex shrink-0 items-center justify-between px-1">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-green">
                <BookOpen className="h-3.5 w-3.5" />
                Chapters
              </span>
              <span className="font-subtitle text-[11px] font-medium text-muted tabular-nums">
                {String(pageIndex + 1).padStart(2, "0")} /{" "}
                {MENU_CATEGORIES.length}
              </span>
            </div>

            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-y-auto lg:pr-1">
              {MENU_CATEGORIES.map((category, idx) => {
                const active = idx === pageIndex;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => goToPage(idx)}
                    className={`font-subtitle flex shrink-0 items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-left text-xs font-medium transition-colors ${
                      active
                        ? "bg-brand-red text-white"
                        : "text-muted hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <span className="truncate">{category}</span>
                    <span
                      className={`font-subtitle text-[10px] font-medium tabular-nums ${
                        active ? "text-white/80" : "text-white/35"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Open Menu Book Page */}
        <main className="lg:col-span-9 lg:flex lg:min-h-0 lg:flex-col">
          <div className="flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] lg:min-h-0 lg:flex-1">
            {/* Book Top Controls: Page Title + Search + Diet Filter + Page Turn */}
            <div className="flex shrink-0 flex-col gap-4 border-b border-white/[0.08] bg-white/[0.02] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeCategory}
                </h1>

                {/* Prev / Next Page Turn */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToPage(pageIndex - 1)}
                    disabled={pageIndex === 0}
                    aria-label="Previous page"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white/35 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToPage(pageIndex + 1)}
                    disabled={pageIndex === MENU_CATEGORIES.length - 1}
                    aria-label="Next page"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white/35 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Search & Diet Filter */}
              <div className="font-subtitle flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search in ${activeCategory}...`}
                    className="w-full rounded-full border border-white/12 bg-white/[0.03] py-2 pr-4 pl-10 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="grid w-full grid-cols-3 gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 sm:inline-flex sm:w-auto">
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "veg", label: "Veg" },
                      { id: "non-veg", label: "Non-Veg" },
                    ] as const
                  ).map((filter) => {
                    const active = dietFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => setDietFilter(filter.id)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? "bg-white/14 text-white"
                            : "text-muted hover:text-white"
                        }`}
                      >
                        {filter.id === "veg" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                        )}
                        {filter.id === "non-veg" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                        )}
                        <span>{filter.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Book Page Body (Items Only Scrollable on Desktop, Natural Scroll on Mobile) */}
            <div className="no-scrollbar p-4 sm:p-6 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeCategory}-${dietFilter}`}
                  initial={{ opacity: 0, x: direction * 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -18 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  {currentItems.length === 0 ? (
                    <div className="py-12 text-center text-sm text-muted">
                      No dishes matched in {activeCategory}.
                    </div>
                  ) : (
                    <div className="font-subtitle grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
                      {currentItems.map((item) => {
                        const qty = cart[item.id] ?? 0;
                        const hasGst = (item.gstNote ?? "+ 5% GST") !== "";

                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 border-b border-dashed border-white/[0.08] py-3"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <DietMark diet={item.diet} />
                                <span className="truncate text-sm font-medium text-white">
                                  {item.name}
                                </span>
                              </div>
                              <div className="mt-0.5 pl-5.5 text-xs text-muted tabular-nums">
                                <span className="font-semibold text-white/90">
                                  {formatINR(item.price)}
                                </span>
                                {hasGst && <span> + 5% GST</span>}
                              </div>
                            </div>

                            {qty === 0 ? (
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1 text-xs font-semibold text-white transition-colors hover:border-brand-red hover:bg-brand-red"
                              >
                                <Plus className="h-3 w-3" />
                                <span>Add</span>
                              </button>
                            ) : (
                              <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-red px-2 py-0.5 text-white">
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, -1)}
                                  aria-label={`Decrease ${item.name}`}
                                  className="flex h-5 w-5 items-center justify-center rounded-full bg-black/20"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-[14px] text-center text-xs font-bold tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, 1)}
                                  aria-label={`Increase ${item.name}`}
                                  className="flex h-5 w-5 items-center justify-center rounded-full bg-black/20"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </main>
      </div>

      {/* Floating Bottom Bar (Appears only after at least 1 dish is added) */}
      <AnimatePresence>
        {cartSummary.count > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22 }}
            className="fixed right-3 bottom-3 left-3 z-40 mx-auto max-w-2xl sm:right-4 sm:bottom-5 sm:left-4"
          >
            <div className="font-subtitle flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-surface/95 px-4 py-3 backdrop-blur-md">
              <div className="min-w-0 leading-tight">
                <div className="truncate text-xs font-semibold text-white sm:text-sm">
                  {cartSummary.count}{" "}
                  {cartSummary.count === 1 ? "item" : "items"} ·{" "}
                  <span className="tabular-nums text-brand-green">
                    {formatINRWithPaise(cartSummary.total)}
                  </span>
                </div>
                <div className="text-[11px] text-muted">
                  {actionMode === "order"
                    ? "Ready for Delivery / Pickup"
                    : "Ready for Table Pre-Order"}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCart({})}
                  className="rounded-full px-2.5 py-1.5 text-xs font-medium text-muted hover:text-white"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(true)}
                  className="rounded-full bg-brand-red px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-deep sm:text-sm"
                >
                  {actionMode === "order" ? "Review Order" : "Reserve Table"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout / Reserve Table Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            onClick={() => setCheckoutOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="no-scrollbar max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/12 bg-surface p-5 text-white sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <h3 className="font-display text-2xl font-bold">
                  {actionMode === "order" ? (
                    <>
                      Your <span className="text-brand-red">Order</span>
                    </>
                  ) : (
                    <>
                      Reserve <span className="text-brand-red">Table</span>
                    </>
                  )}
                </h3>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-muted hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form
                onSubmit={handleCheckoutSubmit}
                className="font-subtitle mt-4 space-y-4"
              >
                {cartSummary.entries.length > 0 && (
                  <div className="no-scrollbar max-h-40 space-y-2 overflow-y-auto border-b border-white/[0.08] pb-3">
                    {cartSummary.entries.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between text-xs"
                      >
                        <span className="truncate font-medium text-white">
                          {item.name} × {qty}
                        </span>
                        <span className="shrink-0 font-semibold tabular-nums">
                          {formatINR(item.price * qty)}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between pt-1.5 text-xs font-bold text-brand-green">
                      <span>Total (incl. 5% GST)</span>
                      <span className="tabular-nums">
                        {formatINRWithPaise(cartSummary.total)}
                      </span>
                    </div>
                  </div>
                )}

                {actionMode === "order" ? (
                  <div className="grid grid-cols-2 gap-1.5 rounded-full border border-white/10 bg-white/[0.03] p-1">
                    {(
                      [
                        { id: "delivery", label: "Home delivery" },
                        { id: "pickup", label: "Pickup" },
                      ] as const
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setOrderType(mode.id)}
                        className={`rounded-full py-2 text-xs font-medium transition-colors ${
                          orderType === mode.id
                            ? "bg-brand-red text-white"
                            : "text-muted hover:text-white"
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      aria-label="Guests"
                      className="rounded-xl border border-white/12 bg-[#1c1c20] px-3 py-2.5 text-base text-white focus:outline-none sm:text-sm"
                    >
                      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"].map(
                        (g) => (
                          <option key={g} value={g}>
                            {g} {g === "1" ? "Guest" : "Guests"}
                          </option>
                        )
                      )}
                    </select>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      aria-label="Dining Area"
                      className="rounded-xl border border-white/12 bg-[#1c1c20] px-3 py-2.5 text-base text-white focus:outline-none sm:text-sm"
                    >
                      <option value="AC Family">AC Family</option>
                      <option value="Main Dining">Main Dining</option>
                      <option value="Group Table">Group Table</option>
                    </select>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      aria-label="Date"
                      className="rounded-xl border border-white/12 bg-white/[0.03] px-3 py-2 text-base text-white scheme-dark focus:outline-none sm:text-sm"
                    />
                    <input
                      type="time"
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      aria-label="Arrival time"
                      className="rounded-xl border border-white/12 bg-white/[0.03] px-3 py-2 text-base text-white scheme-dark focus:outline-none sm:text-sm"
                    />
                  </div>
                )}

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
                />
                {actionMode === "order" && orderType === "delivery" && (
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Delivery address"
                    className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
                  />
                )}
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Notes (optional) — e.g., less spicy, extra raita"
                  className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
                />

                {formError && (
                  <p className="text-xs font-medium text-brand-red">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-green py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {actionMode === "order"
                      ? "Send order on WhatsApp"
                      : "Reserve on WhatsApp"}
                  </span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
