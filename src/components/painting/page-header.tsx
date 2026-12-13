import { ArrowRight, Phone } from "lucide-react";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { ctaButton } from "./buttons";

// Compact page banner (same look as the service-page hero, without a photo)
// used by the secondary pages. Renders the page's single <h1>.
export function PageHeader({
  eyebrow,
  title,
  description,
  cta = true,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  cta?: boolean;
}) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-primary">
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-primary to-navy-soft" />
      <div className="mx-auto w-full max-w-4xl px-6 pb-20 pt-36 text-center sm:pb-24 sm:pt-40">
        <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {eyebrow}
        </p>
        <h1 className="font-display text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {description}
          </p>
        )}
        {cta && (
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
              {BUSINESS_PHONE}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
