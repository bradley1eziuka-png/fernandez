import { ArrowRight } from "lucide-react";

import { HOME_PROJECTS } from "@/lib/projects";
import { ctaButton } from "./buttons";
import { ProjectCard } from "./project-card";
import { SectionHeading } from "./section-heading";

// Homepage project showcase: the strongest verified before/after
// transformations. The full collection lives on /portfolio/.
export function Gallery() {
  return (
    <section id="our-work" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="Painting Projects, Before and After"
          description="Photos from Fernandez jobs, from peeling siding and faded finishes to dated walls, shown side by side with the finished result."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {HOME_PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              sizes="(min-width: 1152px) 260px, (min-width: 768px) 30vw, (min-width: 480px) 45vw, 90vw"
            />
          ))}
        </div>

        <div data-reveal className="mt-12 text-center">
          <a href="/portfolio/" className={ctaButton({ variant: "solid", size: "lg" })}>
            View Full Gallery
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
