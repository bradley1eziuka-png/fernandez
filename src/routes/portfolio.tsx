import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { SiteLayout } from "@/components/painting/site-layout";
import { PageHeader } from "@/components/painting/page-header";
import { PhotoTile, ProjectCard } from "@/components/painting/project-card";
import { SectionHeading } from "@/components/painting/section-heading";
import { ctaButton } from "@/components/painting/buttons";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import {
  BEFORE_AFTER_PROJECTS,
  COMPLETED_EXTERIOR,
  COMPLETED_INTERIOR_COMMERCIAL,
  PRESSURE_WASHING_ACTION,
  STAGE_PROJECTS,
} from "@/lib/projects";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/portfolio")({
  head: () =>
    pageHead({
      title: "Erie Painting & Pressure Washing Projects | Fernandez",
      description:
        "Browse before-and-after exterior painting, interior painting and pressure washing projects from Fernandez in Erie, PA. Free estimates.",
      path: "/portfolio/",
    }),
  component: PortfolioPage,
});

const PAIR_SIZES =
  "(min-width: 1152px) 260px, (min-width: 768px) 30vw, (min-width: 480px) 45vw, 90vw";
const TRIPLE_SIZES = "(min-width: 1152px) 340px, (min-width: 768px) 30vw, 90vw";
const TILE_SIZES = "(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw";

function PortfolioPage() {
  const sequences = STAGE_PROJECTS.filter((p) => p.stages.length >= 3);
  const pairs = STAGE_PROJECTS.filter((p) => p.stages.length < 3);
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Gallery"
        title="Painting & Pressure Washing Projects in Erie, PA"
        description="Projects from Fernandez Painting & Pressure Washing. See how exterior painting, interior painting and pressure washing change the look of a home or business."
      />

      {/* ── Section B: Before & After ── */}
      <section id="before-after" className="section-pad scroll-mt-24 bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Before & After"
            title="Before & After Transformations"
            description="Client-provided photos from Fernandez jobs, each linked to the service behind it, showing how a repaint changes the look of a property."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {BEFORE_AFTER_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} sizes={PAIR_SIZES} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Section C: Stage by stage ── */}
      <section id="stage-by-stage" className="section-pad scroll-mt-24 bg-secondary/50">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Process"
            title="The Work, Stage by Stage"
            description="Prep is where a good finish starts. These projects show the masking, wallpaper removal and taping before the finished result."
          />
          <div className="mt-14 space-y-6">
            {sequences.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                headingLevel="h3"
                sizes={TRIPLE_SIZES}
              />
            ))}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {pairs.map((project) => (
                <ProjectCard key={project.id} project={project} sizes={PAIR_SIZES} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Section D: Completed project gallery ── */}
      <section id="completed-projects" className="section-pad scroll-mt-24 bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Gallery"
            title="More of Our Work"
            description="More finished work, organized by service, from painted exteriors to office interiors and pressure washing in action."
          />

          <div className="mt-14 space-y-14">
            <GallerySection
              title="Exterior Painting"
              linkLabel="Exterior painting services"
              href="/services/exterior-painting/"
              items={COMPLETED_EXTERIOR}
            />
            <GallerySection
              title="Interior & Commercial Painting"
              linkLabel="Interior painting services"
              href="/services/interior-painting/"
              items={COMPLETED_INTERIOR_COMMERCIAL}
            />
            <GallerySection
              title="Pressure Washing in Action"
              linkLabel="Pressure washing services"
              href="/services/pressure-washing/"
              items={PRESSURE_WASHING_ACTION}
            />
          </div>
        </div>
      </section>

      {/* ── Section E: Conversion CTA ── */}
      <section className="relative isolate overflow-hidden bg-primary">
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-primary to-navy-soft" />
        <div data-reveal className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24">
          <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Have a Project Like These in Mind?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Tell us what you'd like painted, repaired or cleaned, and we'll follow up to discuss
            your free estimate.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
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
        </div>
      </section>
    </SiteLayout>
  );
}

function GallerySection({
  title,
  href,
  linkLabel,
  items,
}: {
  title: string;
  href: string;
  linkLabel: string;
  items: { photo: (typeof COMPLETED_EXTERIOR)[number]["photo"]; caption: string }[];
}) {
  return (
    <div>
      <div data-reveal className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-primary">{title}</h3>
        <a
          href={href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
        >
          {linkLabel}
          <ArrowRight className="size-3.5" />
        </a>
      </div>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((item) => (
          <PhotoTile key={item.photo.src} item={item} sizes={TILE_SIZES} />
        ))}
      </div>
    </div>
  );
}
