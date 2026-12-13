# SEO & content audit — Phase 3

Status: implemented locally, awaiting client approval. Nothing committed, pushed, deployed or redirected. Preview/staging stays `noindex`; production indexing still requires `VITE_ALLOW_INDEXING=true`.

Keyword targets are **proposed from relevance and intent, not verified search volume**. Validate them in Google Search Console and a keyword tool after launch.

## 1. Audit findings (before Phase 3)

| Area              | Finding                                                                                                                                | Resolution                                                                                                                |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Homepage H1       | Business name only, with a tagline line below; no service or location in the H1                                                        | New H1 "Professional Painting & Pressure Washing in Erie, PA"; tagline line removed                                       |
| Homepage CTA      | "Explore Our Services" primary; "Call Now" secondary; phone repeated three times in the hero                                           | "Request an Estimate" / "Call (814) 812-1759"; duplicate phone line removed                                               |
| Service pages     | Identical boilerplate: same 3-step process, same "Ready to Talk About Your Project?" CTA, 2-sentence explanation, 3 thin benefit cards | Rebuilt with unique intro, needs, prep, surfaces, related services, FAQs and CTA per page; shared process section removed |
| Metadata          | Titles formed from the page title plus a template; descriptions reused the hero line                                                   | Unique intent-based titles and descriptions per page (section 4)                                                          |
| About page        | Reused the homepage About block and Why Choose Us (duplicate content)                                                                  | Standalone page: story, verbatim reviews, links to services, gallery and contact                                          |
| FAQ               | Answers not in the server-rendered HTML (Radix unmounts closed items)                                                                  | `forceMount` in the accordion: answers are in the initial HTML, hidden until opened                                       |
| Internal links    | Mostly nav and footer; no contextual links in body copy                                                                                | Inline contextual links (section 6)                                                                                       |
| Final CTA         | Same sentence on every page and repeated on the homepage Contact block                                                                 | Per-page CTA copy; homepage Contact block no longer repeats the button row                                                |
| Service area      | Homepage had no service-area section; /service-area/ had only a list                                                                   | Homepage section plus a services block on the page; no city pages                                                         |
| Template remnants | Default `tagline` copy, "Learn More" generic anchors                                                                                   | Removed / descriptive anchors                                                                                             |
| Claims            | No unsupported claims found. Roof-washing wording appeared in a photo caption                                                          | Captions now say "House exterior wash" (alt text still describes what is visible)                                         |

## 2. Keyword and search-intent map

| Page             | URL                               | Primary target (proposed)                             | Intent                            | Supporting terms                                                 | Notes to avoid overlap                                                       |
| ---------------- | --------------------------------- | ----------------------------------------------------- | --------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Home             | /                                 | painting contractors in Erie, PA                      | Commercial / local brand          | pressure washing, drywall repair, interior and exterior painting | Broad; services pages carry specifics                                        |
| Services         | /services/                        | painting and pressure washing services in Erie, PA    | Navigational / comparison         | which service do I need                                          | Routes to specific pages; does not repeat their detail                       |
| Interior         | /services/interior-painting/      | interior painters in Erie, PA                         | Transactional                     | walls, ceilings, trim, doors, repaint a room                     | Exterior terms avoided                                                       |
| Exterior         | /services/exterior-painting/      | exterior painters in Erie, PA                         | Transactional                     | siding, peeling paint, curb appeal, brick                        | Interior terms avoided                                                       |
| Residential      | /services/residential-painting/   | house painters in Erie, PA                            | Transactional, homeowner overview | painting for homes                                               | Overview that links to interior and exterior; does not duplicate their lists |
| Commercial       | /services/commercial-painting/    | commercial painting in Erie, PA                       | Transactional, business           | office, storefront                                               | Homeowner terms avoided                                                      |
| Pressure washing | /services/pressure-washing/       | pressure washing in Erie, PA                          | Transactional                     | siding, driveway, patio, deck                                    | No roof-washing or method claims                                             |
| Drywall          | /services/drywall-repair/         | drywall repair in Erie, PA                            | Transactional                     | holes, cracks, ready to paint                                    | Texture matching deferred to texturing page                                  |
| Texturing        | /services/ceiling-wall-texturing/ | ceiling and wall texturing in Erie, PA                | Transactional                     | texture matching                                                 |                                                                              |
| Gallery          | /portfolio/                       | painting and pressure washing projects in Erie, PA    | Research / proof                  | before and after                                                 |                                                                              |
| About            | /about/                           | Fernandez Painting & Pressure Washing                 | Brand / trust                     | Christian Fernandez, locally owned                               | Brand queries only                                                           |
| Service area     | /service-area/                    | painting services in Erie and surrounding communities | Local / geographic                | the nine communities                                             | One page, no city pages                                                      |
| Contact          | /contact/                         | painting estimates in Erie, PA                        | Transactional / conversion        | request an estimate, call                                        |                                                                              |

