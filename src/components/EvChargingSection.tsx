import Image from "next/image";
import { Clock, MessageCircle, PhoneCall, Zap } from "lucide-react";

const EV_PHONE_DISPLAY = "+91 86886 28820";
const EV_PHONE_HREF = "tel:+918688628820";
const EV_WHATSAPP_URL =
  "https://wa.me/918688628820?text=Hello%2C%20is%20an%20EV%20charger%20available%20now%3F";

const CHARGERS = [
  {
    power: "240kW",
    type: "Ultra-fast charger",
    guns: "2 charging guns",
  },
  {
    power: "160kW",
    type: "Ultra-fast charger",
    guns: "2 charging guns",
  },
] as const;

export function EvChargingSection() {
  return (
    <section
      id="ev-charging"
      className="relative border-t border-white/[0.07] py-12 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-8 px-4 sm:space-y-10 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Charge Your EV{" "}
              <span className="text-brand-red">While You Dine.</span>
            </h2>
            <p className="font-subtitle max-w-2xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
              Plug in at any hour, day or night, then have a meal while you
              charge. Our charging station is set up in partnership with EVGO.
              Call before you come so we can confirm a charger is free.
            </p>
          </div>

          <div className="font-subtitle inline-flex items-center gap-2 text-xs text-muted">
            <Clock className="h-3.5 w-3.5 text-brand-green" />
            <span>
              Charging hours:{" "}
              <strong className="font-semibold text-white/90">
                Open 24 hours
              </strong>
            </span>
          </div>
        </div>

        {/* Photo + Charger Specs Grid */}
        <div className="font-subtitle grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Station Photo */}
          <div className="relative min-h-[260px] overflow-hidden rounded-3xl border border-white/[0.08] bg-surface sm:min-h-[340px] lg:col-span-7">
            <Image
              src="/ev-station.jpg"
              alt="EVGO ultra-fast EV charging station right beside Sri Venkata Sai Food Plaza"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          {/* Charger Cards + Specs */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3.5">
              {CHARGERS.map((charger) => (
                <div
                  key={charger.power}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-green/12 text-brand-green">
                    <Zap className="h-4 w-4" />
                  </div>
                  <div className="mt-3 text-2xl font-bold text-white tabular-nums sm:text-3xl">
                    {charger.power}
                  </div>
                  <div className="mt-1 text-xs font-medium text-white/85">
                    {charger.type}
                  </div>
                  <div className="mt-0.5 text-[11px] text-muted">
                    {charger.guns}
                  </div>
                </div>
              ))}
            </div>

            <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 sm:px-5">
              <div className="flex items-center justify-between gap-4 py-3.5 text-xs sm:text-sm">
                <span className="text-muted">Price</span>
                <span className="font-semibold text-white tabular-nums">
                  ₹ 21 per kWh, plus GST
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5 text-xs sm:text-sm">
                <span className="text-muted">Partner</span>
                <span className="font-semibold text-brand-green">EVGO</span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5 text-xs sm:text-sm">
                <span className="text-muted">Charging hours</span>
                <span className="font-semibold text-white">Open 24 hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Balanced Action Buttons */}
        <div className="font-subtitle flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={EV_PHONE_HREF}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:border-white/40 hover:bg-white/[0.08] sm:w-auto sm:text-sm"
          >
            <PhoneCall className="h-4 w-4 text-brand-red" />
            <span>Call the EV desk {EV_PHONE_DISPLAY}</span>
          </a>

          <a
            href={EV_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-opacity hover:opacity-90 sm:w-auto sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp the EV desk</span>
          </a>
        </div>
      </div>
    </section>
  );
}
