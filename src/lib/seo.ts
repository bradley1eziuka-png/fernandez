// SEO helpers: per-page head tags (title, description, canonical, Open Graph,
// Twitter) and LocalBusiness structured data, all driven by site.config.json.
import { DEFAULT_CONTENT } from "@/config/defaults";
import { siteConfig } from "@/config";
import { ALLOW_INDEXING } from "./indexing";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_TEL,
  LEGAL_NAME,
  LOCATION_LABEL,
  OWNER,
  SITE_URL,
} from "./site-config";
import { SERVICE_LIST } from "./services-data";
import { IMAGES } from "./site-images";

const { business, seo } = siteConfig;

function absolute(pathOrUrl: string) {
  if (!pathOrUrl) return "";
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return SITE_URL ? `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}` : pathOrUrl;
}

export const HOME_TITLE =
  seo.title ||
  `${BUSINESS_NAME} | Professional Painting Services${LOCATION_LABEL ? ` in ${LOCATION_LABEL}` : ""}`;
export const HOME_DESCRIPTION = seo.description || DEFAULT_CONTENT.seo.description;

export function pageHead({
  title,
  description,
  path,
  image,
  noindex = false,
}: {
  title: string;
  description: string;
  // Absolute path WITH trailing slash, e.g. "/services/pressure-washing/"
  path: string;
  image?: string | undefined;
  // Per-page opt-out for unfinished pages. Never a site-wide switch.
  noindex?: boolean;
}) {
  const ogImage = absolute(image || seo.ogImage || IMAGES.hero);
  const url = SITE_URL ? `${SITE_URL}${path}` : "";
  const blocked = noindex || !ALLOW_INDEXING;
  return {
    meta: [
      { title },
      ...(blocked ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: ogImage },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: BUSINESS_NAME },
      { property: "og:locale", content: seo.locale },
      ...(url ? [{ property: "og:url", content: url }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}

// schema.org HousePainter (a LocalBusiness subtype). Only fields the client
// actually provided are emitted — nothing is invented. Deliberately no
// aggregateRating/review markup, foundingDate, hours, or licence claims until
// they are verified (and self-serving review markup is not wanted).
export function localBusinessJsonLd() {
  const a = business.address;
  const hasAddress = Boolean(a.street || a.city || a.state || a.zip);
  const sameAs = Object.values(business.social).filter(Boolean);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HousePainter",
    ...(SITE_URL && { "@id": `${SITE_URL}/#business` }),
    name: BUSINESS_NAME,
    telephone: BUSINESS_PHONE_TEL.replace(/^tel:/, ""),
    image: absolute(IMAGES.hero),
    ...(siteConfig.branding.logo.src && { logo: absolute(siteConfig.branding.logo.src) }),
    ...(SITE_URL && { url: `${SITE_URL}/` }),
    ...(LEGAL_NAME && { legalName: LEGAL_NAME }),
    ...(OWNER && { founder: { "@type": "Person", name: OWNER } }),
    ...(business.email && { email: business.email }),
    ...(hasAddress && {
      address: {
        "@type": "PostalAddress",
        ...(a.street && { streetAddress: a.street }),
        ...(a.city && { addressLocality: a.city }),
        ...(a.state && { addressRegion: a.state }),
        ...(a.zip && { postalCode: a.zip }),
        addressCountry: "US",
      },
    }),
    description:
      "Interior and exterior painting, drywall repair, ceiling and wall texturing, and pressure washing for homes and businesses in Erie, PA and nearby communities.",
    ...(business.serviceAreas.length > 0 && {
      areaServed: business.serviceAreas.map((area) => ({
        "@type": "City",
        name: area.replace(/,\s*[A-Z]{2}$/, ""),
        containedInPlace: { "@type": "State", name: "Pennsylvania" },
      })),
    }),
    // Mirrors the visible service pages; no prices or offers are implied.
    ...(SERVICE_LIST.length > 0 && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Painting & Pressure Washing Services",
        itemListElement: SERVICE_LIST.map((svc) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: svc.title,
            ...(SITE_URL && { url: `${SITE_URL}${svc.path}` }),
          },
        })),
      },
    }),
    ...(sameAs.length > 0 && { sameAs }),
  };
  return JSON.stringify(data);
}
