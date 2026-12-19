"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowUpRight, Menu, X } from "lucide-react";

const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=16.9139397%2C80.1100872&destination_place_id=ChIJnx_R4s2pNToR7cGcct6IBc0";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Menu", href: "/menu" },
  { label: "Reserve Table", href: "#reserve" },
  { label: "Rooms", href: "#stay" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header id="top" className="relative z-50 w-full bg-transparent">
      {/* Row 1: Top Logo + Location (Single Balanced Row on Mobile & Desktop) */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-row items-center justify-between gap-3 px-4 pt-3 pb-2.5 sm:gap-6 sm:px-10 sm:pt-4 sm:pb-3">
        {/* Left: SVS Logo + White SRI VENKATA SAI */}
        <Link
          href="/"
          className="relative inline-block w-fit shrink-0 focus:outline-none"
          aria-label="Sri Venkata Sai Food Plaza Home"
        >
          <Image
            src="/svs-logo.png"
            alt="Sri Venkata Sai Food Plaza"
            width={930}
            height={594}
            priority
            unoptimized
            className="h-13 w-auto object-contain sm:h-[clamp(4.5rem,9vh,5.75rem)]"
          />
          <span className="absolute bottom-[5%] left-[35%] whitespace-nowrap font-sans text-[7.5px] font-extrabold uppercase tracking-[0.08em] leading-none text-white sm:text-[11px]">
            Sri Venkata Sai
          </span>
        </Link>

        {/* Right: 3-Line Balanced Location */}
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Sri Venkata Sai Food Plaza location on Hyderabad-Vijayawada Highway"
          className="group flex min-w-0 items-center gap-2 sm:h-[clamp(4.5rem,9vh,5.75rem)] sm:gap-3.5 focus:outline-none"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-surface text-brand-red transition-colors duration-200 group-hover:border-brand-red/45 sm:h-14 sm:w-14">
            <MapPin className="h-3.5 w-3.5 sm:h-6 sm:w-6" />
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-0.5 leading-tight sm:gap-1 sm:leading-snug">
            <span className="truncate text-[11px] font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-brand-red sm:text-[15px]">
              <span className="sm:hidden">NH-65 · Hyd–Vij Highway</span>
              <span className="hidden sm:inline">
                Hyderabad–Vijayawada Highway (NH-65)
              </span>
            </span>
            <span className="truncate text-[10px] font-medium text-white/85 sm:text-[13px]">
              SM Pet X Road · Near Autonagar
            </span>
            <span className="truncate text-[9.5px] text-muted sm:text-xs">
              Jaggayyapeta, NTR Dist., AP 521178
            </span>
          </div>
        </a>
      </div>

      {/* Row 2: Clean Flat Navigation Bar Below with Subtle Divider */}
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-2 sm:px-10">
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 pb-1">
          {/* Desktop Navigation Links */}
          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-base font-medium transition-colors duration-200 lg:text-[17px] ${
                  idx === 0
                    ? "text-white"
                    : "text-muted hover:text-white"
                } after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-brand-red after:transition-all after:duration-200 hover:after:w-full`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg py-1.5 pr-2 text-sm font-semibold text-white transition-colors hover:text-brand-red md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5 text-brand-red" />
            ) : (
              <Menu className="h-4.5 w-4.5 text-brand-red" />
            )}
            <span>Menu</span>
          </button>

          {/* Right CTA: Savorelle-style Pill Button in SVS Crimson Pink-Red */}
          <Link
            href="#order"
            className="group inline-flex items-center gap-3 rounded-full bg-brand-red py-1.5 pr-1.5 pl-5 text-xs font-semibold tracking-wide text-white transition-all duration-200 hover:bg-brand-red-deep sm:text-sm"
          >
            <span>Order Now</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-canvas text-white transition-transform duration-200 group-hover:scale-105 group-hover:rotate-12 sm:h-8 sm:w-8">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="mt-2 flex flex-col divide-y divide-white/[0.06] rounded-2xl border border-white/[0.08] bg-surface/95 px-5 py-2 backdrop-blur-md md:hidden"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-sm font-medium text-white/90 transition-colors hover:text-brand-red"
                >
                  {item.label}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
