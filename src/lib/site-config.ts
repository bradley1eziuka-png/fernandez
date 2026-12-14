// ───────────────────────────────────────────────────────────────────────────
// Derived business values used across the site. The source of truth is
// src/config/site.config.json — edit that file, not this one.
// ───────────────────────────────────────────────────────────────────────────
import { DEFAULT_CONTENT } from "@/config/defaults";
import { siteConfig } from "@/config";

const { business, seo, content } = siteConfig;

export const BUSINESS_NAME = business.name;
export const BUSINESS_SHORT_NAME = business.shortName || business.name;
export const BUSINESS_PHONE = business.phone;
export const BUSINESS_EMAIL = business.email;
export const LEGAL_NAME = business.legalName;
export const OWNER = business.owner;
export const GOOGLE_RATING = business.googleRating;
export const GOOGLE_REVIEWS_URL = business.googleReviewsUrl;
export const SERVICE_AREAS = business.serviceAreas;
// Client-confirmed facts (see docs/confirmed-business-info.md). Edit site.config.json, not these.
export const AVAILABLE_247 = business.available247;
export const FOUNDING_YEAR = business.foundingYear;
// Pennsylvania Home Improvement Contractor Registration: a registration, not a trade licence.
// Empty (so every public use disappears) until business.contractorRegistrationVerified is true.
export const CONTRACTOR_REGISTRATION = business.contractorRegistrationVerified
  ? business.contractorRegistration
  : "";
export const REGISTRATION_LABEL = "Pennsylvania Home Improvement Contractor Registration";
export const INSURANCE = business.insurance;
export const FREE_ESTIMATES = business.freeEstimates;
// "Erie, PA" → "Erie" for places where the state is stated once for the whole list.
export const SERVICE_AREA_NAMES = business.serviceAreas.map((a) => a.replace(/,\s*[A-Z]{2}$/, ""));

// Phone normalized for tel: links — derived from the display value so one
// edit updates every call button. Assumes a US number.
const digits = BUSINESS_PHONE.replace(/\D/g, "");
export const BUSINESS_PHONE_TEL = `tel:+${digits.length === 10 ? "1" : ""}${digits}`;

const { city, state } = business.address;
export const LOCATION_LABEL = [city, state].filter(Boolean).join(", ");

export const SITE_URL = seo.siteUrl.replace(/\/+$/, "");
export const LOGO = siteConfig.branding.logo;

// Config content merged over universal defaults, field by field. Empty or
// missing config fields keep the default.
function withDefaults<T extends Record<string, string>>(
  defaults: T,
  overrides: { [K in keyof T]?: string | undefined },
): { [K in keyof T]: string } {
  const out: Record<string, string> = { ...defaults };
  for (const [k, v] of Object.entries(overrides)) if (v) out[k] = v;
  return out as { [K in keyof T]: string };
}

const heroDefaults = {
  ...DEFAULT_CONTENT.hero,
  // With a city configured, the pill localizes itself; the master (no city) is unchanged.
  // Non-breaking space keeps "City, ST" together so the state never wraps alone on mobile.
  ...(LOCATION_LABEL
    ? { eyebrow: `Painting Services in ${LOCATION_LABEL.replace(", ", ",\u00a0")}` }
    : {}),
  headline: BUSINESS_NAME,
};

export const COPY = {
  hero: withDefaults(heroDefaults, content.hero),
  about: withDefaults(DEFAULT_CONTENT.about, content.about),
  faqs: content.faqs && content.faqs.length > 0 ? content.faqs : DEFAULT_CONTENT.faqs,
  footerBlurb: content.footerBlurb || DEFAULT_CONTENT.footerBlurb,
  finalCta: withDefaults(DEFAULT_CONTENT.finalCta, content.finalCta),
  testimonials: content.testimonials,
};
