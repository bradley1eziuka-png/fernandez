import {
  ArrowRight,
  Building2,
  Droplets,
  Hammer,
  House,
  CloudRain,
  Layers,
  PaintRoller,
  Paintbrush,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { SERVICE_LIST, type ServiceConfig } from "@/lib/services-data";
import { cn } from "@/lib/utils";
import { PhotoImg } from "./photo";
import { SectionHeading } from "./section-heading";

const ICONS: Record<ServiceConfig["key"], LucideIcon> = {
  interior: PaintRoller,
  exterior: Paintbrush,
  residential: House,
  commercial: Building2,
  pressureWashing: Droplets,
  drywallRepair: Hammer,
  ceilingTexturing: Layers,
  deckRestoration: Paintbrush,
  gutterCleaning: CloudRain,
};

// Homepage services grid. The first three enabled services (the client's
// priority services) get the large cards; the rest follow in a second row.
// A service without an authentic photo shows a branded icon panel instead of
// an unrelated image.
// Deck restoration & staining and gutter cleaning are secondary services: they get a slim
// "also available" row so the three priority services stay the focus.
const ALSO_KEYS: ServiceConfig["key"][] = ["deckRestoration", "gutterCleaning"];
const ALSO = SERVICE_LIST.filter((s) => ALSO_KEYS.includes(s.key));
const PRIORITY = SERVICE_LIST.filter((s) => !ALSO_KEYS.includes(s.key)).slice(0, 3);
const MORE = SERVICE_LIST.filter((s) => !ALSO_KEYS.includes(s.key)).slice(3);

function AlsoCard({ service }: { service: ServiceConfig }) {
  const Icon = ICONS[service.key];
  return (
    <a
      href={service.path}
      data-reveal
      className="group flex overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_20px_-12px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.3)]"
    >
      <div className="relative w-28 shrink-0 overflow-hidden sm:w-40">
        {service.photo ? (
          <PhotoImg
            photo={service.photo}
            sizes="160px"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full min-h-28 w-full items-center justify-center bg-linear-to-br from-primary to-navy-soft"
            aria-hidden
          >
            <Icon className="size-10 text-accent" strokeWidth={1.5} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold tracking-tight text-primary">
          {service.title}
        </h3>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-muted-foreground">
          {service.cardDescription}
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text transition-all group-hover:gap-2.5">
          Explore {service.title}
          <ArrowRight className="size-4" />
        </span>
      </div>
    </a>
  );
}

function ServiceCard({ service, compact = false }: { service: ServiceConfig; compact?: boolean }) {
  const Icon = ICONS[service.key];
  return (
    <article
      data-reveal
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_20px_-12px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.3)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {service.photo ? (
          <>
            <PhotoImg
              photo={service.photo}
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </>
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-linear-to-br from-primary to-navy-soft"
            aria-hidden
          >
            <Icon className="size-14 text-accent" strokeWidth={1.5} />
          </div>
        )}
      </div>
      <div className={cn("flex flex-1 flex-col", compact ? "p-6" : "p-7")}>
        <h3 className="font-display text-xl font-semibold tracking-tight text-primary">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
          {service.cardDescription}
        </p>
        <a
          href={service.path}
          className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent-text transition-all hover:gap-2.5"
        >
          Explore {service.title}
          <ArrowRight className="size-4" />
        </a>
      </div>
    </article>
  );
}

export function Services({
  eyebrow = "What We Do",
  title = "Painting & Pressure Washing Services in Erie, PA",
  description = "From a single repainted room to a full exterior wash, find the service that fits your project and see what's included.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
} = {}) {
  return (
    <section id="services" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PRIORITY.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        {MORE.length > 0 && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-6">
            {MORE.map((service) => (
              <ServiceCard key={service.slug} service={service} compact />
            ))}
          </div>
        )}
        {ALSO.length > 0 && (
          <div className="mt-10">
            <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Also Available
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
              {ALSO.map((service) => (
                <AlsoCard key={service.slug} service={service} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
