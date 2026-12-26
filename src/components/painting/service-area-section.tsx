import { ArrowRight, MapPin } from "lucide-react";

import { SERVICE_AREA_NAMES } from "@/lib/site-config";
import { ctaButton } from "./buttons";
import { SectionHeading } from "./section-heading";

// Compact homepage service-area block. The full explanation lives on /service-area/
// (no individual city pages by design).
export function ServiceAreaSection() {
  const nearby = SERVICE_AREA_NAMES.filter((n) => n !== "Erie");
  return (
    <section id="service-area" className="section-pad scroll-mt-24 bg-secondary/40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading
          eyebrow="Service Area"
          title="Serving Erie and the Surrounding Communities"
          description={`Based in Erie, Fernandez also takes on projects in nearby communities, including ${nearby.slice(0, -1).join(", ")} and ${nearby[nearby.length - 1]}.`}
        />
        <ul data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {SERVICE_AREA_NAMES.map((name) => (
            <li
              key={name}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary shadow-[0_2px_12px_-8px_rgba(0,0,0,0.14)]"
            >
              <MapPin className="size-4 text-accent-text" aria-hidden />
              {name}
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-10">
          <a href="/service-area/" className={ctaButton({ variant: "solid", size: "md" })}>
            See Our Service Area
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
