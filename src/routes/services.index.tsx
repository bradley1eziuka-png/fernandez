import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/painting/site-layout";
import { PageHeader } from "@/components/painting/page-header";
import { Services } from "@/components/painting/services";
import { SectionHeading } from "@/components/painting/section-heading";
import { RichText } from "@/components/painting/rich-text";
import { FinalCta } from "@/components/painting/final-cta";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead({
      title: "Painting & Pressure Washing Services in Erie, PA | Fernandez",
      description:
        "Interior, exterior and commercial painting, drywall repair, texturing, pressure washing, deck restoration and gutter cleaning in Erie, PA. Free estimates.",
      path: "/services/",
    }),
  component: ServicesPage,
});

const GUIDE = [
  "Repainting rooms, ceilings, trim or doors? Start with [interior painting](/services/interior-painting/).",
  "Peeling, faded or dated siding, trim and doors? See [exterior painting](/services/exterior-painting/).",
  "Planning work on your own home, inside and out? The [residential painting](/services/residential-painting/) page is the overview.",
  "Painting an office, storefront or other business property? See [commercial painting](/services/commercial-painting/).",
  "Cracks, holes or damaged walls? [Drywall repair](/services/drywall-repair/) gets the surface ready, and [ceiling and wall texturing](/services/ceiling-wall-texturing/) helps repairs blend in.",
  "Dirty siding, driveways, patios or decks? Look at [pressure washing](/services/pressure-washing/).",
  "A weathered, faded or worn deck? See [deck restoration and staining](/services/deck-restoration-staining/).",
  "Gutters packed with leaves and debris? See [gutter cleaning](/services/gutter-cleaning/).",
];

function ServicesPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Our Services"
        title="Painting & Pressure Washing Services in Erie, PA"
        description="Residential and commercial painting, repair, deck restoration and cleaning from a locally owned, insured contractor serving Erie and the surrounding communities."
      />
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            align="left"
            eyebrow="Where to Start"
            title="Which Service Do You Need?"
            description="Many projects combine several of these, and they can be planned together. These pointers will help you find the right page."
          />
          <ul className="mt-8 space-y-3 text-base leading-relaxed text-muted-foreground">
            {GUIDE.map((line) => (
              <li key={line} data-reveal className="flex gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                <span>
                  <RichText text={line} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Services
        eyebrow="All Services"
        title="Every Service at a Glance"
        description="Choose a service for details on what's included, the surfaces we work on and answers to common questions."
      />
      <FinalCta
        title="Not Sure Which Service Fits?"
        body="Describe what you're seeing, whether peeling paint, damaged walls or a dirty exterior, and we'll help you figure out the right approach and provide a free estimate."
      />
    </SiteLayout>
  );
}
