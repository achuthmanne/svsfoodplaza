import Image from "next/image";
import Link from "next/link";
import {
  BedDouble,
  Car,
  Clock,
  MapPin,
  PhoneCall,
  Utensils,
  Zap,
} from "lucide-react";

const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=16.9139397%2C80.1100872&destination_place_id=ChIJnx_R4s2pNToR7cGcct6IBc0";

const SERVICE_HOURS = [
  {
    label: "Restaurant & Dine-In",
    hours: "6 AM – 11 PM",
    icon: Utensils,
    accent: "text-brand-red",
  },
  {
    label: "Home Delivery",
    hours: "12 PM – 10 PM",
    icon: Clock,
    accent: "text-brand-green",
  },
  {
    label: "Prasadam Residency",
    hours: "Open 24 hours",
    icon: BedDouble,
    accent: "text-brand-green",
  },
  {
    label: "EVGO Charging",
    hours: "Open 24 hours",
    icon: Zap,
    accent: "text-brand-green",
  },
] as const;

const FOOTER_LINKS = [
  { label: "Order Now", href: "#order" },
  { label: "Reserve Table", href: "#reserve" },
  { label: "Rooms", href: "#stay" },
  { label: "Banquet Hall", href: "#banquet" },
  { label: "Catering", href: "#catering" },
  { label: "EV Charging", href: "#ev-charging" },
] as const;

export function ContactSection() {
  return (
    <>
      <section
        id="contact"
        className="relative border-t border-white/[0.07] py-12 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px] space-y-8 px-4 sm:space-y-10 sm:px-10">
          {/* Section Header */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2.5">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
                Your Highway Pitstop{" "}
                <span className="text-brand-red">in Jaggayyapeta.</span>
              </h2>
              <p className="font-subtitle max-w-2xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
                Right on the Hyderabad–Vijayawada Highway (NH-65) at SM Pet X
                Road — pull in effortlessly with spacious front parking for
                fresh dining, comfortable AC stays, events, and fast EV
                charging.
              </p>
            </div>

            <div className="font-subtitle inline-flex items-center gap-2 text-xs text-muted">
              <Car className="h-3.5 w-3.5 text-brand-green" />
              <span className="font-medium text-white/85">
                Easy Highway Access &amp; Front Parking
              </span>
            </div>
          </div>

          {/* Building Photo + Timings & Desk Contacts */}
          <div className="font-subtitle grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Exterior Photo */}
            <div className="relative min-h-[260px] overflow-hidden rounded-3xl border border-white/[0.08] bg-surface sm:min-h-[360px] lg:col-span-6">
              <Image
                src="/svs-exterior.jpg"
                alt="Sri Venkata Sai Food Plaza building on NH-65 Highway, Jaggayyapeta"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-start gap-2.5 sm:right-6 sm:bottom-5 sm:left-6">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <div className="text-xs leading-snug text-white/90 sm:text-[13px]">
                  <strong className="font-semibold text-white">
                    SM Pet X Road / Sher Mohammad Peta Bypass
                  </strong>
                  <div className="text-white/75">
                    Near Autonagar, NH-65, Jaggayyapeta, NTR Dist., AP 521178
                  </div>
                </div>
              </div>
            </div>

            {/* Hours + Desks + CTAs */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-6">
              {/* 4 Service Hours Cards */}
              <div className="grid grid-cols-2 gap-3.5">
                {SERVICE_HOURS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5"
                    >
                      <Icon className={`h-4.5 w-4.5 ${item.accent}`} />
                      <div className="mt-3 text-xs text-muted">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-white sm:text-base">
                        {item.hours}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Direct Desk Numbers */}
              <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 sm:px-5">
                <div className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs sm:text-sm">
                  <span className="text-muted">Food Orders &amp; Dining</span>
                  <div className="flex items-center gap-3 font-semibold text-white tabular-nums">
                    <a
                      href="tel:+918686786888"
                      className="transition-colors hover:text-brand-green"
                    >
                      +91 86867 86888
                    </a>
                    <span className="text-white/20">/</span>
                    <a
                      href="tel:+918748058748"
                      className="transition-colors hover:text-brand-green"
                    >
                      +91 87480 58748
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 py-3 text-xs sm:text-sm">
                  <span className="text-muted">Banquet &amp; Catering</span>
                  <a
                    href="tel:+919848367235"
                    className="font-semibold text-white tabular-nums transition-colors hover:text-brand-green"
                  >
                    +91 98483 67235
                  </a>
                </div>

                <div className="flex items-center justify-between gap-2 py-3 text-xs sm:text-sm">
                  <span className="text-muted">Rooms Desk (24 hrs)</span>
                  <a
                    href="tel:+918748068748"
                    className="font-semibold text-white tabular-nums transition-colors hover:text-brand-green"
                  >
                    +91 87480 68748
                  </a>
                </div>

                <div className="flex items-center justify-between gap-2 py-3 text-xs sm:text-sm">
                  <span className="text-muted">EV Charging Desk (24 hrs)</span>
                  <a
                    href="tel:+918688628820"
                    className="font-semibold text-white tabular-nums transition-colors hover:text-brand-green"
                  >
                    +91 86886 28820
                  </a>
                </div>
              </div>

              {/* Balanced Action Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:border-white/40 hover:bg-white/[0.08] sm:w-auto sm:text-sm"
                >
                  <MapPin className="h-4 w-4 text-brand-red" />
                  <span>Get Directions</span>
                </a>

                <a
                  href="tel:+918686786888"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-opacity hover:opacity-90 sm:w-auto sm:text-sm"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call Us +91 86867 86888</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-white/[0.07] py-8">
        <div className="font-subtitle mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 sm:px-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/svs-logo.png"
              alt="Sri Venkata Sai Food Plaza"
              width={930}
              height={594}
              unoptimized
              className="h-10 w-auto object-contain"
            />
            <div className="leading-tight">
              <div className="text-xs font-bold uppercase tracking-wider text-white">
                Sri Venkata Sai Food Plaza
              </div>
              <div className="text-[11px] text-muted">
                NH-65 Highway · Jaggayyapeta, AP 521178
              </div>
            </div>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted"
            aria-label="Footer Navigation"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
