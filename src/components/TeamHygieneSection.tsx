import Image from "next/image";
import { ChefHat, ShieldCheck, Users } from "lucide-react";

const PILLARS = [
  {
    icon: ChefHat,
    title: "Trained Culinary Team",
    detail:
      "Dedicated South Indian, North Indian, Tandoori & Biryani chefs cooking fresh to order.",
  },
  {
    icon: Users,
    title: "Uniformed Service Crew",
    detail:
      "Courteous, attentive staff ensuring fast highway turnarounds and warm family hospitality.",
  },
  {
    icon: ShieldCheck,
    title: "Spotless Dining & Washrooms",
    detail:
      "Clean air-conditioned family seating, sanitized tables, and well-maintained washrooms.",
  },
] as const;

const SHOWCASE_PHOTOS = [
  {
    src: "/gallery/chef-team.jpg",
    alt: "Sri Venkata Sai Food Plaza culinary chef team in uniform",
  },
  {
    src: "/gallery/service-crew.jpg",
    alt: "Sri Venkata Sai Food Plaza uniformed hospitality staff",
  },
  {
    src: "/gallery/ac-dining-hall.jpg",
    alt: "Clean air-conditioned family dining hall at SVS Food Plaza",
  },
  {
    src: "/gallery/clean-washrooms.jpg",
    alt: "Clean and hygienic washrooms at SVS Food Plaza",
  },
] as const;

export function TeamHygieneSection() {
  return (
    <section
      id="hygiene"
      className="relative border-t border-white/[0.07] py-12 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] space-y-8 px-4 sm:space-y-10 sm:px-10">
        {/* Header */}
        <div className="space-y-2.5">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
            Hygienic Kitchen,{" "}
            <span className="text-brand-red">Dedicated Crew.</span>
          </h2>
          <p className="font-subtitle max-w-2xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
            A clean highway stop matters just as much as great food. From our
            uniformed kitchen and dining team to spotless A/C seating and
            washrooms, every detail is maintained for families.
          </p>
        </div>

        {/* 3 Clean Highlight Cards */}
        <div className="font-subtitle grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4 Pure Sharp Real Photos Grid (No Text Overlays) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SHOWCASE_PHOTOS.map((photo) => (
            <div
              key={photo.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.08] bg-surface"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                quality={95}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
