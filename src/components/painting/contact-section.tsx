import { Phone } from "lucide-react";

import { BUSINESS_EMAIL, BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { SectionHeading } from "./section-heading";

// The homepage "Contact" section — a confident call-to-call block that points
// to the estimate form in the hero. The form itself lives in the hero so the
// page never shows two identical forms.
export function ContactSection() {
  return (
    <section id="contact" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch for Your Free Estimate"
          description="Use the form at the top of the page, call, or send an email. However you reach out, we'll be in touch about your project."
        />

        <div
          data-reveal
          className="mx-auto mt-10 max-w-lg rounded-2xl border border-border bg-secondary/50 p-8 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
        >
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Prefer to call?
          </p>
          <a
            href={BUSINESS_PHONE_TEL}
            className="mt-3 flex items-center justify-center gap-3 font-display text-3xl font-semibold tracking-tight text-primary transition-colors hover:text-accent-text"
          >
            <Phone className="size-7 text-accent-text" />
            {BUSINESS_PHONE}
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Available 24/7. Call and tell us about the rooms, surfaces or property you have in mind.
          </p>
        </div>

        <p data-reveal className="mt-6 text-sm text-muted-foreground">
          Prefer email?{" "}
          <a
            href={`mailto:${BUSINESS_EMAIL}`}
            className="font-semibold text-accent-text underline underline-offset-4"
          >
            {BUSINESS_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}
