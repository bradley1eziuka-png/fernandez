import { ArrowRight, Phone, Star } from "lucide-react";

import {
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  COPY,
  FOUNDING_YEAR,
  FREE_ESTIMATES,
  GOOGLE_RATING,
  INSURANCE,
} from "@/lib/site-config";
import { PHOTOS } from "@/lib/photos";
import { PhotoImg } from "./photo";
import { ctaButton } from "./buttons";
import { EstimateFormCard } from "./estimate-form";

// One quiet line under the rating: the strongest confirmed trust signals, not all of them.
const HERO_TRUST = [
  FREE_ESTIMATES && "Free estimates",
  INSURANCE.insured && "Insured",
  FOUNDING_YEAR && `Serving Erie since ${FOUNDING_YEAR}`,
]
  .filter(Boolean)
  .join(" · ");

// Two-column hero: business name + tagline + description + CTAs on the left,
// premium estimate form card on the right. Stacks vertically on mobile in
// the order: headline/description → CTAs → form.
export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[92vh] items-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <PhotoImg
          photo={PHOTOS.hero}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-[38%_55%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary/72 via-primary/52 to-primary/42" />
        <div className="absolute inset-0 bg-linear-to-r from-primary/80 via-primary/40 to-primary/10" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 py-28 sm:py-32 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          {/* Left column ~55% */}
          <div className="max-w-xl">
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {COPY.hero.eyebrow}
            </p>

            <h1 className="font-display text-balance text-[2.25rem] font-extrabold leading-[1.08] tracking-tight text-white [word-break:break-word] min-[400px]:text-[2.6rem] sm:text-5xl lg:text-[3.25rem]">
              {COPY.hero.headline}
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
              {COPY.hero.subheadline}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
                Get a Free Estimate
                <ArrowRight className="size-4" />
              </a>
              <a
                href={BUSINESS_PHONE_TEL}
                className={ctaButton({ variant: "outlineLight", size: "lg" })}
              >
                <Phone className="size-4" />
                Call {BUSINESS_PHONE}
              </a>
            </div>

            {GOOGLE_RATING.rating && (
              <p className="mt-7 flex items-center gap-2 text-sm font-semibold text-white">
                <Star className="size-4 fill-accent text-accent" aria-hidden />
                <span>
                  {GOOGLE_RATING.rating} Stars · {GOOGLE_RATING.count} Google Reviews
                </span>
              </p>
            )}
            {HERO_TRUST && <p className="mt-2 text-sm font-medium text-white/80">{HERO_TRUST}</p>}
          </div>

          {/* Right column ~40% — premium estimate form card */}
          <div className="lg:pl-4">
            <EstimateFormCard id="estimate" />
          </div>
        </div>
      </div>
    </section>
  );
}
