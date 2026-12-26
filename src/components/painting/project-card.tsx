import { ArrowRight } from "lucide-react";

import type { GalleryPhoto, Project, Stage } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { PhotoImg } from "./photo";

const TONE: Record<Stage["tone"], string> = {
  before: "bg-primary text-primary-foreground",
  progress: "bg-white text-primary ring-1 ring-primary/20",
  after: "bg-accent text-primary",
};

// One verified project: its photos side by side in chronological order, each
// with a visible stage label. Images keep their natural aspect ratio (no
// cropping in CSS) and carry explicit dimensions. On narrow screens the
// stages stack top-to-bottom in the same order.
export function ProjectCard({
  project,
  headingLevel: H = "h3",
  sizes,
  className,
  showService = true,
  equalWidth = false,
}: {
  project: Project;
  headingLevel?: "h2" | "h3" | "h4";
  sizes: string;
  className?: string;
  // false on the service page that the link would point back to.
  showService?: boolean;
  // true: ignore layout="wide" so every card in a grid is the same width.
  equalWidth?: boolean;
}) {
  const count = project.stages.length;
  const wide = project.layout === "wide" && !equalWidth;
  return (
    <article
      data-reveal
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-[0_2px_20px_-12px_rgba(0,0,0,0.12)] sm:p-5",
        wide && "lg:col-span-2 lg:flex-row lg:items-center lg:gap-10 lg:p-6",
        className,
      )}
    >
      <ol
        className={cn(
          "grid list-none gap-3 p-0",
          wide && "lg:w-[560px] lg:max-w-[52%] lg:shrink-0",
          count === 2 && "grid-cols-1 min-[480px]:grid-cols-2",
          count >= 3 && "grid-cols-1 md:grid-cols-3",
        )}
      >
        {project.stages.map((stage, i) => (
          <li key={`${stage.label}-${i}`} className="m-0">
            <figure className="relative m-0 overflow-hidden rounded-xl bg-muted">
              <PhotoImg
                photo={stage.photo}
                alt={stage.alt}
                sizes={sizes}
                className="block h-auto w-full"
              />
              <figcaption
                className={cn(
                  "absolute left-3 top-3 rounded-md px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] shadow-sm",
                  TONE[stage.tone],
                )}
              >
                {stage.label}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>

      <div
        className={cn("mt-5 flex flex-1 flex-col px-1 pb-1", wide && "lg:mt-0 lg:justify-center")}
      >
        <H className="font-display text-lg font-semibold leading-snug tracking-tight text-primary sm:text-xl">
          {project.title}
        </H>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {project.description}
        </p>
        {showService && project.service && (
          <a
            href={project.service.path}
            className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            {project.service.label}
            <ArrowRight className="size-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

// A completed or in-action photo without a before/after partner.
export function PhotoTile({ item, sizes }: { item: GalleryPhoto; sizes: string }) {
  return (
    <figure
      data-reveal
      className="mb-5 break-inside-avoid overflow-hidden rounded-xl border border-border bg-card"
    >
      <PhotoImg photo={item.photo} sizes={sizes} className="block h-auto w-full" />
      <figcaption className="px-4 py-3 text-sm font-medium text-primary">{item.caption}</figcaption>
    </figure>
  );
}
