import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import { SiteLayout } from "@/components/painting/site-layout";
import { PageHeader } from "@/components/painting/page-header";
import { SectionHeading } from "@/components/painting/section-heading";
import { FinalCta } from "@/components/painting/final-cta";
import { SERVICE_AREA_NAMES } from "@/lib/site-config";
import { SERVICE_LIST } from "@/lib/services-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/service-area")({
  head: () =>
    pageHead({
      title: "Painting Services in Erie & Surrounding Areas | Fernandez",
      description:
        "Fernandez Painting & Pressure Washing is based in Erie, PA and serves Millcreek, Fairview, Girard, North East, Edinboro and nearby communities. Free estimates.",
      path: "/service-area/",
    }),
  component: ServiceAreaPage,
});

// Overview only. Individual city pages are intentionally not built (no doorway pages).
function ServiceAreaPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Service Area"
        title="Serving Erie, PA and Surrounding Communities"
        description="Based in Erie and working with homeowners and businesses in the towns around it."
      />
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading
            eyebrow="Where We Work"
            title="Communities We Serve"
            description="Fernandez Painting & Pressure Washing is based in Erie and takes on residential and commercial projects in these communities and nearby."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_AREA_NAMES.map((name) => (
              <li
                key={name}
                data-reveal
                className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 font-display text-base font-semibold text-primary shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
              >
                <MapPin className="size-5 shrink-0 text-accent-text" aria-hidden />
                {name}, PA
              </li>
            ))}
          </ul>
          <p
            data-reveal
            className="mt-8 text-center text-[0.95rem] leading-relaxed text-muted-foreground"
          >
            Don&apos;t see your town? We may still be able to help.{" "}
            <a
              href="/contact/"
              className="font-semibold text-accent-text underline underline-offset-4"
            >
              Call or send a request
            </a>{" "}
            and ask.
          </p>
        </div>
      </section>

      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading
            eyebrow="What We Do"
            title="Services Across the Area"
            description="The same services are available to residential and commercial customers throughout the area. Call to confirm your address."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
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
            See what finished work looks like in our{" "}
            <a
              href="/portfolio/"
              className="font-semibold text-accent-text underline underline-offset-4"
            >
              project gallery
            </a>
            , or learn more{" "}
            <a
              href="/about/"
              className="font-semibold text-accent-text underline underline-offset-4"
            >
              about Christian and the business
            </a>
            .
          </p>
        </div>
      </section>
      <FinalCta
        title="Not Sure We Cover Your Address?"
        body="Call or send a request with your location and what you'd like done. We'll let you know if we can help and talk through your free estimate."
      />
    </SiteLayout>
  );
}
