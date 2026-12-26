import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, Star } from "lucide-react";

import { GOOGLE_REVIEWS, type GoogleReview } from "@/config/reviews";
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { ctaButton } from "./buttons";
import { SectionHeading } from "./section-heading";

const AUTOPLAY_MS = 5000;
const STAR = "#FBBC04";
// Muted Google-style avatar backgrounds; all pass 4.5:1 with white initials.
const AVATARS = ["#1967D2", "#188038", "#B06000", "#7627BB", "#C5221F", "#00796B", "#5F6368"];

function initials(name: string) {
  const parts = name.replace(/\./g, "").split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

export function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}

function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-[18px]" fill={STAR} stroke="none" />
      ))}
    </span>
  );
}

function ReviewCard({ review, index }: { review: GoogleReview; index: number }) {
  return (
    <figure className="m-0 flex h-full flex-col rounded-2xl border border-[#dadce0] bg-white p-5 shadow-[0_1px_3px_rgba(60,64,67,0.15),0_4px_14px_-6px_rgba(60,64,67,0.18)]">
      <figcaption className="flex items-center gap-3">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-[0.95rem] font-semibold text-white"
          style={{ backgroundColor: AVATARS[index % AVATARS.length] }}
          aria-hidden
        >
          {initials(review.name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.95rem] font-bold text-[#202124]">
            {review.name}
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-xs text-[#5f6368]">
            <GoogleG className="size-3.5" />
            Google review
          </span>
        </span>
      </figcaption>
      <div className="mt-2.5 flex items-center gap-2">
        <Stars />
        <span className="sr-only">{review.rating} out of 5 stars</span>
      </div>
      <blockquote className="m-0 mt-2 flex-1 text-[0.95rem] leading-[1.5] text-[#202124]">
        {review.excerpt ? `${review.excerpt} …` : review.text}
      </blockquote>
    </figure>
  );
}

// Google-style review carousel (embla-carousel-react, already a dependency).
// All slides are in the server-rendered HTML. 3 / 2 / 1 cards per view at
// lg / md / base. Autoplay ~6s; paused by hover, focus, any user interaction
// or the pause button; off entirely under prefers-reduced-motion.
export function GoogleReviews() {
  const [viewportRef, api] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });
  const [snaps, setSnaps] = useState(0);
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const hold = useRef(false); // hover or keyboard focus inside the carousel
  const reducedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      reducedRef.current = mq.matches;
      setReduced(mq.matches);
      if (mq.matches) setPlaying(false);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setSnaps(api.scrollSnapList().length);
      setSelected(api.selectedScrollSnap());
    };
    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);

  useEffect(() => {
    if (!api || !playing || reduced) return;
    const id = window.setInterval(() => {
      if (hold.current || document.hidden) return;
      if (api.canScrollNext()) api.scrollNext();
      else api.scrollTo(0);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [api, playing, reduced]);

  const stop = useCallback(() => setPlaying(false), []);
  const prev = () => {
    stop();
    api?.scrollPrev(reducedRef.current);
  };
  const next = () => {
    stop();
    api?.scrollNext(reducedRef.current);
  };
  const goTo = (i: number) => {
    stop();
    api?.scrollTo(i, reducedRef.current);
  };

  const arrow =
    "inline-flex size-11 items-center justify-center rounded-full border border-[#dadce0] bg-white text-primary shadow-sm transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="section-pad scroll-mt-24 bg-secondary/50"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="CUSTOMER REVIEWS"
          title="Trusted by Homeowners & Businesses Across Erie"
          description={`Rated ${GOOGLE_RATING.rating} stars from ${GOOGLE_RATING.count} Google reviews. Read what customers say about the prep work, the finished results and working with Christian and his team.`}
          headingId="reviews-heading"
        />

        {GOOGLE_RATING.rating && (
          <div data-reveal className="mt-8 flex items-center justify-center gap-3 text-primary">
            <span className="sr-only">
              Rated {GOOGLE_RATING.rating} out of 5 stars based on {GOOGLE_RATING.count} Google
              reviews
            </span>
            <span
              aria-hidden
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1"
            >
              <GoogleG className="size-7" />
              <span className="font-display text-2xl font-bold">{GOOGLE_RATING.rating}</span>
              <Stars />
              <span className="text-sm font-medium text-muted-foreground">
                {GOOGLE_RATING.count} Google reviews
              </span>
            </span>
          </div>
        )}

        <div
          data-reveal
          className="mt-10"
          role="region"
          aria-roledescription="carousel"
          aria-label="Google reviews"
          onMouseEnter={() => (hold.current = true)}
          onMouseLeave={() => (hold.current = false)}
          onFocus={() => (hold.current = true)}
          onBlur={() => (hold.current = false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              prev();
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              next();
            }
          }}
        >
          <div
            ref={viewportRef}
            tabIndex={0}
            onPointerDown={stop}
            className="overflow-hidden rounded-2xl p-1 -m-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div
              className="-ml-5 flex touch-pan-y"
              aria-live={playing && !reduced ? "off" : "polite"}
            >
              {GOOGLE_REVIEWS.map((review, i) => (
                <div
                  key={review.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${GOOGLE_REVIEWS.length}`}
                  className="min-w-0 shrink-0 grow-0 basis-full py-2 pl-5 md:basis-1/2 lg:basis-1/3"
                >
                  <ReviewCard review={review} index={i} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex min-h-11 flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <button type="button" onClick={prev} className={arrow} aria-label="Previous reviews">
              <ChevronLeft className="size-5" />
            </button>
            <div
              className="order-last flex basis-full flex-wrap items-center justify-center gap-0.5 sm:order-none sm:basis-auto sm:gap-1"
              role="group"
              aria-label="Choose reviews"
            >
              {Array.from({ length: snaps }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to reviews group ${i + 1} of ${snaps}`}
                  aria-current={i === selected ? "true" : undefined}
                  className="flex size-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className={cn(
                      "block h-2.5 rounded-full transition-all",
                      i === selected ? "w-6 bg-primary" : "w-2.5 bg-primary/25",
                    )}
                  />
                </button>
              ))}
            </div>
            <button type="button" onClick={next} className={arrow} aria-label="Next reviews">
              <ChevronRight className="size-5" />
            </button>
            {!reduced && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className={arrow}
                aria-label={
                  playing ? "Pause automatic review rotation" : "Play automatic review rotation"
                }
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
            )}
          </div>
        </div>

        <div data-reveal className="mt-8 text-center">
          {GOOGLE_REVIEWS_URL && (
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaButton({ variant: "solid", size: "lg" })}
            >
              Read More Google Reviews
              <ExternalLink className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
