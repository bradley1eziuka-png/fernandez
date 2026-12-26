import { ArrowRight } from "lucide-react";

import { COPY } from "@/lib/site-config";
import { PHOTOS } from "@/lib/photos";
import { PhotoImg } from "./photo";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

export function Trust() {
  return (
    <section className="section-pad bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div data-reveal className="relative">
          <div className="overflow-hidden rounded-3xl border border-border shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
            <PhotoImg
              photo={PHOTOS.about}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        <div>
          <SectionHeading align="left" eyebrow={COPY.about.eyebrow} title={COPY.about.title} />
          <div
            data-reveal
            className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {COPY.about.body.split("\n\n").map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
          <div data-reveal className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="/#estimate" className={ctaButton({ variant: "solid", size: "md" })}>
              Get a Free Estimate
              <ArrowRight className="size-4" />
            </a>
            <a
              href="/about/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
            >
              More about Christian and the business
              <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
