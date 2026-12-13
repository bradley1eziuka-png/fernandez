import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { SiteLayout } from "@/components/painting/site-layout";
import { PageHeader } from "@/components/painting/page-header";
import { EstimateFormCard } from "@/components/painting/estimate-form";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  LOCATION_LABEL,
  SERVICE_AREA_NAMES,
} from "@/lib/site-config";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Free Painting Estimates in Erie, PA | Contact Fernandez Painting",
      description:
        "Request a free painting estimate in Erie, PA. Call (814) 812-1759, available 24/7, or send a request to Fernandez Painting & Pressure Washing.",
      path: "/contact/",
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Contact"
        title="Request a Free Painting Estimate in Erie, PA"
        description="Estimates are free. Call, email or send a request to Fernandez Painting & Pressure Washing, available 24/7. Tell us about your project and we'll follow up to talk through the details."
        cta={false}
      />
      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-primary">
              Call, email or send a request
            </h2>
            <ul className="mt-6 space-y-4 text-base text-muted-foreground">
              <li className="flex items-center gap-3">
                <Phone className="size-5 text-accent-text" aria-hidden />
                <a
                  href={BUSINESS_PHONE_TEL}
                  className="font-semibold text-primary hover:text-accent-text"
                >
                  {BUSINESS_PHONE}
                </a>
              </li>
              {BUSINESS_EMAIL && (
                <li className="flex items-center gap-3">
                  <Mail className="size-5 text-accent-text" aria-hidden />
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="font-semibold text-primary hover:text-accent-text"
                  >
                    {BUSINESS_EMAIL}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden />
                <span>
                  Based in {LOCATION_LABEL}. Serving {SERVICE_AREA_NAMES.join(", ")}, PA. See our{" "}
                  <a
                    href="/service-area/"
                    className="font-semibold text-accent-text underline underline-offset-4"
                  >
                    service area
                  </a>
                  .
                </span>
              </li>
            </ul>

            <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight text-primary">
              What to include in your request
            </h2>
            <ul className="mt-5 space-y-3 text-base leading-relaxed text-muted-foreground">
              {[
                "What you'd like done: painting, drywall repair, texturing, pressure washing, deck restoration and staining, or gutter cleaning",
                "Whether the work is inside, outside or both",
                "Whether it's a home or a business, and which town",
                "Anything you've noticed, such as peeling paint, cracks or stains",
                "Your timing, if you have one in mind",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[0.95rem] leading-relaxed text-muted-foreground">
              Not sure what you need? Browse our{" "}
              <a
                href="/services/"
                className="font-semibold text-accent-text underline underline-offset-4"
              >
                painting and pressure washing services
              </a>{" "}
              or see recent work in the{" "}
              <a
                href="/portfolio/"
                className="font-semibold text-accent-text underline underline-offset-4"
              >
                project gallery
              </a>
              .
            </p>
          </div>
          <EstimateFormCard id="estimate" />
        </div>
      </section>
    </SiteLayout>
  );
}