## 3. Heading structure

One H1 per page, H2 for sections, H3 for cards and items, no skipped levels (verified on all 13 routes). "Erie, PA" appears in the H1 of the homepage, services overview, the service pages that have a location target, gallery, contact and service area; H2s are not location-stuffed.

## 4. Titles and meta descriptions

See the table in the Phase 3 report; the source of truth is `src/lib/services-data.ts` (service pages), `src/config/site.config.json` (home) and each route file. All are unique, with canonicals of the form `https://fernandezhomerepair.com/<path>/`.

## 5. Service-page template

Hero (H1, short description, CTAs) → intro (local relevance) → "is this you?" problems → preparation and finishing plus surfaces list → authentic gallery where photos exist → related services (descriptive links) → FAQs (4 unique per page, in the HTML) → per-page CTA with a service-area link. Drywall repair and texturing have no authentic photos and keep the branded panel.

## 6. Internal linking

- Interior → drywall repair, texturing, residential, project gallery
- Exterior → pressure washing, residential, commercial, gallery
- Residential → interior, exterior, drywall, texturing, pressure washing, gallery, about, service area
- Commercial → pressure washing, drywall repair, exterior, gallery
- Pressure washing → exterior, commercial, residential
- Drywall → texturing, interior, residential
- Texturing → drywall, interior, residential
- Gallery → each project links to its service page; section links named by service
- Service area → every service page, gallery, about
- About → every service page, gallery, contact, reviews
- Contact → services, gallery, service area
- Home → every service page, gallery, about, service area; FAQ answers link to the service pages and service area

## 7. Structured data

Single `HousePainter` JSON-LD block in the root (`@id` `https://fernandezhomerepair.com/#business`): name, telephone, url, logo, image, legalName, founder, email, address locality/region only (no street), description (no rating text), `areaServed` as `City` entries, `hasOfferCatalog` listing the seven visible services with page URLs, `sameAs` Facebook. No Review/AggregateRating, no coordinates, hours, price range or credentials. One block per page, no duplicates.

## 8. Cannibalization controls

- Residential is an overview that routes to interior and exterior instead of repeating their copy.
- Home targets the broad "painting contractors" query; services pages target specific service terms.
- Service area targets geography, not services.
- About targets brand terms only.

## 9. Needs client confirmation

- Whether Christian answers calls / who "we" is in service copy (currently "we", and "Christian and his team" only where the reviews say it).
- Whether the business is also known as "Fernandez Home Repair" (legal name is in the schema only, not in visible copy).
- Roof washing (not claimed anywhere). Deck restoration/staining and gutter cleaning are now built (see below).
- Whether commercial work can be scheduled after hours (not claimed).
- Warranties, guarantees, pricing, coverage amounts, bonding, certifications, response times and emergency service: not stated anywhere. (Established 2015, PA registration, insurance, workers' compensation, free estimates and 24/7 availability were confirmed later; see docs/confirmed-business-info.md.)
- Public street address: not shown.
- Production form delivery: the estimate form is still inactive and shows a "please call" message after submit. This is a launch blocker for lead capture.

## 10. Remaining opportunities

- Verify keyword targets with Search Console data after launch.
- Add a public Google Business Profile `sameAs` link in a canonical form.
- Breadcrumb markup plus visible breadcrumbs.
- FAQPage markup (low value for most sites; optional).
- Per-project pages or deeper project write-ups only when real project details are confirmed.
- City pages only if the client wants them and can supply unique, real local project content.
- Alt-text pass if more photos are added; image-specific OG images per service.

## Business-information phase: keyword map additions
| Page | Path | Primary keyword | Distinct purpose |
|---|---|---|---|
| Deck restoration & staining | /services/deck-restoration-staining/ | deck restoration in Erie, PA / deck staining in Erie, PA | Weathered decks: signs, benefits, prep, before/after projects. One consolidated page (WordPress URL preserved) |
| Gutter cleaning | /services/gutter-cleaning/ | gutter cleaning in Erie, PA | Clogged gutters: signs, drainage, Erie seasonal timing. No photography yet |

Cannibalization controls: deck *washing* stays on /services/pressure-washing/ (links to the deck page for restoration and staining); gutter content never mentions repair, replacement or guards.
