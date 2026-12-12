import { Building2, HardHat, MapPin, Sparkles, Star } from "lucide-react";

import { SectionHeading } from "./section-heading";

// Verbatim fragment of a Google review (William McCarthy); see src/config/reviews.ts.
const EVIDENCE =
  "They do impeccable work, the detail and the prep work is so evident once the painting has been completed.";

const REASONS = [
  {
    icon: Star,
    title: "Highly Rated by Local Customers",
    description:
      "Past customers describe the work as professional, thorough and detailed in their Google reviews.",
  },
  {
    icon: HardHat,
    title: "Hands-On Trade Experience",
    description:
      "Years working in the trades alongside other contractors in the Pittsburgh area, before Christian started this business in Erie.",
  },
  {
    icon: Sparkles,
    title: "Careful Preparation",
    description:
      "Surfaces are prepped, repaired where needed and masked before paint goes on, because the finish depends on what happens first.",
  },
  {
    icon: MapPin,
    title: "Locally Owned & Operated",
    description:
      "Run by the owner and based in Erie, PA. When you call, you're talking to a local contractor.",
  },
  {
    icon: Building2,
    title: "Residential & Commercial",
    description:
      "Homes, offices and storefronts, inside and out, from a single room to a full exterior or a commercial space.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad scroll-mt-24 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Erie Homeowners & Businesses Choose Fernandez"
          description="What customers notice, and what to expect when you hire a local painting and pressure washing contractor."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className={`group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)] ${
                  i < 3
                    ? "lg:col-span-2"
                    : i === 3
                      ? "lg:col-span-3"
                      : "sm:col-span-2 lg:col-span-3"
                }`}
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm transition-colors group-hover:bg-accent group-hover:text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        <figure className="mx-auto mt-12 max-w-3xl text-center">
          <blockquote className="font-display text-xl font-medium leading-snug tracking-tight text-primary sm:text-2xl">
            “{EVIDENCE}”
          </blockquote>
          <figcaption className="mt-4 text-sm text-muted-foreground">
            William McCarthy · Google review
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
