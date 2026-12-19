"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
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
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";

type DietFilter = "all" | "veg" | "non-veg";
type OrderMode = "delivery" | "pickup";

const WHATSAPP_PRIMARY = "918686786888";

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

  const label =
    diet === "veg" ? "Vegetarian" : diet === "egg" ? "Contains Egg" : "Non-Vegetarian";

  return (
    <span
      title={label}
      aria-label={label}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border ${borderClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
    </span>
  );
}

export interface MenuSectionProps {
  cart?: Record<string, number>;
  onUpdateQty?: (id: string, delta: number) => void;
  onClearCart?: () => void;
}

export function MenuSection({
  cart: externalCart,
  onUpdateQty: externalUpdateQty,
  onClearCart: externalClearCart,
}: MenuSectionProps = {}) {
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategory>("Biryanis");
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [internalCart, setInternalCart] = useState<Record<string, number>>({});
  const [reviewOpen, setReviewOpen] = useState(false);

  const cart = externalCart ?? internalCart;
  const clearCart = externalClearCart ?? (() => setInternalCart({}));
  const [orderMode, setOrderMode] = useState<OrderMode>("delivery");
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [formError, setFormError] = useState("");

  const railRef = useRef<HTMLDivElement>(null);

  const scrollCategories = (direction: "left" | "right") => {
    const node = railRef.current;
    if (!node) return;
    node.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  const categoryItems = useMemo(
    () => MENU_ITEMS_BY_CATEGORY[selectedCategory] ?? [],
    [selectedCategory]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categoryItems.filter((item) => {
      const matchesDiet =
        dietFilter === "all"
          ? true
          : dietFilter === "veg"
            ? item.diet === "veg"
            : item.diet === "non-veg" || item.diet === "egg";
      const matchesSearch = !q || item.name.toLowerCase().includes(q);
      return matchesDiet && matchesSearch;
    });
  }, [categoryItems, dietFilter, searchQuery]);

  const allKnownItemsMap = useMemo(() => {
    const map = new Map<string, MenuItem>();
    Object.values(MENU_ITEMS_BY_CATEGORY).forEach((list) => {
      list?.forEach((item) => map.set(item.id, item));
    });
    return map;
  }, []);

  const updateQty = (id: string, delta: number) => {
    if (externalUpdateQty) {
      externalUpdateQty(id, delta);
      return;
    }
    setInternalCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const cartSummary = useMemo(() => {
    const entries: Array<{ item: MenuItem; qty: number }> = [];
    let count = 0;
    let subtotal = 0;
    let taxableSubtotal = 0;

    Object.entries(cart).forEach(([id, qty]) => {
      const item = allKnownItemsMap.get(id);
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
  }, [cart, allKnownItemsMap]);

  const validateAndBuildWhatsAppMessage = () => {
    if (!customerName.trim()) {
      setFormError("Please enter your name.");
      return null;
    }
    if (!phoneNumber.trim()) {
      setFormError("Please enter your phone number.");
      return null;
    }
    if (orderMode === "delivery" && !deliveryAddress.trim()) {
      setFormError("Please enter your delivery address.");
      return null;
    }

    setFormError("");
    const orderTime = new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const lines: string[] = [
      "*NEW ORDER — Sri Venkata Sai Food Plaza*",
      "────────────────────────",
      `*Order Type:* ${orderMode === "delivery" ? "Home Delivery" : "Pickup"}`,
      `*Order Time:* ${orderTime}`,
      "",
      "*Customer Details:*",
      `• *Name:* ${customerName.trim()}`,
      `• *Phone:* ${phoneNumber.trim()}`,
    ];

    if (orderMode === "delivery") {
      lines.push(`• *Delivery Address:* ${deliveryAddress.trim()}`);
    }
    lines.push(
      `• *Notes:* ${orderNotes.trim() ? orderNotes.trim() : "None"}`
    );

    lines.push(
      "",
      "*Ordered Items:*",
      ...cartSummary.entries.map(({ item, qty }, idx) => {
        const hasGst = (item.gstNote ?? "+ 5% GST") !== "";
        return `${idx + 1}. ${item.name} × ${qty} = ${formatINR(item.price * qty)}${hasGst ? " (+ 5% GST)" : ""}`;
      }),
      "",
      "*Bill Summary:*",
      `• Subtotal: ${formatINRWithPaise(cartSummary.subtotal)}`,
      `• GST (5%): ${formatINRWithPaise(cartSummary.gst)}`,
      `• *Total Payable: ${formatINRWithPaise(cartSummary.total)}*`
    );

    if (orderMode === "delivery") {
      lines.push(
        "_(Delivery charges applied separately & confirmed on call)_"
      );
    }

    lines.push("────────────────────────");
    return encodeURIComponent(lines.join("\n"));
  };

  const openWhatsApp = (phoneDigits: string) => {
    const encoded = validateAndBuildWhatsAppMessage();
    if (!encoded) return;
    window.open(
      `https://wa.me/${phoneDigits}?text=${encoded}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(WHATSAPP_PRIMARY);
  };

  return (
    <section
      id="order"
      className="relative border-t border-white/[0.07] py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-10">
        {/* Section Header + Search & Diet Filter */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Order <span className="text-brand-red">Now.</span>
            </h2>
            <p className="font-subtitle max-w-xl text-sm text-white/70 sm:text-[15px]">
              Freshly cooked to order — browse categories below and add your
              favorites to build your order.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand-green" />
                <span>
                  Home Delivery:{" "}
                  <strong className="font-semibold text-white/90">
                    12 PM – 10 PM
                  </strong>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand-red" />
                <span>
                  Pickup &amp; Dine-In:{" "}
                  <strong className="font-semibold text-white/90">
                    6 AM – 11 PM
                  </strong>
                </span>
              </span>
            </div>
          </div>

          {/* Search & Dietary Filters */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${selectedCategory}...`}
                aria-label={`Search ${selectedCategory}`}
                className="w-full rounded-full border border-white/12 bg-white/[0.03] py-2.5 pr-4 pl-10 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
              />
            </div>

            <div className="grid w-full grid-cols-3 gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 sm:inline-flex sm:w-auto sm:gap-1.5">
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
                    className={`relative inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200 sm:py-1.5 ${
                      active
                        ? "text-white"
                        : "text-muted hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="diet-filter-pill"
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-full bg-white/14"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                      {filter.id === "veg" && (
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                      )}
                      {filter.id === "non-veg" && (
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                      )}
                      {filter.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Horizontal Category Bar (All 27 Sections) */}
        <div className="relative mt-8 flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollCategories("left")}
            aria-label="Scroll categories left"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-white/80 transition-colors hover:border-white/30 hover:text-white sm:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={railRef}
            className="no-scrollbar flex flex-1 items-center gap-2.5 overflow-x-auto py-1"
            role="tablist"
            aria-label="Menu Categories"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={(e) => {
                    setSelectedCategory(category);
                    setSearchQuery("");
                    setShowAll(false);
                    e.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                  className={`relative inline-flex shrink-0 items-center rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 sm:text-[13px] ${
                    active
                      ? "text-white"
                      : "border border-white/10 bg-white/[0.025] text-muted hover:border-white/25 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-brand-red"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollCategories("right")}
            aria-label="Scroll categories right"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-white/80 transition-colors hover:border-white/30 hover:text-white sm:inline-flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Category Title Bar */}
        <div className="mt-8 flex items-center justify-between border-b border-white/[0.07] pb-3">
          <AnimatePresence mode="wait">
            <motion.h3
              key={selectedCategory}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-2xl font-bold text-white"
            >
              {selectedCategory}
            </motion.h3>
          </AnimatePresence>
          <span className="text-[11px] text-muted">
            All prices + 5% GST
          </span>
        </div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${dietFilter}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {categoryItems.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-6 py-12 text-center">
                <p className="font-display text-xl font-semibold text-white">
                  {selectedCategory}
                </p>
                <p className="font-subtitle mt-2 text-sm text-muted">
                  Items for {selectedCategory} will be added next — paste the menu
                  list for this section whenever ready.
                </p>
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-10 text-center">
                <p className="text-sm text-muted">
                  No dishes matched &ldquo;{searchQuery}&rdquo; in {selectedCategory}.
                </p>
              </div>
            ) : (
              <>
                <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
                  {(searchQuery.trim() || showAll
                    ? filteredItems
                    : filteredItems.slice(0, 6)
                  ).map((item) => {
                    const qty = cart[item.id] ?? 0;

                    return (
                      <div
                        key={item.id}
                        className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 py-4 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.045]"
                      >
                        <div className="min-w-0 space-y-1.5">
                          <div className="flex items-center gap-2">
                            <DietMark diet={item.diet} />
                            {item.tag && (
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide ${
                                  item.tag === "Family Pack"
                                    ? "bg-white/10 text-white/85"
                                    : "bg-brand-green/15 text-brand-green"
                                }`}
                              >
                                {item.tag}
                              </span>
                            )}
                          </div>

                          <h4 className="truncate text-[15px] font-semibold text-white">
                            {item.name}
                          </h4>

                          <div className="flex items-baseline gap-1.5">
                            <span className="text-sm font-bold text-white tabular-nums">
                              {formatINR(item.price)}
                            </span>
                            {(item.gstNote ?? "+ 5% GST") && (
                              <span className="text-[11px] text-muted">
                                {item.gstNote ?? "+ 5% GST"}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Interactive Add / Quantity Stepper */}
                        <div className="shrink-0">
                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="inline-flex items-center gap-1 rounded-full border border-white/18 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:border-brand-red hover:bg-brand-red"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Add</span>
                            </button>
                          ) : (
                            <div className="inline-flex items-center gap-2 rounded-full bg-brand-red px-2 py-1 text-white">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                aria-label={`Decrease ${item.name} quantity`}
                                className="flex h-6 w-6 items-center justify-center rounded-full bg-black/20 transition-colors hover:bg-black/35"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[16px] text-center text-xs font-bold tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                aria-label={`Increase ${item.name} quantity`}
                                className="flex h-6 w-6 items-center justify-center rounded-full bg-black/20 transition-colors hover:bg-black/35"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Compact Home Footer Controls: Expand or Open Full Menu Book */}
                <div className="font-subtitle mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  {filteredItems.length > 6 && !searchQuery.trim() ? (
                    <button
                      type="button"
                      onClick={() => setShowAll((prev) => !prev)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/[0.07] sm:w-auto sm:text-sm"
                    >
                      <span>
                        {showAll
                          ? "Show fewer items"
                          : `Show all ${filteredItems.length} in ${selectedCategory}`}
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}

                  <Link
                    href="/menu"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/[0.08] sm:w-auto sm:text-sm"
                  >
                    <BookOpen className="h-4 w-4 text-brand-green transition-transform duration-200 group-hover:scale-110" />
                    <span>Open Full Menu Book</span>
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Bottom Order Bar (Appears only when items are added) */}
      <AnimatePresence>
        {cartSummary.count > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22 }}
            className="fixed right-3 bottom-3 left-3 z-40 mx-auto max-w-2xl sm:right-4 sm:bottom-5 sm:left-4"
          >
            <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-white/15 bg-surface/95 px-3.5 py-3 backdrop-blur-md sm:gap-4 sm:px-5 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-green/15 text-brand-green sm:flex sm:h-10 sm:w-10">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div className="min-w-0 leading-tight">
                  <div className="truncate text-xs font-semibold text-white sm:text-sm">
                    {cartSummary.count}{" "}
                    {cartSummary.count === 1 ? "item" : "items"} ·{" "}
                    <span className="tabular-nums">
                      {formatINR(cartSummary.subtotal)}
                    </span>{" "}
                    <span className="text-[10px] font-normal text-muted sm:text-[11px]">
                      (+ 5% GST)
                    </span>
                  </div>
                  <div className="text-[11px] text-muted tabular-nums">
                    Estimated Total: {formatINRWithPaise(cartSummary.total)}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={clearCart}
                  className="rounded-full px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:text-white sm:px-3"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setReviewOpen(true)}
                  className="rounded-full bg-brand-red px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-deep sm:px-4 sm:text-sm"
                >
                  Review Order
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Order Summary Modal */}
      <AnimatePresence>
        {reviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            onClick={() => setReviewOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="no-scrollbar max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/12 bg-surface p-4 text-white sm:p-6"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <h3 className="font-display text-2xl font-bold">
                  Your <span className="text-brand-red">Order</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setReviewOpen(false)}
                  aria-label="Close order summary"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-muted transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {cartSummary.entries.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted">
                  Your order is empty. Add items from the menu to continue.
                </p>
              ) : (
                <form
                  onSubmit={handleSendWhatsApp}
                  className="font-subtitle mt-4 space-y-5"
                >
                  {/* Line Items with Inline Stepper */}
                  <div className="no-scrollbar max-h-48 space-y-3 overflow-y-auto">
                    {cartSummary.entries.map(({ item, qty }) => {
                      const hasGst = (item.gstNote ?? "+ 5% GST") !== "";
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <DietMark diet={item.diet} />
                              <span className="truncate text-sm font-medium text-white">
                                {item.name}
                              </span>
                            </div>
                            <p className="mt-0.5 pl-6 text-[11px] text-muted tabular-nums">
                              {formatINR(item.price)} each
                              {hasGst ? " + GST" : ""}
                            </p>
                          </div>

                          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-1.5 py-1 text-white">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              aria-label={`Decrease ${item.name} quantity`}
                              className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-red"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[16px] text-center text-xs font-bold tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              aria-label={`Increase ${item.name} quantity`}
                              className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-red"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Subtotal / GST / Total */}
                  <div className="space-y-1.5 border-t border-white/[0.08] pt-3.5 text-xs text-muted">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="tabular-nums text-white">
                        {formatINRWithPaise(cartSummary.subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (5%)</span>
                      <span className="tabular-nums text-white">
                        {formatINRWithPaise(cartSummary.gst)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/[0.08] pt-2 text-sm font-bold text-white">
                      <span>Total</span>
                      <span className="tabular-nums text-brand-green">
                        {formatINRWithPaise(cartSummary.total)}
                      </span>
                    </div>
                  </div>

                  {/* Order Mode Toggle: Home Delivery | Pickup */}
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-1.5 rounded-full border border-white/10 bg-white/[0.03] p-1">
                      {(
                        [
                          { id: "delivery", label: "Home delivery" },
                          { id: "pickup", label: "Pickup" },
                        ] as const
                      ).map((mode) => {
                        const active = orderMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => {
                              setOrderMode(mode.id);
                              setFormError("");
                            }}
                            className={`rounded-full py-2 text-xs font-medium tracking-wide transition-all duration-200 ease-out ${
                              active
                                ? "bg-brand-red text-white"
                                : "bg-transparent text-muted hover:text-white"
                            }`}
                          >
                            {mode.label}
                          </button>
                        );
                      })}
                    </div>

                    <p className="text-center text-[11px] text-muted">
                      {orderMode === "delivery"
                        ? "Home delivery: 12 PM to 10 PM"
                        : "Pickup: 6 AM to 11 PM"}
                    </p>
                  </div>

                  {/* Customer Details */}
                  <div className="space-y-2.5">
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      aria-label="Your name"
                      className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
                    />
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="Phone number"
                      aria-label="Phone number"
                      className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
                    />
                    {orderMode === "delivery" && (
                      <textarea
                        rows={2}
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Delivery address"
                        aria-label="Delivery address"
                        className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
                      />
                    )}
                    <input
                      type="text"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Notes (optional) — e.g., less spicy, extra raita"
                      aria-label="Notes (optional)"
                      className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-base text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
                    />
                  </div>

                  {orderMode === "delivery" && (
                    <p className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 text-[11px] leading-relaxed text-muted">
                      <span className="font-semibold text-white/85">Note:</span>{" "}
                      Delivery charges will be applied separately and confirmed
                      by our team when we call to confirm your order.
                    </p>
                  )}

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
                    <span>Send order on WhatsApp</span>
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
