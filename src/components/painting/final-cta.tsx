import { ArrowRight, Phone } from "lucide-react";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL, COPY } from "@/lib/site-config";
import { PHOTOS } from "@/lib/photos";
import { ctaButton } from "./buttons";

export function FinalCta({
  title = COPY.finalCta.title,
  body = COPY.finalCta.body,
}: {
  title?: string;
  body?: string;
} = {}) {
  return (
    <section className="relative isolate overflow-hidden bg-primary">
      <div className="absolute inset-0 -z-10">
        <img
          src={PHOTOS.hero.src}
          width={PHOTOS.hero.width}
          height={PHOTOS.hero.height}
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
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">{body}</p>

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
      </div>
    </section>
  );
}
