import Image from "next/image";
import { Check, Clock, MessageCircle, PhoneCall } from "lucide-react";

const ROOMS_PHONE_DISPLAY = "+91 87480 68748";
const ROOMS_PHONE_HREF = "tel:+918748068748";
const ROOMS_WHATSAPP_URL =
  "https://wa.me/918748068748?text=Hello%2C%20I%E2%80%99d%20like%20to%20enquire%20about%20room%20availability.";

interface RoomOption {
  id: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  fullDayPrice: string;
  halfDayPrice: string;
  amenities: string[];
}

const ROOMS: RoomOption[] = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    tagline: "Spacious AC room with king-size bed & seating set",
    image: "/rooms/deluxe.jpg",
    imageAlt:
      "Deluxe Room with king-size bed, A/C, and chairs at Sri Venkata Sai Prasadam Residency",
    fullDayPrice: "₹ 2,000",
    halfDayPrice: "₹ 1,600",
    amenities: [
      "A/C",
      "TV",
      "Kettle",
      "King-size bed",
      "Two chairs and teapoy",
      "Hot water",
      "Free Wi-Fi",
      "In-house restaurant",
    ],
  },
  {
    id: "suite",
    name: "Suite Room",
    tagline: "Suite room with two beds, sofa, A/C and a chair and teapoy set",
    image: "/rooms/suite.jpg",
    imageAlt:
      "Suite Room with two double cot beds, sofa, A/C, and chair and teapoy set at Sri Venkata Sai Prasadam Residency",
    fullDayPrice: "₹ 3,000",
    halfDayPrice: "₹ 2,500",
    amenities: [
      "A/C",
      "TV",
      "Kettle",
      "Double cot beds",
      "Sofa",
      "Two chairs and teapoy",
      "Hot water",
      "Free Wi-Fi",
      "In-house restaurant",
    ],
  },
];

export function RoomsSection() {
  return (
    <section
      id="stay"
      className="relative border-t border-white/[0.07] py-12 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-8 px-4 sm:space-y-10 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Rooms at{" "}
              <span className="text-brand-red">Prasadam Residency.</span>
            </h2>
            <p className="font-subtitle max-w-2xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
              Two room types in the same building as our restaurant at Sri
              Venkata Sai Prasadam Residency. The rooms desk is open 24 hours,
              so you can call anytime.
            </p>
          </div>

          <div className="font-subtitle inline-flex items-center gap-2 text-xs text-muted">
            <Clock className="h-3.5 w-3.5 text-brand-green" />
            <span>
              Rooms Desk:{" "}
              <strong className="font-semibold text-white/90">
                Open 24 Hours
              </strong>
            </span>
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="font-subtitle grid grid-cols-1 gap-6 lg:grid-cols-2">
          {ROOMS.map((room) => (
            <article
              key={room.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025]"
            >
              {/* Room Photo */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                <Image
                  src={room.image}
                  alt={room.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              {/* Room Details */}
              <div className="flex flex-1 flex-col justify-between space-y-5 p-4 sm:p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white sm:text-[28px]">
                      {room.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted sm:text-[13px]">
                      {room.tagline}
                    </p>
                  </div>

                  {/* Full Day / Half Day Rates */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-3">
                      <span className="block text-[11px] font-medium text-muted">
                        Full day (24 hours)
                      </span>
                      <span className="mt-0.5 block text-lg font-bold text-white tabular-nums sm:text-xl">
                        {room.fullDayPrice}
                      </span>
                    </div>

                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-3">
                      <span className="block text-[11px] font-medium text-muted">
                        Half day (12 hours)
                      </span>
                      <span className="mt-0.5 block text-lg font-bold text-white tabular-nums sm:text-xl">
                        {room.halfDayPrice}
                      </span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {room.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-white/85 sm:text-xs"
                      >
                        <Check className="h-3 w-3 text-brand-green" />
                        <span>{amenity}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Flexible 24-Hour Check-In Policy + Balanced Action Buttons */}
        <div className="font-subtitle space-y-4">
          <p className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-white/80 sm:text-[13px]">
            <span className="font-semibold text-white">Flexible Stay:</span>{" "}
            Check in at any time. There is no fixed check-in or check-out time.
            Your stay starts when you check in and ends accordingly: a half day
            is 12 hours and a full day is 24 hours.
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={ROOMS_PHONE_HREF}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:border-white/40 hover:bg-white/[0.08] sm:w-auto sm:text-sm"
            >
              <PhoneCall className="h-4 w-4 text-brand-red" />
              <span>Call the rooms desk {ROOMS_PHONE_DISPLAY}</span>
            </a>

            <a
              href={ROOMS_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-opacity hover:opacity-90 sm:w-auto sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp the rooms desk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
