import { ArrowRight, Check, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { PHOTOS } from "@/lib/photos";
import { PhotoImg } from "./photo";
import { RichText } from "./rich-text";
import { SERVICES, type ServiceConfig } from "@/lib/services-data";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";
import { ProjectCard } from "./project-card";

// Generates a complete service page from a single ServiceConfig so all five
// service pages share one cohesive layout, voice, and visual system.
export function ServicePage({ service }: { service: ServiceConfig }) {
  const hasGallery = service.gallery.length > 0;
  const hasProjects = Boolean(service.projects && service.projects.items.length > 0);
  const introPhoto = service.introPhoto ?? (service.gallery[1] ?? service.gallery[0])?.photo;

  // Section backgrounds. The original pages keep their approved pattern. Pages with
  // "benefits" cards have more sections, so their backgrounds simply alternate.
  const SEC = "bg-secondary/40";
  const BG = "bg-background";
  let prepBg = BG;
  let galleryBg = SEC;
  let relatedBg = hasGallery ? BG : SEC;
  let faqBg = BG;
  if (service.benefits) {
    const order = [
      "needs",
      "benefits",
      "prep",
      ...(hasGallery || hasProjects ? ["gallery"] : []),
      "related",
      "faq",
    ];
    const bgAt = (name: string) => (order.indexOf(name) % 2 === 0 ? SEC : BG);
    prepBg = bgAt("prep");
    galleryBg = bgAt("gallery");
    relatedBg = bgAt("related");
    faqBg = bgAt("faq");
  }

  return (
    <>
      {/* ── Service hero ─────────────────────────────────────────────── */}
      <section id="top" className="relative isolate flex min-h-[68vh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {service.photo ? (
            <PhotoImg
              photo={service.photo}
              priority
              sizes="100vw"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-linear-to-br from-primary to-navy-soft" />
          )}
          <div className="absolute inset-0 bg-linear-to-b from-primary/88 via-primary/78 to-primary/68" />
          <div className="absolute inset-0 bg-linear-to-r from-primary/80 via-primary/50 to-primary/35" />
        </div>

        <div className="mx-auto w-full max-w-4xl px-6 py-32 text-center sm:py-36 lg:py-40">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {service.eyebrow}
          </p>
          <h1 className="font-display text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {service.h1}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {service.shortDescription}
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

      {/* ── Intro ────────────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div
          className={
            introPhoto
              ? "mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16"
              : "mx-auto max-w-3xl px-6"
          }
        >
          <div>
            <SectionHeading align="left" eyebrow="The Service" title={service.intro.title} />
            <div
              data-reveal
              className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {service.intro.paragraphs.map((p) => (
                <p key={p}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
            <div data-reveal className="mt-8">
              <a href="/#estimate" className={ctaButton({ variant: "solid", size: "md" })}>
                Get a Free Estimate
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
          {introPhoto && (
            <div
              data-reveal
              className="overflow-hidden rounded-3xl border border-border shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
            >
              <PhotoImg
                photo={introPhoto}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* ── Needs ────────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Is This You?" title={service.needs.title} />
          <div
            className={`mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8 ${
              service.needs.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4 lg:gap-6"
            }`}
          >
            {service.needs.items.map((item) => (
              <div
                key={item.title}
                data-reveal
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm">
                  <Check className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits (optional) ──────────────────────────────────────── */}
      {service.benefits && (
        <section className="section-pad bg-background">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading eyebrow="Why It Matters" title={service.benefits.title} />
            <div className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
              {service.benefits.items.map((item) => (
                <div
                  key={item.title}
                  data-reveal
                  className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_45px_-22px_rgba(0,0,0,0.25)]"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm">
                    <Check className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Preparation & surfaces ───────────────────────────────────── */}
      <section className={`section-pad ${prepBg}`}>
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <SectionHeading align="left" eyebrow="Prep & Finish" title={service.prep.title} />
            <div
              data-reveal
              className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {service.prep.paragraphs.map((p) => (
                <p key={p}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </div>
          <div
            data-reveal
            className="self-start rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
          >
            <h2 className="font-display text-xl font-semibold tracking-tight text-primary">
              {service.surfaces.title}
            </h2>
            <ul className="mt-5 space-y-3">
              {service.surfaces.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] text-foreground/85">
                  <Check className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Gallery (only when authentic photos exist for this service) ── */}
      {hasGallery && (
        <section className={`section-pad ${galleryBg}`}>
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Gallery"
              title={`${service.title} Projects`}
              description="Photos from Fernandez Painting & Pressure Washing projects."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
              {service.gallery.map((item) => (
                <figure
                  key={item.photo.src}
                  data-reveal
                  className="group relative overflow-hidden rounded-2xl border border-border shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]"
                >
                  <PhotoImg
                    photo={item.photo}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/70 via-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <span className="h-px w-6 bg-accent" />
                    <span className="text-sm font-semibold tracking-wide">{item.label}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-10 text-center">
              <a
                href="/portfolio/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
              >
                See before-and-after projects in the full gallery
                <ArrowRight className="size-3.5" />
              </a>
            </p>
          </div>
        </section>
      )}

      {/* ── Before & after projects (optional) ───────────────────────── */}
      {hasProjects && service.projects && (
        <section className={`section-pad ${galleryBg}`}>
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Before & After"
              title={service.projects.title}
              description={service.projects.description}
            />
            <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
              {service.projects.items.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  equalWidth
                  headingLevel="h3"
                  sizes="(min-width: 1024px) 28rem, (min-width: 480px) 45vw, 100vw"
                  showService={false}
                />
              ))}
            </div>
            <p className="mt-10 text-center">
              <a
                href="/portfolio/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
              >
                See more before-and-after projects in the full gallery
                <ArrowRight className="size-3.5" />
              </a>
            </p>
          </div>
        </section>
      )}

      {/* ── Related services ─────────────────────────────────────────── */}
      <section className={`section-pad ${relatedBg}`}>
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Related Services" title={service.related.title} />
          <ul className="mt-12 grid gap-6 sm:grid-cols-3">
            {service.related.items.map((item) => {
              const target = SERVICES[item.key];
              return (
                <li key={item.key} data-reveal>
                  <a
                    href={target.path}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
                  >
                    <span className="font-display text-lg font-semibold tracking-tight text-primary">
                      {target.title}
                    </span>
                    <span className="mt-2 flex-1 text-[0.9rem] leading-relaxed text-muted-foreground">
                      {item.blurb}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text transition-all group-hover:gap-2.5">
                      Learn more
                      <ArrowRight className="size-4" />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className={`section-pad ${faqBg}`}>
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Questions & Answers"
            title={`${service.title} Questions`}
            description="Answers to common questions before you request a free estimate."
          />
          <Accordion type="single" collapsible className="mt-12 space-y-4">
            {service.faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`item-${i}`}
                data-reveal
                className="rounded-xl border border-border bg-card px-6 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-semibold tracking-tight text-primary hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground">
                  <RichText text={faq.a} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section
        id="estimate-cta"
        className="relative isolate scroll-mt-24 overflow-hidden bg-primary"
      >
        <div className="absolute inset-0 -z-10">
          <img
            src={(service.photo ?? PHOTOS.hero).src}
            width={(service.photo ?? PHOTOS.hero).width}
            height={(service.photo ?? PHOTOS.hero).height}
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/90 to-primary/75" />
        </div>
        <div data-reveal className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24 lg:py-28">
          <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {service.cta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            {service.cta.body}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/#estimate" className={ctaButton({ variant: "gold", size: "lg" })}>
              Request Your Free Estimate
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
          <p className="mt-8 text-sm font-medium text-white/60">
            Serving Erie, Millcreek, Fairview, Girard and nearby communities.{" "}
            <a
              href="/service-area/"
              className="font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              See our service area
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
