// ───────────────────────────────────────────────────────────────────────────
// Site config schema. Every business-specific value lives in
// site.config.json and is validated against this schema at startup, so a typo
// fails loudly instead of shipping a broken page.
// ───────────────────────────────────────────────────────────────────────────
import { z } from "zod";

export const SERVICE_KEYS = [
  "interior",
  "exterior",
  "residential",
  "commercial",
  "pressureWashing",
  "drywallRepair",
  "ceilingTexturing",
  "deckRestoration",
  "gutterCleaning",
] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];

// Only the images that are swappable from config; everything else comes from photos.json.
export const IMAGE_KEYS = ["hero", "about"] as const;
export type ImageKey = (typeof IMAGE_KEYS)[number];

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a 6-digit hex color like #142337");
const optionalText = z.string().default("");

const faq = z.object({ q: z.string().min(1), a: z.string().min(1) });
const hoursRow = z.object({ days: z.string().min(1), hours: z.string().min(1) });

export const siteConfigSchema = z.object({
  business: z.object({
    name: z.string().min(1),
    shortName: optionalText,
    // Registered/legal name, when it differs from the customer-facing name.
    legalName: optionalText,
    owner: optionalText,
    phone: z.string().min(7),
    email: optionalText,
    address: z
      .object({
        street: optionalText,
        city: optionalText,
        state: optionalText,
        zip: optionalText,
      })
      .default({}),
    // Confirmed Google rating, shown as plain text. Deliberately NOT emitted as
    // review/aggregateRating structured data.
    googleRating: z
      .object({ rating: z.string().default(""), count: z.number().int().nonnegative().default(0) })
      .default({ rating: "", count: 0 }),
    // Where "Read More Google Reviews" points. Must be the business's real Google
    // Business Profile / reviews link. Never invent a Place ID. Empty = no button.
    googleReviewsUrl: z.string().default(""),
    // Only list areas the business confirmed. Empty = nothing is shown.
    serviceAreas: z.array(z.string()).default([]),
    hours: z.array(hoursRow).default([]),
    // Client-confirmed (Chris, direct). "Available 24/7" is availability to be reached,
    // NOT a promise of emergency service, immediate dispatch or round-the-clock on-site work.
    available247: z.boolean().default(false),
    // Year the business was established. Display as "Established in YYYY" / "since YYYY",
    // never as a computed number of years.
    foundingYear: z.number().int().min(1900).optional(),
    // Pennsylvania Home Improvement Contractor Registration number. A registration, NOT a
    // trade licence: never call it "licensed". Verify independently before launch.
    contractorRegistration: optionalText,
    // Public pages show the registration ONLY when this is true. Set it to true once the number has been
    // independently verified (see docs/removed-unverified-claims.md). Default: hidden.
    contractorRegistrationVerified: z.boolean().default(false),
    // Insurance facts exactly as confirmed. No coverage amounts, bonding or certificates.
    insurance: z
      .object({
        insured: z.boolean().default(false),
        carrier: optionalText,
        workersCompensation: z.boolean().default(false),
      })
      .default({ insured: false, carrier: "", workersCompensation: false }),
    freeEstimates: z.boolean().default(false),
    social: z
      .object({
        facebook: optionalText,
        instagram: optionalText,
        google: optionalText,
        yelp: optionalText,
        nextdoor: optionalText,
        youtube: optionalText,
      })
      .default({}),
  }),

  branding: z
    .object({
      // Leave src empty to keep the paintbrush mark. Example: "/logo.png"
      logo: z
        .object({
          src: optionalText,
          // 2x source for srcset (optional)
          src2x: optionalText,
          alt: optionalText,
          width: z.number().int().positive().optional(),
          height: z.number().int().positive().optional(),
          // false when the logo image already contains the business name, so
          // the header/footer don't repeat it as text next to the image.
          showName: z.boolean().default(true),
        })
        .default({ showName: true }),
      favicon: z.string().default("/brand/favicon.ico"),
      // Leave empty to keep the master navy + gold palette.
      // accentText = a darker shade of the accent for small text on light backgrounds (contrast).
      colors: z
        .object({ primary: hex.optional(), accent: hex.optional(), accentText: hex.optional() })
        .default({}),
      // Override any image with a path under /public (e.g. "/images/hero.jpg") or a full URL.
      images: z.record(z.enum(IMAGE_KEYS), z.string()).default({}),
    })
    .default({}),

  services: z
    .object({
      // Order here = order in nav, footer, and homepage grid (first 3 on the homepage).
      enabled: z.array(z.enum(SERVICE_KEYS)).min(1),
      overrides: z
        .record(
          z.enum(SERVICE_KEYS),
          z.object({
            title: z.string().optional(),
            shortDescription: z.string().optional(),
          }),
        )
        .default({}),
    })
    .default({ enabled: [...SERVICE_KEYS], overrides: {} }),

  // Every field is optional; missing ones fall back to src/config/defaults.ts.
  content: z
    .object({
      hero: z
        .object({
          eyebrow: z.string().optional(),
          headline: z.string().optional(),
          tagline: z.string().optional(),
          subheadline: z.string().optional(),
        })
        .default({}),
      about: z
        .object({
          eyebrow: z.string().optional(),
          title: z.string().optional(),
          body: z.string().optional(),
          badgeTitle: z.string().optional(),
          badgeText: z.string().optional(),
        })
        .default({}),
      faqs: z.array(faq).optional(),
      footerBlurb: z.string().optional(),
      finalCta: z.object({ title: z.string().optional(), body: z.string().optional() }).default({}),
      // Real customer reviews only. Empty array = the section is not rendered.
      testimonials: z
        .array(
          z.object({
            quote: z.string().min(1),
            author: z.string().min(1),
            detail: z.string().optional(),
          }),
        )
        .default([]),
    })
    .default({}),

  seo: z
    .object({
      // Production URL with no trailing slash, e.g. "https://example.com"
      siteUrl: optionalText,
      title: optionalText,
      description: optionalText,
      ogImage: optionalText,
      // Google Search Console HTML-tag verification token (public by design). Kept from the WordPress site.
      googleSiteVerification: optionalText,
      locale: z.string().default("en_US"),
    })
    .default({}),

  form: z
    .object({
      // demo = not connected (never reports success). See README → Estimate form.
      provider: z.enum(["demo", "formspree", "ghl-webhook"]).default("demo"),
      formspreeId: optionalText,
      webhookUrl: optionalText,
      showDemoNotice: z.boolean().default(true),
    })
    .default({}),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
