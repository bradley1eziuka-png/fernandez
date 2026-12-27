import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Info, Phone } from "lucide-react";

import { FORM_IS_DEMO, submitEstimate } from "@/lib/form-submit";
import { siteConfig } from "@/config";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { SERVICE_LIST } from "@/lib/services-data";
import { ctaButton } from "./buttons";

const SERVICE_OPTIONS = [...SERVICE_LIST.map((s) => s.title), "Other / Not Sure"];

type Values = {
  name: string;
  phone: string;
  email: string;
  service: string;
  details: string;
};

const EMPTY: Values = { name: "", phone: "", email: "", service: "", details: "" };

// Email is required and must look like name@domain.tld.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Premium white estimate form card. Used in the hero on the homepage.
// Delivery is handled by src/lib/form-submit.ts (Formspree, GHL webhook, or
// demo). The success state only appears after the provider confirms receipt.
export function EstimateFormCard({ id, className }: { id?: string; className?: string }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "demo" | "error">(
    "idle",
  );
  const [honeypot, setHoneypot] = useState("");
  // Synchronous guard: blocks a second submission (double click, Enter + click) before React re-renders.
  const inFlight = useRef(false);

  function update<K extends keyof Values>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const next: Partial<Record<keyof Values, string>> = {};
    if (values.name.trim().length < 2) next.name = "Please enter your first name.";
    if (values.phone.replace(/\D/g, "").length < 7)
      next.phone = "Please enter a valid phone number.";
    const email = values.email.trim();
    if (!email) next.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(email)) next.email = "Please enter a valid email address.";
    if (!values.service) next.service = "Please select a service.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (inFlight.current) return;
    if (!validate()) return;
    inFlight.current = true;
    setStatus("submitting");
    let result: Awaited<ReturnType<typeof submitEstimate>>;
    try {
      result = await submitEstimate(values, honeypot);
    } finally {
      inFlight.current = false;
    }
    if (result.status === "success") {
      setStatus("success");
      setValues(EMPTY);
    } else if (result.status === "demo") {
      setStatus("demo");
    } else {
      setStatus("error");
    }
  }

  const fieldBase =
    "h-11 w-full rounded-lg border bg-white px-4 text-base text-foreground transition-colors placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/35";
  const fieldOk = "border-border focus:border-accent";
  const fieldErr = "border-destructive focus:border-destructive";

  return (
    <div
      id={id}
      className={
        "rounded-3xl border border-border bg-white p-5 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.5)] sm:p-6" +
        (className ? ` ${className}` : "")
      }
    >
      <div className="mb-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
          Let's Get Started
        </span>
        <h2 className="mt-3 font-display text-2xl font-semibold sm:text-[1.65rem] tracking-tight text-primary">
          Request a Free Estimate
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          Tell us a little about your project, and we'll be in touch to discuss your free estimate.
        </p>
      </div>

      {status === "demo" ? (
        <div
          role="status"
          className="flex flex-col items-center rounded-2xl border border-border bg-secondary/50 px-6 py-10 text-center"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-accent/15 text-accent-text">
            <Info className="size-8" />
          </span>
          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-primary">
            Please Call to Request Your Free Estimate
          </h3>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">
            Online requests aren't available just yet, so your message has not been sent. Please
            call us at{" "}
            <a
              href={BUSINESS_PHONE_TEL}
              className="font-semibold text-primary hover:text-accent-text"
            >
              {BUSINESS_PHONE}
            </a>{" "}
            and we'll be glad to help.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-6 text-sm font-semibold text-accent-text hover:underline"
          >
            Back to the form
          </button>
        </div>
      ) : status === "success" ? (
        <div className="flex flex-col items-center rounded-2xl border border-border bg-secondary/50 px-6 py-10 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-accent/15 text-accent-text">
            <CheckCircle2 className="size-8" />
          </span>
          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-primary">
            Thank You
          </h3>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">
            Your free estimate request has been received. We'll follow up to learn more about your
            project.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            Need to reach us sooner?{" "}
            <a
              href={BUSINESS_PHONE_TEL}
              className="font-semibold text-primary hover:text-accent-text"
            >
              Call {BUSINESS_PHONE}
            </a>
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-6 text-sm font-semibold text-accent-text hover:underline"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="@container relative space-y-2.5">
          {/* Honeypot: hidden from people, tempting to bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="est-website">Leave this field empty</label>
            <input
              id="est-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="est-name" className="mb-1 block text-sm font-semibold text-primary">
              First Name <span className="text-accent-text">*</span>
            </label>
            <input
              id="est-name"
              type="text"
              autoComplete="given-name"
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Your first name"
              className={`${fieldBase} ${errors.name ? fieldErr : fieldOk}`}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs font-medium text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="grid gap-3 @sm:grid-cols-2">
            <div>
              <label htmlFor="est-phone" className="mb-1 block text-sm font-semibold text-primary">
                Phone Number <span className="text-accent-text">*</span>
              </label>
              <input
                id="est-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="Best number to reach you"
                className={`${fieldBase} ${errors.phone ? fieldErr : fieldOk}`}
                aria-invalid={!!errors.phone}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs font-medium text-destructive">{errors.phone}</p>
              )}
            </div>

            <div>
              <label htmlFor="est-email" className="mb-1 block text-sm font-semibold text-primary">
                Email Address <span className="text-accent-text">*</span>
              </label>
              <input
                id="est-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="your@email.com"
                className={`${fieldBase} ${errors.email ? fieldErr : fieldOk}`}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs font-medium text-destructive">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="est-service" className="mb-1 block text-sm font-semibold text-primary">
              Service Needed <span className="text-accent-text">*</span>
            </label>
            <select
              id="est-service"
              value={values.service}
              onChange={(e) => update("service", e.target.value)}
              className={`${fieldBase} ${errors.service ? fieldErr : fieldOk} cursor-pointer`}
              aria-invalid={!!errors.service}
            >
              <option value="" disabled>
                Select a service…
              </option>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.service && (
              <p className="mt-1.5 text-xs font-medium text-destructive">{errors.service}</p>
            )}
          </div>

          <div>
            <label htmlFor="est-details" className="mb-1 block text-sm font-semibold text-primary">
              Message / Project Details
            </label>
            <textarea
              id="est-details"
              rows={2}
              value={values.details}
              onChange={(e) => update("details", e.target.value)}
              placeholder="Tell us about your project."
              className="w-full rounded-lg border bg-white px-4 py-2.5 text-base text-foreground transition-colors placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/35 focus:border-accent border-border"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className={ctaButton({ variant: "solid", size: "lg" }) + " w-full"}
          >
            {status === "submitting" ? "Sending…" : "Request My Free Estimate"}
          </button>

          {status === "error" && (
            <p className="text-center text-sm font-medium text-destructive">
              We couldn't send your request. Please try again or call us at{" "}
              <a href={BUSINESS_PHONE_TEL} className="underline">
                {BUSINESS_PHONE}
              </a>
              .
            </p>
          )}

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <Phone className="size-3.5 text-accent-text" />
            Or call {BUSINESS_PHONE}
          </p>
          {FORM_IS_DEMO && siteConfig.form.showDemoNotice && (
            <p className="text-center text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground/70">
              Demo mode — form not connected
            </p>
          )}
        </form>
      )}
    </div>
  );
}
