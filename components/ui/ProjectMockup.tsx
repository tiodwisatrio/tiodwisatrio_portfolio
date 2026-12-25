import Image from "next/image";

type MockupImages = {
  desktop: string;
  tablet: string;
  phone: string;
};

const projectMockups: Record<string, MockupImages> = {
  "stiego-fashion-store": {
    desktop: "/mockup-stiego.webp",
    tablet: "/mockup-stiego-tablet.webp",
    phone: "/mockup-stiego-phone.webp",
  },
  "sektor21-roastery-coffee": {
    desktop: "/mockup-sektor21.webp",
    tablet: "/mockup-sektor21-tablet.webp",
    phone: "/mockup-sektor21-phone.webp",
  },
  "youtravel-tour-booking": {
    desktop: "/mockup-youtravel.webp",
    tablet: "/mockup-youtravel-tablet.webp",
    phone: "/mockup-youtravel-phone.webp",
  },
  "elysian-hotel-booking": {
    desktop: "/mockup-elysian.webp",
    tablet: "/mockup-elysian-tablet.webp",
    phone: "/mockup-elysian-phone.webp",
  },
  "smoothic-aesthetic-clinic": {
    desktop: "/mockup-smoothic.webp",
    tablet: "/mockup-smoothic-tablet.webp",
    phone: "/mockup-smoothic-phone.webp",
  },
  "jtrental-vehicle-rental": {
    desktop: "/mockup-jtrental.webp",
    tablet: "/mockup-jtrental-tablet.webp",
    phone: "/mockup-jtrental-phone.webp",
  },
  "mebelshop-furniture": {
    desktop: "/mockup-mebelshop.webp",
    tablet: "/mockup-mebelshop-tablet.webp",
    phone: "/mockup-mebelshop-phone.webp",
  },
  "hoobank-financial-services": {
    desktop: "/mockup-hoobank.webp",
    tablet: "/mockup-hoobank-tablet.webp",
    phone: "/mockup-hoobank-phone.webp",
  },
};

const frameSizes = {
  card: { desktop: "400px", laptop: "400px", tablet: "160px", phone: "120px" },
  detail: { desktop: "800px", laptop: "650px", tablet: "400px", phone: "200px" },
};

type ProjectMockupProps = {
  slug: string;
  title: string;
  fallback: string;
  variant?: "card" | "detail";
  className?: string;
};

export const ProjectMockup = ({
  slug,
  title,
  fallback,
  variant = "card",
  className,
}: ProjectMockupProps) => {
  const shots = projectMockups[slug] ?? {
    desktop: fallback,
    tablet: fallback,
    phone: fallback,
  };
  const sizes = frameSizes[variant];

  return (
    <div
      className={`project-mockup relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#eef1f7] via-[#e3e7f0] to-[#cdd4e0] ring-1 ring-black/5 transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transform-none ${className ?? ""}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/10 to-transparent"
      />

      {/* Monitor */}
      <div className="absolute left-1/2 top-[4%] z-10 w-[52%] -translate-x-1/2">
        <div className="relative rounded-lg border-[3px] border-[#d8dde7] bg-[#e9ecf3] p-[3px] shadow-[0_18px_40px_-16px_rgba(15,23,42,0.55)]">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[3px] h-1 w-1 -translate-x-1/2 rounded-full bg-slate-400"
          />
          <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-white">
            <Image
              src={shots.desktop}
              alt={`Tampilan website ${title} di monitor`}
              fill
              sizes={sizes.desktop}
              className="object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="mx-auto aspect-[7/1] w-[14%] bg-gradient-to-b from-[#c3cad8] to-[#aeb7c8]"
        />
        <div
          aria-hidden="true"
          className="mx-auto aspect-[10/1] w-[32%] rounded-full bg-gradient-to-b from-[#b9c1d0] to-[#98a2b5] shadow-md"
        />
      </div>

      {/* Laptop */}
      <div className="absolute bottom-[7%] left-[3%] z-20 w-[41%]">
        <div className="overflow-hidden rounded-t-md border-[3px] border-b-0 border-[#0b1120] bg-[#0e1526] p-[3px] shadow-[0_14px_30px_-12px_rgba(15,23,42,0.55)]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-white">
            <Image
              src={shots.desktop}
              alt={`Tampilan website ${title} di laptop`}
              fill
              sizes={sizes.laptop}
              className="object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative -mx-[5%] h-[7px] rounded-b-lg bg-gradient-to-b from-[#e2e8f0] via-[#b8c0ce] to-[#8f98a8] shadow-md sm:h-[9px]"
        >
          <span className="absolute left-1/2 top-0 h-[2px] w-[12%] -translate-x-1/2 rounded-b-sm bg-black/25" />
        </div>
      </div>

      {/* Tablet */}
      <div className="absolute bottom-[6%] right-[11%] z-20 w-[22%]">
        <div className="rounded-[10px] border-[3px] border-[#0b1120] bg-[#0e1526] p-[3px] shadow-[0_14px_30px_-12px_rgba(15,23,42,0.55)]">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-white">
            <Image
              src={shots.tablet}
              alt={`Tampilan website ${title} di tablet`}
              fill
              sizes={sizes.tablet}
              className="object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Phone */}
      <div className="absolute bottom-[5%] right-[3%] z-30 w-[12.5%]">
        <div className="relative rounded-[12px] border-[3px] border-[#0b1120] bg-[#0e1526] p-[3px] shadow-[0_14px_30px_-12px_rgba(15,23,42,0.55)]">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[4px] z-10 h-[4px] w-[30%] -translate-x-1/2 rounded-full bg-black/80"
          />
          <div className="relative aspect-[9/19] overflow-hidden rounded-[8px] bg-white">
            <Image
              src={shots.phone}
              alt={`Tampilan website ${title} di ponsel`}
              fill
              sizes={sizes.phone}
              className="object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
