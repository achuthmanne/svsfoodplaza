"use client";

import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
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
  type DietType,
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";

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

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategory>("Biryanis");
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [reviewOpen, setReviewOpen] = useState(false);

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
    setCart((prev) => {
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

    Object.entries(cart).forEach(([id, qty]) => {
      const item = allKnownItemsMap.get(id);
      if (item && qty > 0) {
        entries.push({ item, qty });
        count += qty;
        subtotal += item.price * qty;
      }
    });

    const gst = Math.round(subtotal * 0.05);
    return { entries, count, subtotal, gst, total: subtotal + gst };
  }, [cart, allKnownItemsMap]);

  return (
    <section
      id="menu"
      className="relative border-t border-white/[0.07] py-14 sm:py-20"
    >
      <div id="order" className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        {/* Section Header + Search & Diet Filter */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Explore Our <span className="text-brand-red">Menu.</span>
            </h2>
            <p className="font-subtitle max-w-xl text-sm text-white/70 sm:text-[15px]">
              Freshly cooked to order — browse categories below and add your
              favorites to build your order.
            </p>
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
                className="w-full rounded-full border border-white/12 bg-white/[0.03] py-2.5 pr-4 pl-10 text-xs text-white placeholder:text-muted focus:border-brand-red/60 focus:outline-none sm:text-sm"
              />
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] p-1">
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
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                      active
                        ? "text-white"
                        : "text-muted hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="diet-filter-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-white/14"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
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
              <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
                {filteredItems.map((item) => {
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
            className="fixed right-4 bottom-5 left-4 z-40 mx-auto max-w-2xl"
          >
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-surface/95 px-5 py-3.5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green/15 text-brand-green">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div className="leading-tight">
                  <div className="text-xs font-semibold text-white sm:text-sm">
                    {cartSummary.count}{" "}
                    {cartSummary.count === 1 ? "item" : "items"} ·{" "}
                    <span className="tabular-nums">
                      {formatINR(cartSummary.subtotal)}
                    </span>{" "}
                    <span className="text-[11px] font-normal text-muted">
                      (+ 5% GST)
                    </span>
                  </div>
                  <div className="text-[11px] text-muted tabular-nums">
                    Estimated Total: {formatINR(cartSummary.total)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCart({})}
                  className="rounded-full px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:text-white"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setReviewOpen(true)}
                  className="rounded-full bg-brand-red px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-deep sm:text-sm"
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setReviewOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-white/12 bg-surface p-6 text-white"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold">
                    Your <span className="text-brand-red">Order</span>
                  </h3>
                  <p className="text-xs text-muted">
                    Sri Venkata Sai Food Plaza · NH-65
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReviewOpen(false)}
                  aria-label="Close order summary"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-muted hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
                {cartSummary.entries.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <DietMark diet={item.diet} />
                      <span className="truncate font-medium text-white">
                        {item.name}
                      </span>
                      <span className="text-xs text-muted">×{qty}</span>
                    </div>
                    <span className="shrink-0 font-semibold tabular-nums">
                      {formatINR(item.price * qty)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2 border-t border-white/[0.08] pt-4 text-xs text-muted">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-white">
                    {formatINR(cartSummary.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>GST (5%)</span>
                  <span className="tabular-nums text-white">
                    {formatINR(cartSummary.gst)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/[0.08] pt-2 text-sm font-bold text-white">
                  <span>Total Payable</span>
                  <span className="tabular-nums text-brand-green">
                    {formatINR(cartSummary.total)}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
