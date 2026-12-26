import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, FileCheck2, ShieldCheck } from "lucide-react";

import { SiteLayout } from "@/components/painting/site-layout";
import { PageHeader } from "@/components/painting/page-header";
import { PhotoImg } from "@/components/painting/photo";
import { SectionHeading } from "@/components/painting/section-heading";
import { FinalCta } from "@/components/painting/final-cta";
import { ctaButton } from "@/components/painting/buttons";
import { GOOGLE_REVIEWS } from "@/config/reviews";
import { PHOTOS } from "@/lib/photos";
import { SERVICE_LIST } from "@/lib/services-data";
import {
  BUSINESS_NAME,
  CONTRACTOR_REGISTRATION,
  FOUNDING_YEAR,
  GOOGLE_RATING,
  GOOGLE_REVIEWS_URL,
  INSURANCE,
  REGISTRATION_LABEL,
} from "@/lib/site-config";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: `About ${BUSINESS_NAME} | Erie, PA`,
      description:
        "Meet Christian Fernandez, owner of Fernandez Painting & Pressure Washing. Established in 2015, insured and locally owned in Erie, PA.",
      path: "/about/",
      image: PHOTOS.about.src,
    }),
  component: AboutPage,
});

// Two customers' words, verbatim from the Google reviews carousel on the homepage.
const QUOTES = GOOGLE_REVIEWS.filter((r) =>
  ["Kristen Lane", "Jaimie Lasky-McFarlin"].includes(r.name),
);

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="About Us"
        title={`About ${BUSINESS_NAME}`}
        description="A locally owned and operated painting and pressure washing business in Erie, PA, run by Christian Fernandez and serving customers since 2015."
        cta={false}
      />

      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div
            data-reveal
            className="overflow-hidden rounded-3xl border border-border shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
          >
            <PhotoImg
              photo={PHOTOS.about}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="Learning the Trades, Then Building a Business in Erie"
            />
            <div
              data-reveal
              className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              <p>
                Christian Fernandez spent years working in the trades under and alongside
                contractors throughout the Pittsburgh area. That is where he built the hands-on
                experience behind the work: how surfaces are prepared, how details are finished and
                how a job should leave a property.
              </p>
              <p>
                He later relocated to Erie, PA, and started his own business. Established in{" "}
                {FOUNDING_YEAR}, Fernandez Painting & Pressure Washing is locally owned and
                operated, serving residential and commercial customers in Erie and the surrounding
                communities.
              </p>
              <p>
                Working in one community for years builds local knowledge: the homes, the weather
                and what it does to paint, decks and exteriors around Erie. That experience, and a
                commitment to quality workmanship, shapes every job, from interior painting and
                drywall repair to pressure washing, deck restoration and staining, and gutter
                cleaning.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow={CONTRACTOR_REGISTRATION ? "Insured & Registered" : "Insured"}
            title="What You Should Know Before You Hire"
            description="The basics, stated plainly, for homeowners and commercial property owners."
          />
          <div
            className={`mt-12 grid gap-6 lg:gap-8 ${
              CONTRACTOR_REGISTRATION ? "md:grid-cols-3" : "md:grid-cols-2 lg:mx-auto lg:max-w-3xl"
            }`}
          >
            {[
              {
                icon: CalendarCheck,
                title: `Serving customers since ${FOUNDING_YEAR}`,
                text: "Established in Erie, with residential and commercial customers across the area.",
              },
              {
                icon: ShieldCheck,
                title: "Insured, with workers' compensation",
                text: `Insured through ${INSURANCE.carrier}, and carrying workers' compensation coverage.`,
              },
              ...(CONTRACTOR_REGISTRATION
                ? [
                    {
                      icon: FileCheck2,
                      title: "Registered in Pennsylvania",
                      text: `${REGISTRATION_LABEL} #${CONTRACTOR_REGISTRATION}.`,
                    },
                  ]
                : []),
            ].map((item) => (
              <div
                key={item.title}
                data-reveal
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm">
                  <item.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Reputation"
            title="What Customers Say About Working With Us"
            description={`${GOOGLE_RATING.rating} stars across ${GOOGLE_RATING.count} Google reviews. Here are two of them, in the customers' own words.`}
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {QUOTES.map((r) => (
              <figure
                key={r.id}
                data-reveal
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
              >
                <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-5 border-t border-border pt-4 text-sm font-semibold text-primary">
                  {r.name}{" "}
                  <span className="font-normal text-muted-foreground">· Google review</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div
            data-reveal
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            {GOOGLE_REVIEWS_URL && (
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaButton({ variant: "solid", size: "md" })}
              >
                Read More Google Reviews
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <a
              href="/#reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
            >
              See all reviews on our homepage
              <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading
            eyebrow="Explore"
            title="See the Work and the Services"
            description="Browse the projects, read about each service, or get in touch about yours."
          />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2">
            {SERVICE_LIST.map((service) => (
              <li key={service.slug} data-reveal>
                <a
                  href={service.path}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4 font-display text-base font-semibold text-primary shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)] transition-colors hover:border-accent/50 hover:text-accent-text"
                >
                  {service.title}
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <p
            data-reveal
            className="mt-8 text-center text-[0.95rem] leading-relaxed text-muted-foreground"
          >
            Want to see finished work? Visit the{" "}
            <a
              href="/portfolio/"
              className="font-semibold text-accent-text underline underline-offset-4"
            >
              project gallery
            </a>
            , or{" "}
            <a
              href="/contact/"
              className="font-semibold text-accent-text underline underline-offset-4"
            >
              contact us
            </a>{" "}
            to discuss your project.
          </p>
        </div>
      </section>

      <FinalCta
        title="Let's Talk About Your Project"
        body="Tell us what you'd like painted, repaired or cleaned. Estimates are free, and we're available 24/7. We'll follow up to discuss the work."
      />
    </SiteLayout>
  );
}
