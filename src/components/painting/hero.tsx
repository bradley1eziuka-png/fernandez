import { ArrowRight, Phone, Star } from "lucide-react";

import {
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  COPY,
  FOUNDING_YEAR,
  FREE_ESTIMATES,
  GOOGLE_RATING,
  GOOGLE_REVIEWS_URL,
  INSURANCE,
} from "@/lib/site-config";
import { PHOTOS } from "@/lib/photos";
import { PhotoImg } from "./photo";
import { ctaButton } from "./buttons";
import { EstimateFormCard } from "./estimate-form";
import { GoogleG } from "./google-reviews";

// One quiet line under the CTAs: the strongest confirmed trust signals, not all of them.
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
    <section
      id="top"
      className="relative isolate flex min-h-[92vh] items-center lg:min-h-svh overflow-hidden"
    >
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

      <div className="mx-auto w-full max-w-7xl px-6 py-28 sm:py-32 lg:pt-24 lg:pb-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          {/* Left column ~55% */}
          <div className="max-w-xl">
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {COPY.hero.eyebrow}
            </p>

            {GOOGLE_RATING.rating && (
              <a
                href={GOOGLE_REVIEWS_URL || undefined}
                target="_blank"
                rel="noopener"
                aria-label={`Rated ${GOOGLE_RATING.rating} out of 5 stars from ${GOOGLE_RATING.count} Google reviews (opens in a new tab)`}
                className="mb-5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/25 bg-white/10 py-1.5 pr-3 pl-1.5 min-[360px]:gap-2 min-[360px]:pr-4 text-white backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white">
                  <GoogleG className="size-4" />
                </span>
                <span className="flex shrink-0 items-center gap-0.5" aria-hidden>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="size-3 min-[360px]:size-3.5"
                      fill="#FBBC04"
                      stroke="none"
                    />
                  ))}
                </span>
                <span className="whitespace-nowrap text-[11px] font-semibold min-[360px]:text-xs min-[400px]:text-sm">
                  {GOOGLE_RATING.rating} on Google · {GOOGLE_RATING.count} Reviews
                </span>
              </a>
            )}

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

            {HERO_TRUST && <p className="mt-7 text-sm font-medium text-white/80">{HERO_TRUST}</p>}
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
