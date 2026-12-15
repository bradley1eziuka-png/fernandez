import { Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/config";
import {
  AVAILABLE_247,
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  CONTRACTOR_REGISTRATION,
  COPY,
  INSURANCE,
  LOGO,
  REGISTRATION_LABEL,
  SERVICE_AREA_NAMES,
} from "@/lib/site-config";
import { SERVICE_LIST } from "@/lib/services-data";
import { Logo } from "./logo";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Gallery", href: "/portfolio/" },
  { label: "Service Area", href: "/service-area/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

const SOCIAL_LABELS: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  google: "Google",
  yelp: "Yelp",
  nextdoor: "Nextdoor",
  youtube: "YouTube",
};

// Optional details — each line renders only if the client provided it.
function ContactDetails() {
  const { address, hours, serviceAreas, social } = siteConfig.business;
  const addressLine = [
    address.street,
    [address.city, address.state].filter(Boolean).join(", "),
    address.zip,
  ]
    .filter(Boolean)
    .join(address.street ? ", " : " ")
    .trim();
  const socials = Object.entries(social).filter(([, url]) => url);
  if (
    !BUSINESS_EMAIL &&
    !addressLine &&
    !hours.length &&
    !AVAILABLE_247 &&
    !CONTRACTOR_REGISTRATION &&
    !serviceAreas.length &&
    !socials.length
  )
    return null;
  return (
    <div className="mt-6 space-y-3 text-sm text-white/70">
      {BUSINESS_EMAIL && (
        <a
          href={`mailto:${BUSINESS_EMAIL}`}
          className="flex items-center gap-2.5 transition-colors hover:text-accent"
        >
          <Mail className="size-4 text-accent" />
          {BUSINESS_EMAIL}
        </a>
      )}
      {addressLine && (
        <p className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
          {addressLine}
        </p>
      )}
      {serviceAreas.length > 0 && (
        <p>
          <span className="font-semibold text-white/85">Service areas:</span>{" "}
          {SERVICE_AREA_NAMES.join(", ")}, PA
        </p>
      )}
      {AVAILABLE_247 ? (
        <p>
          <span className="font-semibold text-white/85">Hours:</span> Available 24/7
        </p>
      ) : (
        hours.length > 0 && (
          <ul className="space-y-0.5">
            {hours.map((row) => (
              <li key={row.days}>
                <span className="font-semibold text-white/85">{row.days}:</span> {row.hours}
              </li>
            ))}
          </ul>
        )
      )}
      {INSURANCE.insured && (
        <p>Insured{INSURANCE.workersCompensation ? ", with workers' compensation coverage" : ""}</p>
      )}
      {CONTRACTOR_REGISTRATION && (
        <p>
          {REGISTRATION_LABEL}{" "}
          <span className="whitespace-nowrap font-semibold text-white/85">
            #{CONTRACTOR_REGISTRATION}
          </span>
        </p>
      )}
      {socials.length > 0 && (
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          {socials.map(([key, url]) => (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/85 transition-colors hover:text-accent"
            >
              {SOCIAL_LABELS[key] ?? key}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo onDark height={44} />
              {LOGO.showName && (
                <span className="font-display text-xl font-semibold tracking-tight">
                  {BUSINESS_NAME}
                </span>
              )}
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              {COPY.footerBlurb}
            </p>
            <a
              href={BUSINESS_PHONE_TEL}
              className="mt-6 inline-flex items-center gap-2.5 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent/60 hover:bg-white/10"
            >
              <Phone className="size-4 text-accent" />
              {BUSINESS_PHONE}
            </a>
            <ContactDetails />
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LIST.map((service) => (
                <li key={service.slug}>
                  <a
                    href={service.path}
                    className="text-sm text-white/75 transition-colors hover:text-accent"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/#estimate"
                  className="text-sm text-white/75 transition-colors hover:text-accent"
                >
                  Get a Free Estimate
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-center text-xs text-white/55 sm:text-left">
            © {year} {BUSINESS_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-white/55">
            Painting & Pressure Washing · Erie, PA ·{" "}
            <a
              href="https://getarclo.com"
              target="_blank"
              rel="noopener"
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Website by Arclo
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
