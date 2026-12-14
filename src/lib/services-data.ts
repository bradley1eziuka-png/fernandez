// ───────────────────────────────────────────────────────────────────────────
// Service content for Fernandez Painting & Pressure Washing.
//
// Every service page is generated from this single source of truth so all
// pages share one voice, layout, and visual system. Copy describes only
// services the client confirmed (onboarding form, plus Chris's direct
// confirmation of deck restoration/staining and gutter cleaning) and makes no
// claims about project counts, guarantees, coverage amounts, bonding,
// certifications, response times, or emergency service. Confirmed facts
// (established 2015, insured through Erie Insurance, workers' compensation, PA
// home improvement contractor registration, free estimates, available 24/7)
// live in site.config.json; see docs/confirmed-business-info.md.
//
// Services without a suitable authentic photograph (drywall repair, ceiling &
// wall texturing, gutter cleaning) intentionally have no `photo`: the UI shows
// a branded panel instead of an unrelated image. See docs/image-inventory.md.
//
// To hide a service, remove its key from site.config.json → services.enabled.
// Its page then returns 404 and it disappears from the nav, footer, homepage,
// and form dropdown.
// ───────────────────────────────────────────────────────────────────────────

import { siteConfig, type ServiceKey } from "@/config";
import { PHOTOS, type Photo } from "./photos";
import { CONTRACTOR_REGISTRATION } from "./site-config";
import { DECK_1, DECK_2, DECK_3, DECK_4, type Project } from "./projects";

// Shown only once the registration is verified (business.contractorRegistrationVerified).
const REG_FAQ = CONTRACTOR_REGISTRATION
  ? ` We are also registered as a Pennsylvania home improvement contractor (#${CONTRACTOR_REGISTRATION}).`
  : "";

export type ServiceFaq = { q: string; a: string };
export type GalleryItem = { photo: Photo; label: string };
export type ServiceNeed = { title: string; description: string };
export type RelatedService = { key: ServiceKey; blurb: string };

// Copy conventions: paragraphs and FAQ answers may contain inline
// [anchor](/path/) links (rendered by <RichText>). Describe only confirmed
// services and visible results; no guarantees, pricing, timelines, coverage
// amounts or "licensed" wording (the PA credential is a registration).
export interface ServiceConfig {
  key: ServiceKey;
  slug: string;
  // Always with a trailing slash, matching the existing WordPress URL convention.
  path: string;
  // Short label for navigation, cards and footer.
  title: string;
  // The page's single <h1>.
  h1: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  // Hero subheading on the service page.
  shortDescription: string;
  // Homepage / services-overview card copy (distinct from the hero line).
  cardDescription: string;
  intro: { title: string; paragraphs: string[] };
  needs: { title: string; items: ServiceNeed[] };
  // Optional "why it matters" cards. Pages that have them alternate section
  // backgrounds automatically (see service-page.tsx).
  benefits?: { title: string; items: ServiceNeed[] };
  surfaces: { title: string; items: string[] };
  prep: { title: string; paragraphs: string[] };
  related: { title: string; items: RelatedService[] };
  gallery: GalleryItem[];
  // Optional before/after project cards (shown instead of the photo grid).
  projects?: { title: string; description: string; items: Project[] };
  // Optional intro-column photo (defaults to the second gallery photo).
  introPhoto?: Photo;
  faqs: ServiceFaq[];
  cta: { title: string; body: string };
  // Card + page-hero photo. Undefined = no authentic photo yet (see header note).
  photo?: Photo;
}

const BASE_SERVICES = {
  interior: {
    slug: "interior-painting",
    path: "/services/interior-painting/",
    title: "Interior Painting",
    h1: "Interior Painting in Erie, PA",
    eyebrow: "Interior Painting",
    metaTitle: "Interior Painters in Erie, PA | Fernandez Painting",
    metaDescription:
      "Interior painters in Erie, PA for walls, ceilings, trim and doors. Fernandez also handles drywall repair and texturing before painting. Free estimates.",
    shortDescription:
      "Walls, ceilings, trim and doors painted with careful prep and clean lines, for homes and businesses in Erie and nearby communities.",
    cardDescription:
      "Freshen up rooms, offices and commercial spaces with clean lines and the surface prep that makes a finish look right.",
    intro: {
      title: "Interior painting that starts with the prep",
      paragraphs: [
        "Fernandez Painting & Pressure Washing paints the inside of homes and commercial spaces in Erie and the surrounding communities, from a single room to a full set of rooms. That includes walls, ceilings, trim and doors.",
        "Most of what makes an interior paint job look good happens before the first coat goes on: protecting floors and furniture, repairing damaged spots and masking edges. If your walls need work first, [drywall repair](/services/drywall-repair/) and [ceiling and wall texturing](/services/ceiling-wall-texturing/) can be handled as part of the same project.",
      ],
    },
    needs: {
      title: "When it's time to repaint",
      items: [
        {
          title: "Dated or tired colors",
          description:
            "A new color changes how a room feels and how light moves through it, without touching the layout.",
        },
        {
          title: "Scuffs and worn finishes",
          description:
            "High-traffic walls, trim and doors pick up marks over time. A fresh finish brings them back.",
        },
        {
          title: "Damaged or patched walls",
          description:
            "Cracks, holes and old patches show through new paint unless they are repaired first.",
        },
        {
          title: "A space that needs a reset",
          description:
            "A move, a new tenant or an office refresh is a natural point to repaint the whole room.",
        },
      ],
    },
    surfaces: {
      title: "What we paint indoors",
      items: [
        "Walls and accent walls",
        "Ceilings",
        "Trim and baseboards",
        "Interior doors",
        "Kitchens and dining rooms",
        "Offices, hallways and other commercial interiors",
      ],
    },
    prep: {
      title: "What goes into a clean finish",
      paragraphs: [
        "Walls rarely start out ready for paint. Wallpaper has to come down, damaged areas need patching and windows, floors and fixtures need protecting. Our dining room project in the [project gallery](/portfolio/) follows that sequence, from wallpaper removal through prep to finished walls.",
        "When you request a free estimate, tell us which rooms you have in mind, what condition the walls are in and any repairs you have noticed. That lets us talk through the work with your actual surfaces in mind.",
      ],
    },
    related: {
      title: "Services that go with interior painting",
      items: [
        {
          key: "drywallRepair",
          blurb: "Repair holes, cracks and damaged areas so the paint goes on a smooth surface.",
        },
        {
          key: "ceilingTexturing",
          blurb: "Match or apply texture so patched walls and ceilings blend in before painting.",
        },
        {
          key: "residential",
          blurb: "See how interior and exterior work fit together for a whole-home project.",
        },
      ],
    },
    gallery: [
      { photo: PHOTOS.svcInterior, label: "Dining Area & Kitchen" },
      { photo: PHOTOS.dining3, label: "Dining Room" },
      { photo: PHOTOS.pInteriorKitchen, label: "Kitchen" },
    ],
    faqs: [
      {
        q: "Can you paint ceilings and trim as well as walls?",
        a: "Yes. Walls, ceilings, trim and doors are all part of interior painting, so a room can be finished in one project.",
      },
      {
        q: "What if my walls are damaged?",
        a: "Damaged areas can be repaired before painting. See our [drywall repair](/services/drywall-repair/) page, or mention the damage when you request a free estimate and we'll look at it.",
      },
      {
        q: "Do you paint offices and other commercial interiors?",
        a: "Yes. Our [commercial painting](/services/commercial-painting/) page covers offices, storefronts and other business spaces.",
      },
      {
        q: "How do I get a free estimate for interior painting?",
        a: "Call (814) 812-1759 or send a request through the free estimate form. Tell us the rooms, the surfaces and anything that needs repair, and we'll follow up to talk through the details.",
      },
    ],
    cta: {
      title: "Ready to Refresh Your Rooms?",
      body: "Tell us which rooms you're considering and what shape the walls are in. We'll talk through the project and provide a free estimate.",
    },
    photo: PHOTOS.svcInterior,
  },

  exterior: {
    slug: "exterior-painting",
    path: "/services/exterior-painting/",
    title: "Exterior Painting",
    h1: "Exterior Painting in Erie, PA",
    eyebrow: "Exterior Painting",
    metaTitle: "Exterior Painters in Erie, PA | Fernandez Painting",
    metaDescription:
      "Exterior painting in Erie, PA for siding, trim, doors, brick and weathered surfaces. Careful prep and clean finishes from Fernandez. Free estimates.",
    shortDescription:
      "Siding, trim, doors and weathered surfaces repainted with careful prep, for homes and commercial buildings around Erie.",
    cardDescription:
      "Repaint peeling, faded or dated exteriors, from siding and trim to brick, doors and shutters, and improve curb appeal.",
    intro: {
      title: "Repainting the outside of your property",
      paragraphs: [
        "Exterior paint is the first thing people see. Fernandez Painting & Pressure Washing repaints the outside of homes and commercial buildings in Erie and nearby communities, including siding, trim, doors and other exterior surfaces.",
        "Snow, rain and sun work on exterior paint all year in northwestern Pennsylvania, which is why peeling, fading and worn trim are the most common reasons to repaint. The projects in our [gallery](/portfolio/) show what that looks like in practice, from peeling siding and faded brick to finished color changes.",
      ],
    },
    needs: {
      title: "Signs your exterior needs attention",
      items: [
        {
          title: "Peeling or flaking paint",
          description:
            "Loose paint lets moisture reach the surface underneath. It needs to be removed and the surface repaired before repainting.",
        },
        {
          title: "Faded or weathered surfaces",
          description: "Siding, trim and doors lose color and look worn long before they fail.",
        },
        {
          title: "A color change",
          description:
            "A new color on siding, brick, stone or shutters can change how a house looks from the street.",
        },
        {
          title: "Worn trim, doors and shutters",
          description:
            "Small details frame the whole exterior. Fresh trim and doors make a repaint look finished.",
        },
      ],
    },
    surfaces: {
      title: "Surfaces we paint outdoors",
      items: [
        "Siding",
        "Painted brick, stone and stucco",
        "Exterior trim, window frames and shutters",
        "Front doors and garage doors",
        "Porch floors and steps",
        "Barns and outbuildings",
        "Commercial building exteriors",
      ],
    },
    prep: {
      title: "Clean, repair, mask, then paint",
      paragraphs: [
        "Paint holds best on a clean, sound surface, so exterior work typically begins with cleaning and removing loose or peeling paint, then repairing problem areas and masking windows, doors and fixtures. When a surface needs washing first, [pressure washing](/services/pressure-washing/) can be part of the same project.",
        "Our before-and-after photos show masked windows, taped trim and the finished result side by side. Because every exterior is different, we'll look at the condition of yours before talking through an approach.",
      ],
    },
    related: {
      title: "Services that go with exterior painting",
      items: [
        {
          key: "pressureWashing",
          blurb: "Clean siding, patios and driveways, or wash a surface before it is painted.",
        },
        {
          key: "residential",
          blurb: "A homeowner's overview of painting inside and out.",
        },
        {
          key: "commercial",
          blurb: "Exterior painting for storefronts, offices and other commercial buildings.",
        },
      ],
    },
    gallery: [
      { photo: PHOTOS.svcExterior, label: "Residential Exterior" },
      { photo: PHOTOS.blueAfter, label: "Residential Exterior" },
      { photo: PHOTOS.stoneAfter, label: "Residential Exterior" },
      { photo: PHOTOS.brickAfter, label: "Residential Exterior" },
    ],
    faqs: [
      {
        q: "Can you paint brick, stone or stucco?",
        a: "Our gallery includes painted brick, stone and stucco exteriors. Every surface is different, so we'll look at the condition of yours before recommending an approach.",
      },
      {
        q: "What should I do about peeling paint?",
        a: "Peeling paint generally has to be removed and the surface repaired before it is repainted. Point it out when you request a free estimate and we'll look at the affected areas.",
      },
      {
        q: "Do you paint porches, shutters and outbuildings?",
        a: "Yes. Porch floors, shutters and even a barn appear in our [project gallery](/portfolio/). Tell us what you have and we'll talk through it.",
      },
      {
        q: "Do you paint commercial buildings?",
        a: "Yes. See our [commercial painting](/services/commercial-painting/) page for storefronts, offices and other business properties.",
      },
    ],
    cta: {
      title: "Planning an Exterior Repaint?",
      body: "Send us a few details about your siding, trim or doors, or call to talk it through. We'll follow up to discuss your free estimate.",
    },
    photo: PHOTOS.svcExterior,
  },

  residential: {
    slug: "residential-painting",
    path: "/services/residential-painting/",
    title: "Residential Painting",
    h1: "House Painting for Erie Homeowners",
    eyebrow: "Residential Painting",
    metaTitle: "House Painters in Erie, PA | Fernandez Painting",
    metaDescription:
      "House painters serving Erie, PA homeowners. Interior and exterior painting with repairs and pressure washing available. Locally owned. Free estimates.",
    shortDescription:
      "Interior and exterior painting for homes in Erie and nearby communities, from a single room to the whole property.",
    cardDescription:
      "One local contractor for your home, inside and out: from a single room to a full exterior, with repairs and cleaning available.",
    intro: {
      title: "A local painter for the whole house",
      paragraphs: [
        "Fernandez Painting & Pressure Washing is locally owned and operated, established in 2015, with Christian Fernandez's years of hands-on trade experience behind the work. Homeowners in Erie and the surrounding communities hire us for everything from one repainted room to a full exterior.",
        "This page is the overview. For the details of each kind of work, see [interior painting](/services/interior-painting/) for walls, ceilings, trim and doors, or [exterior painting](/services/exterior-painting/) for siding, trim, doors and weathered surfaces.",
      ],
    },
    needs: {
      title: "Common homeowner projects",
      items: [
        {
          title: "Refreshing a room or two",
          description:
            "A kitchen, dining room or living area that has outlived its color or its scuffs.",
        },
        {
          title: "Repainting the exterior",
          description: "Peeling siding, faded trim or a color you've been wanting to change.",
        },
        {
          title: "Finishing after repairs",
          description:
            "Patched drywall or repaired ceilings that need texture and paint to blend in.",
        },
        {
          title: "Cleaning before painting",
          description:
            "Siding, porches and patios that need a wash before they are painted or simply refreshed.",
        },
      ],
    },
    surfaces: {
      title: "What we work on at home",
      items: [
        "Rooms, ceilings, trim and doors",
        "Siding, trim and exterior doors",
        "Shutters, porches and steps",
        "Patched drywall and textured surfaces",
        "Decks and patios (cleaning)",
      ],
    },
    prep: {
      title: "Related work without another contractor",
      paragraphs: [
        "Painting often goes hand in hand with other work: a [drywall repair](/services/drywall-repair/) before an interior repaint, [texture matching](/services/ceiling-wall-texturing/) so a patch disappears, or [pressure washing](/services/pressure-washing/) before an exterior is painted. Fernandez handles all of it, so these can be planned as one project.",
        "See how other homes turned out in our [gallery of completed projects](/portfolio/), then request a free estimate for yours.",
      ],
    },
    related: {
      title: "Explore the specifics",
      items: [
        {
          key: "interior",
          blurb: "Walls, ceilings, trim and doors, including repairs before painting.",
        },
        {
          key: "exterior",
          blurb: "Siding, trim, doors and weathered surfaces, with washing available first.",
        },
        {
          key: "pressureWashing",
          blurb: "Clean siding, patios, decks and driveways around your home.",
        },
      ],
    },
    gallery: [
      { photo: PHOTOS.svcResidential, label: "Residential Exterior" },
      { photo: PHOTOS.hero, label: "Residential Exterior" },
      { photo: PHOTOS.svcInterior, label: "Residential Interior" },
      { photo: PHOTOS.ranchAfter, label: "Residential Exterior" },
    ],
    faqs: [
      {
        q: "Should I start with the interior or the exterior?",
        a: "Start with whichever is more pressing. Tell us about both when you request a free estimate and we can talk through how to approach them.",
      },
      {
        q: "Can repairs and painting be handled together?",
        a: "Yes. Drywall repair, texture matching and pressure washing can be planned alongside painting.",
      },
      {
        q: "Are you insured?",
        a: `Yes. Fernandez is insured through Erie Insurance and carries workers' compensation coverage.${REG_FAQ}`,
      },
      {
        q: "Is Fernandez locally owned?",
        a: "Yes. Fernandez Painting & Pressure Washing is locally owned and operated in Erie by Christian Fernandez. You can read more on our [about page](/about/).",
      },
      {
        q: "Do you work in my town?",
        a: "We serve Erie and nearby communities such as Millcreek, Fairview and Girard. See our [service area](/service-area/) for the full list, or call and ask about your address.",
      },
    ],
    cta: {
      title: "Let's Talk About Your Home",
      body: "Whether it's one room or the whole exterior, send us a few details and we'll follow up to discuss the project and your free estimate.",
    },
    photo: PHOTOS.svcResidential,
  },

  commercial: {
    slug: "commercial-painting",
    path: "/services/commercial-painting/",
    title: "Commercial Painting",
    h1: "Commercial Painting in Erie, PA",
    eyebrow: "Commercial Painting",
    metaTitle: "Commercial Painting in Erie, PA | Fernandez Painting",
    metaDescription:
      "Commercial painting in Erie, PA for offices, storefronts and commercial buildings. Insured, with workers' compensation coverage. Free estimates.",
    shortDescription:
      "Interior and exterior painting for offices, storefronts and commercial buildings, planned around how your business operates.",
    cardDescription:
      "Keep your offices, storefronts and commercial buildings looking professional, inside and out, with the work planned around your business.",
    intro: {
      title: "Painting that supports how your business looks",
      paragraphs: [
        "Customers and visitors judge a business by how its space looks. Fernandez Painting & Pressure Washing paints commercial interiors and exteriors, including offices, storefronts and other commercial buildings in Erie and nearby communities.",
        "A working business has hours, staff and customers, so timing matters. Tell us about your schedule and any constraints when you request a free estimate, and we'll talk through how the work could be planned.",
        `If you own or manage a commercial property, you'll want to know who is working on it. Fernandez Painting & Pressure Washing is insured through Erie Insurance${
          CONTRACTOR_REGISTRATION
            ? `, carries workers' compensation coverage and is registered as a Pennsylvania home improvement contractor (#${CONTRACTOR_REGISTRATION}).`
            : " and carries workers' compensation coverage."
        }`,
      ],
    },
    needs: {
      title: "When a commercial property needs paint",
      items: [
        {
          title: "Worn or scuffed interiors",
          description: "Hallways, offices and common areas take daily wear and show it first.",
        },
        {
          title: "A dated storefront or exterior",
          description:
            "Faded or weathered exteriors affect how customers see your business before they walk in.",
        },
        {
          title: "Peeling or weathered trim",
          description:
            "Exterior trim and painted surfaces that are peeling need to be repaired and repainted.",
        },
        {
          title: "A refreshed look",
          description: "A new accent wall or updated color scheme can change how an office feels.",
        },
      ],
    },
    surfaces: {
      title: "Commercial spaces we paint",
      items: [
        "Offices and hallways",
        "Accent walls and common areas",
        "Storefronts",
        "Building exteriors",
        "Exterior trim and doors",
      ],
    },
    prep: {
      title: "Planned around a working business",
      paragraphs: [
        "Commercial projects start with a conversation about the space, the surfaces and your timing. Cleaning, repairs and prep are part of the plan, not afterthoughts. Our [project gallery](/portfolio/) includes commercial office interiors, such as a hallway with a teal accent wall.",
        "Exterior surfaces that are heavily soiled can be cleaned first with [pressure washing](/services/pressure-washing/), and damaged interior walls can be repaired before painting with [drywall repair](/services/drywall-repair/).",
      ],
    },
    related: {
      title: "Services for commercial properties",
      items: [
        {
          key: "pressureWashing",
          blurb: "Clean building exteriors before painting, or on their own.",
        },
        {
          key: "drywallRepair",
          blurb: "Repair damaged interior walls and ceilings before they're painted.",
        },
        {
          key: "exterior",
          blurb: "Details on siding, trim and door painting for exteriors.",
        },
      ],
    },
    gallery: [
      { photo: PHOTOS.svcCommercial, label: "Commercial Exterior" },
      { photo: PHOTOS.gOfficeHall, label: "Commercial Interior" },
      { photo: PHOTOS.gOfficeTeal, label: "Commercial Interior" },
    ],
    faqs: [
      {
        q: "Can the work be scheduled around our business hours?",
        a: "Timing is something we discuss up front. Tell us about your hours and any constraints when you request a free estimate.",
      },
      {
        q: "Are you insured?",
        a: "Yes. Fernandez is insured through Erie Insurance and carries workers' compensation coverage. We don't publish coverage amounts on this site, so if your property has specific requirements, mention them when you ask for a free estimate.",
      },
      {
        q: "Do you paint both the inside and outside of commercial properties?",
        a: "Yes. We paint office and commercial interiors as well as building exteriors.",
      },
      {
        q: "Can you clean the exterior before painting?",
        a: "Yes. [Pressure washing](/services/pressure-washing/) is one of our services and can be planned together with painting.",
      },
      {
        q: "What should I tell you when requesting a free commercial estimate?",
        a: "Describe the space, what you'd like painted, any repairs you've noticed and your timing. A few photos and details help us understand the project when we follow up.",
      },
    ],
    cta: {
      title: "Planning a Commercial Project?",
      body: "Tell us about the space and your timing. We'll follow up to discuss the work and your free estimate.",
    },
    photo: PHOTOS.svcCommercial,
  },

  pressureWashing: {
    slug: "pressure-washing",
    path: "/services/pressure-washing/",
    title: "Pressure Washing",
    h1: "Pressure Washing in Erie, PA",
    eyebrow: "Pressure Washing",
    metaTitle: "Pressure Washing in Erie, PA | Fernandez Painting",
    metaDescription:
      "Pressure washing in Erie, PA for house siding, driveways, patios, decks and commercial buildings. Pair it with painting. Free estimates.",
    shortDescription:
      "Pressure washing for house siding, driveways, patios, decks and commercial buildings in Erie and nearby communities.",
    cardDescription:
      "Wash away built-up dirt and grime from siding, driveways, patios, decks and commercial exteriors.",
    intro: {
      title: "Restoring the look of outdoor surfaces",
      paragraphs: [
        "Siding, driveways, patios and decks collect dirt, grime and weathering over time. Fernandez Painting & Pressure Washing offers pressure washing for homes and commercial buildings in Erie and the surrounding communities.",
        "It's also a common first step before exterior painting. Washing a surface first means paint is applied to a clean one, and because we also paint, the two can be planned together.",
      ],
    },
    needs: {
      title: "Why people call for a wash",
      items: [
        {
          title: "Dirty or discolored siding",
          description: "Built-up grime dulls a house's color and makes the siding look older.",
        },
        {
          title: "Driveways that look worn",
          description: "Concrete driveways pick up stains and dirt from daily use.",
        },
        {
          title: "Patios and decks",
          description: "Outdoor living areas can look weathered and dingy after a season.",
        },
        {
          title: "Cleaning before painting",
          description: "A clean surface is the right starting point for a good paint finish.",
        },
      ],
    },
    surfaces: {
      title: "What we pressure wash",
      items: [
        "House siding",
        "Driveways",
        "Patios, including pool patios",
        "Decks",
        "Commercial building exteriors",
      ],
    },
    prep: {
      title: "Matching the wash to the surface",
      paragraphs: [
        "Different surfaces handle pressure differently, so the right approach depends on what is being cleaned. Tell us what you'd like washed and we'll talk through it when we follow up.",
        "Washing is often planned alongside [exterior painting](/services/exterior-painting/), for example to clean siding before it is repainted. For commercial properties, it pairs naturally with [commercial painting](/services/commercial-painting/).",
      ],
    },
    related: {
      title: "Services that pair with pressure washing",
      items: [
        {
          key: "exterior",
          blurb: "Repaint siding, trim and doors after the surface has been cleaned.",
        },
        {
          key: "residential",
          blurb: "Plan washing and painting as part of one home project.",
        },
        {
          key: "commercial",
          blurb: "Clean and repaint commercial exteriors with one contractor.",
        },
      ],
    },
    gallery: [
      { photo: PHOTOS.svcPressure, label: "Driveway Cleaning" },
      { photo: PHOTOS.gDeckWash, label: "Deck & Patio" },
      { photo: PHOTOS.pPressureSiding, label: "House Exterior" },
      { photo: PHOTOS.pPressurePatio, label: "Patio" },
    ],
    faqs: [
      {
        q: "What surfaces can you pressure wash?",
        a: "We clean house siding, driveways, patios, decks and commercial building exteriors. If you're unsure about a surface, ask us.",
      },
      {
        q: "Should I pressure wash before painting?",
        a: "It's a common first step for exterior painting, since a clean surface gives paint something solid to bond to. We can plan both together.",
      },
      {
        q: "Do you wash commercial properties?",
        a: "Yes. Commercial building exteriors are among the surfaces we clean. Tell us about the property when you request a free estimate.",
      },
      {
        q: "Can you wash my patio or deck?",
        a: "Yes. Decks and patios are part of our pressure washing work, and our gallery shows both being cleaned.",
      },
    ],
    cta: {
      title: "Ready for a Cleaner Exterior?",
      body: "Let us know what needs washing and we'll follow up to discuss the surfaces and your free estimate.",
    },
    photo: PHOTOS.svcPressure,
  },

  drywallRepair: {
    slug: "drywall-repair",
    path: "/services/drywall-repair/",
    title: "Drywall Repair",
    h1: "Drywall Repair in Erie, PA",
    eyebrow: "Drywall Repair",
    metaTitle: "Drywall Repair in Erie, PA | Fernandez Painting",
    metaDescription:
      "Drywall repair in Erie, PA for holes, cracks and damaged walls and ceilings, ready to paint. Free estimates from Fernandez.",
    shortDescription:
      "Repairs to damaged walls and ceilings for homes and businesses, finished so they're ready to paint.",
    cardDescription:
      "Fix holes, cracks and damaged walls and ceilings so the surface is smooth and ready for paint.",
    intro: {
      title: "Repairs that disappear under paint",
      paragraphs: [
        "Holes, cracks, dents and other surface imperfections are easy to spot, and a fresh coat of paint makes them even more obvious. Fernandez Painting & Pressure Washing repairs damaged drywall in homes and businesses in Erie and nearby communities.",
        "Repairs can be done as part of a painting project or on their own. If the surrounding surface is textured, [texture matching](/services/ceiling-wall-texturing/) helps the repaired area blend in.",
      ],
    },
    needs: {
      title: "What we repair",
      items: [
        {
          title: "Holes and dents",
          description:
            "Damage from furniture, hardware or everyday wear can be patched and smoothed.",
        },
        {
          title: "Cracks",
          description:
            "Cracks in walls and ceilings can be repaired so they don't show through new paint.",
        },
        {
          title: "Surface imperfections",
          description: "Rough or uneven spots can be smoothed before the surface is finished.",
        },
        {
          title: "Prep for painting",
          description: "Repairs are finished so the surface can be primed and painted evenly.",
        },
      ],
    },
    surfaces: {
      title: "Where we make repairs",
      items: [
        "Interior walls",
        "Ceilings",
        "Homes and commercial spaces",
        "Textured and smooth surfaces",
      ],
    },
    prep: {
      title: "A repair is finished when you can't find it",
      paragraphs: [
        "A good repair is patched, smoothed and prepared so the surface can be primed and painted. How well it blends depends on the damage and the existing surface, so we look at it before giving you an answer.",
        "Most repairs lead directly to [interior painting](/services/interior-painting/), and the two can be planned as one project, so the patched area and the rest of the wall end up with the same finish.",
      ],
    },
    related: {
      title: "Services that follow a repair",
      items: [
        {
          key: "ceilingTexturing",
          blurb: "Match the existing wall or ceiling texture so the repair blends in.",
        },
        {
          key: "interior",
          blurb: "Paint the repaired area and the surrounding surface for an even finish.",
        },
        {
          key: "residential",
          blurb: "An overview of how repairs and painting fit into a whole-home project.",
        },
      ],
    },
    gallery: [],
    faqs: [
      {
        q: "Do I need to paint after a drywall repair?",
        a: "A repaired area generally shows unless it is primed and painted. We can include painting in the same project.",
      },
      {
        q: "Can I hire you for the repair alone?",
        a: "Yes. A repair can be done on its own or folded into a larger painting project.",
      },
      {
        q: "Will the repair be visible?",
        a: "The goal is for it to blend in. How well depends on the damage and the existing surface, and we'll look at it before giving you an answer.",
      },
      {
        q: "What should I tell you about the damage?",
        a: "Describe where it is, how big it looks and whether the wall or ceiling is textured. Photos help when you request a free estimate.",
      },
    ],
    cta: {
      title: "Have Damaged Walls or Ceilings?",
      body: "Describe the damage and we'll follow up to discuss the repair, and the painting that goes with it, along with your free estimate.",
    },
  },

  ceilingTexturing: {
    slug: "ceiling-wall-texturing",
    path: "/services/ceiling-wall-texturing/",
    title: "Ceiling & Wall Texturing",
    h1: "Ceiling & Wall Texturing in Erie, PA",
    eyebrow: "Ceiling & Wall Texturing",
    metaTitle: "Ceiling & Wall Texturing in Erie, PA | Fernandez Painting",
    metaDescription:
      "Ceiling and wall texturing in Erie, PA, including texture matching so repairs blend in. Available with drywall repair and painting. Free estimates.",
    shortDescription:
      "Texture for ceilings and walls, including texture matching so repaired areas blend with what's already there.",
    cardDescription:
      "Apply or match ceiling and wall texture so repairs and new surfaces blend in with the rest of the room.",
    intro: {
      title: "Texture that blends in",
      paragraphs: [
        "Textured ceilings and walls are common, and a patch that doesn't match them is hard to hide. Fernandez Painting & Pressure Washing applies texture to ceilings and walls and matches existing textures, for homes and businesses in Erie and the surrounding communities.",
        "Texturing usually follows [drywall repair](/services/drywall-repair/) and comes before painting, so the three are often planned together.",
      ],
    },
    needs: {
      title: "When texture matching helps",
      items: [
        {
          title: "A repaired area that stands out",
          description:
            "After a patch, the smooth spot is obvious against the textured wall or ceiling around it.",
        },
        {
          title: "A change or addition",
          description: "New or changed surfaces need a finish that matches the rest of the room.",
        },
        {
          title: "Surfaces that need consistency",
          description: "Walls or ceilings that need one consistent finish before painting.",
        },
      ],
    },
    surfaces: {
      title: "Where texture is applied",
      items: [
        "Ceilings",
        "Walls",
        "Repaired areas that need to match",
        "Homes and commercial spaces",
      ],
    },
    prep: {
      title: "Texture is a finishing step",
      paragraphs: [
        "Texture goes on after repair work and before paint, which is why it's usually part of a larger project. How closely a new texture can match an existing one depends on what's there, so we look at your surface before recommending an approach.",
        "Once the texture is done, [interior painting](/services/interior-painting/) can finish the room so the repaired area and the rest of the wall or ceiling look like one surface.",
      ],
    },
    related: {
      title: "Services that go with texturing",
      items: [
        {
          key: "drywallRepair",
          blurb: "Repair the damage first, then texture to blend it in.",
        },
        {
          key: "interior",
          blurb: "Paint walls, ceilings and trim once the texture is in place.",
        },
        {
          key: "residential",
          blurb: "See how repairs, texture and paint fit together for a home.",
        },
      ],
    },
    gallery: [],
    faqs: [
      {
        q: "Can you match the texture I already have?",
        a: "Texture matching is part of this service. How closely it can match depends on the existing texture, so we'll look at it first.",
      },
      {
        q: "Do you texture ceilings as well as walls?",
        a: "Yes. Ceilings and walls are both part of this service.",
      },
      {
        q: "Do you paint after texturing?",
        a: "Yes. Texturing, drywall repair and painting can be planned as one project.",
      },
      {
        q: "What should I tell you about my surface?",
        a: "Tell us whether it's a ceiling or wall, where the repair or change is and what the surrounding texture looks like. Photos are helpful when you request a free estimate.",
      },
    ],
    cta: {
      title: "Need Texture That Matches?",
      body: "Tell us about the ceiling or wall and we'll follow up to talk through the texture and your free estimate.",
    },
  },

  deckRestoration: {
    slug: "deck-restoration-staining",
    // Preserves the established WordPress URL. Do not rename.
    path: "/services/deck-restoration-staining/",
    title: "Deck Restoration & Staining",
    h1: "Deck Restoration & Staining in Erie, PA",
    eyebrow: "Deck Restoration & Staining",
    metaTitle: "Deck Restoration & Staining in Erie, PA | Fernandez Painting",
    metaDescription:
      "Deck restoration and deck staining in Erie, PA. Weathered, faded or worn decks cleaned and refinished by Fernandez. See before-and-after photos. Free estimates.",
    shortDescription:
      "Cleaning, restoration and staining that bring weathered, faded or worn decks back to life, for homes in Erie and nearby communities.",
    cardDescription:
      "Bring a weathered, faded or worn deck back to life with careful cleaning, restoration and staining.",
    intro: {
      title: "Bringing a weathered deck back to life",
      paragraphs: [
        "Sun, rain, snow and ice take a toll on outdoor wood. Fernandez Painting & Pressure Washing restores and stains decks for homeowners in Erie and the surrounding communities, taking weathered, faded or worn decks and finishing them so they look cared for again.",
        "Because we also offer [pressure washing](/services/pressure-washing/) and [exterior painting](/services/exterior-painting/), cleaning, prep and finishing can be handled by one contractor. The before-and-after photos on this page show past deck projects, from a weathered brown deck finished in gray to decks finished in burgundy and red.",
      ],
    },
    needs: {
      title: "Signs your deck needs restoration",
      items: [
        {
          title: "Faded or graying wood",
          description:
            "Sun and weather pull the color out of outdoor wood until it looks dull and uneven.",
        },
        {
          title: "A peeling or worn finish",
          description:
            "Flaking, patchy or worn-away stain and paint means the boards are no longer well covered.",
        },
        {
          title: "Dirty or discolored boards",
          description:
            "Dark spots, grime and green or black discoloration build up on decks that stay damp.",
        },
        {
          title: "A dry, rough surface",
          description:
            "If water soaks in instead of beading up, or the boards look dry and thirsty, the finish has likely worn thin.",
        },
      ],
    },
    benefits: {
      title: "Why restore and stain your deck",
      items: [
        {
          title: "Helps protect the wood",
          description:
            "A fresh finish helps shield boards, railings and steps from sun, rain and snow.",
        },
        {
          title: "Renews the look",
          description:
            "Faded, blotchy or dirty wood gets a consistent, refreshed color, the change our before-and-after photos show.",
        },
        {
          title: "Makes the space usable again",
          description:
            "A clean, finished deck is easier to enjoy and makes the back of the house look cared for.",
        },
      ],
    },
    surfaces: {
      title: "What we restore and stain",
      items: [
        "Deck floors and boards",
        "Railings and balusters",
        "Steps and stairs",
        "Lattice and trim around the deck",
      ],
    },
    prep: {
      title: "Preparation and staining considerations",
      paragraphs: [
        "A finish can only look as good as the surface under it. Dirt, mildew and old, failing finish have to be dealt with first, and the wood needs to be dry before anything goes on. Cleaning often starts with [pressure washing](/services/pressure-washing/), which is why our gallery includes photos of decks being washed.",
        "The finish itself is a choice too. Some stains let the grain show through and others give a more uniform color, and the right one depends on the age and condition of the boards and the look you want. Weather matters as well: Erie's mix of wet, cold and warm seasons means a deck needs a dry stretch for the work to go well, so timing is something we'll talk through with you.",
      ],
    },
    related: {
      title: "Services that go with deck restoration",
      items: [
        {
          key: "pressureWashing",
          blurb: "Clean decks, patios, siding and driveways before refinishing or on their own.",
        },
        {
          key: "exterior",
          blurb: "Refresh siding, trim and doors so the whole back of the house matches.",
        },
        {
          key: "residential",
          blurb: "Plan deck work together with interior and exterior painting for your home.",
        },
      ],
    },
    gallery: [],
    projects: {
      title: "Deck Projects, Before and After",
      description:
        "Past deck projects from Fernandez Painting & Pressure Washing. Browse the full set in the project gallery.",
      items: [DECK_1, DECK_3, DECK_4, DECK_2],
    },
    introPhoto: PHOTOS.gDeckWash,
    faqs: [
      {
        q: "Are deck restoration and deck staining the same service?",
        a: "They go together. Restoration is about bringing a weathered deck back by cleaning it and getting the wood ready, and staining is the finish that goes on afterward. We offer both under one service, and you can tell us what you're hoping for when you request a free estimate.",
      },
      {
        q: "How do I know if my deck needs restoring?",
        a: "Common signs include graying or faded wood, a peeling or worn finish, dirty or discolored boards and a rough, dry-looking surface. If you're not sure, call and describe what you see.",
      },
      {
        q: "Do you clean the deck before staining?",
        a: "Cleaning is part of getting a deck ready, and [pressure washing](/services/pressure-washing/) decks is one of our services. How a particular deck is cleaned depends on the wood, so we'll talk through it with you.",
      },
      {
        q: "When is the best time to stain a deck?",
        a: "Stain needs dry wood and dry weather, so the work is best planned for a stretch of dry days. We'll talk through timing with you when we follow up.",
      },
      {
        q: "Do you repair or replace damaged deck boards?",
        a: "Our deck service is about cleaning, restoring and staining. If boards are rotted, loose or structurally damaged, mention it when you request a free estimate and we'll tell you what we can and can't help with.",
      },
      {
        q: "Do you offer free estimates for deck work?",
        a: "Yes, our estimates are free. Call (814) 812-1759 or use the free estimate form, and tell us about your deck and what you'd like done. We also serve the communities listed on our [service area](/service-area/) page.",
      },
    ],
    cta: {
      title: "Ready to Refresh Your Deck?",
      body: "Tell us about your deck and what you'd like done. Request your free estimate and we'll follow up to talk through the details.",
    },
    photo: PHOTOS.svcDeck,
  },

  gutterCleaning: {
    slug: "gutter-cleaning",
    path: "/services/gutter-cleaning/",
    title: "Gutter Cleaning",
    h1: "Gutter Cleaning Services in Erie, PA",
    eyebrow: "Gutter Cleaning",
    metaTitle: "Gutter Cleaning in Erie, PA | Fernandez Painting",
    metaDescription:
      "Gutter cleaning in Erie, PA. Leaves and debris cleared so rain and snowmelt drain properly. Locally owned, insured and ready to help. Free estimates.",
    shortDescription:
      "Gutter cleaning that clears out leaves and debris so rain and snowmelt can drain the way they should, for properties in Erie and nearby communities.",
    cardDescription:
      "Clear leaves and debris from your gutters so rainwater and snowmelt can drain the way it should.",
    intro: {
      title: "Keeping water moving away from your home",
      paragraphs: [
        "Gutters work quietly until they don't. Leaves, twigs, grit and other debris collect in them, and once they're clogged, water has nowhere to go. Fernandez Painting & Pressure Washing offers gutter cleaning for properties in Erie and the surrounding communities.",
        "Gutter cleaning pairs naturally with our other exterior services. If you're already planning [exterior painting](/services/exterior-painting/) or [pressure washing](/services/pressure-washing/), mention your gutters when you request a free estimate so everything can be planned together.",
      ],
    },
    needs: {
      title: "Signs your gutters need cleaning",
      items: [
        {
          title: "Water spilling over the edges",
          description:
            "During rain, water pours over the sides instead of flowing through the gutter and out the downspout.",
        },
        {
          title: "Debris you can see",
          description:
            "Leaves, packed debris or even sprouting weeds along the gutter line are an obvious sign.",
        },
        {
          title: "Streaks below the gutters",
          description:
            "Dirty streaks or stains on siding and trim under the gutters often come from water overflowing.",
        },
        {
          title: "Water pooling beside the house",
          description:
            "Puddles along the foundation after a rain can mean water isn't draining where it should.",
        },
      ],
    },
    benefits: {
      title: "Why clean gutters matter",
      items: [
        {
          title: "Proper drainage",
          description:
            "Clear gutters carry water away from the roofline, siding and foundation instead of letting it spill where it shouldn't.",
        },
        {
          title: "Protects your exterior",
          description:
            "Overflowing water can stain siding and trim and, over time, contribute to peeling paint, one more reason gutter cleaning pairs well with painting.",
        },
        {
          title: "Fewer seasonal surprises",
          description:
            "Staying on top of cleaning means fewer problems when heavy rain or snowmelt arrives.",
        },
      ],
    },
    surfaces: {
      title: "What gutter cleaning covers",
      items: [
        "Removing leaves and packed debris",
        "Clearing silt and grit from the gutter troughs",
        "Gutters on homes in Erie and nearby communities",
        "Cleaning planned alongside other exterior work",
      ],
    },
    prep: {
      title: "Seasonal maintenance for Erie-area properties",
      paragraphs: [
        "Erie-area homes deal with a lot of water: spring rain, summer storms, falling leaves in autumn and lake-effect snow through the winter. Gutters tend to fill up once the leaves come down, so many homeowners clean them in the fall and again in spring after the winter thaw. Gutters packed with debris can also hold water that freezes in cold weather, which is a good reason to clear them before winter.",
        "How often your gutters need attention depends on the trees around your property and your roofline. Homes under mature trees may collect debris faster than homes on open lots, so we'll talk through what makes sense for yours when we follow up.",
      ],
    },
    related: {
      title: "Services that go with gutter cleaning",
      items: [
        {
          key: "exterior",
          blurb: "Repaint siding, trim and doors once the gutters above them are clear.",
        },
        {
          key: "pressureWashing",
          blurb: "Wash siding, decks, patios and driveways in the same visit to your property.",
        },
        {
          key: "residential",
          blurb: "Plan gutter cleaning together with interior and exterior painting for your home.",
        },
      ],
    },
    gallery: [],
    faqs: [
      {
        q: "How often should gutters be cleaned?",
        a: "It depends on the trees around your property, but many Erie-area homeowners clean gutters in the fall after the leaves drop and again in spring. If you're not sure what suits your home, ask when you request a free estimate.",
      },
      {
        q: "How do I know if my gutters are clogged?",
        a: "Water spilling over the edges during rain, visible debris or weeds in the gutters, streaks on the siding below them and water pooling beside the house are all common signs.",
      },
      {
        q: "Do you repair or replace gutters?",
        a: "Our gutter service is cleaning. If you've noticed damage along with the clogging, mention it when you request a free estimate and we'll tell you what we can help with.",
      },
      {
        q: "Can gutter cleaning be combined with other services?",
        a: "Yes. It pairs well with [exterior painting](/services/exterior-painting/) and [pressure washing](/services/pressure-washing/), and we can plan them together for the same property.",
      },
      {
        q: "Do you offer free estimates for gutter cleaning?",
        a: "Yes, our estimates are free. Call (814) 812-1759 or use the free estimate form, and tell us about your property. We serve the communities listed on our [service area](/service-area/) page.",
      },
    ],
    cta: {
      title: "Need Your Gutters Cleaned?",
      body: "Tell us about your property and we'll follow up to talk through the work and your free estimate.",
    },
  },
} satisfies Record<ServiceKey, Omit<ServiceConfig, "key">>;

// Apply per-client title/description overrides from site.config.json.
export const SERVICES = Object.fromEntries(
  Object.entries(BASE_SERVICES).map(([key, base]) => {
    const o = siteConfig.services.overrides[key as ServiceKey] ?? {};
    return [
      key,
      {
        key,
        ...base,
        ...(o.title ? { title: o.title } : {}),
        ...(o.shortDescription ? { shortDescription: o.shortDescription } : {}),
      },
    ];
  }),
) as Record<ServiceKey, ServiceConfig>;

export function isServiceEnabled(key: ServiceKey) {
  return siteConfig.services.enabled.includes(key);
}

// Ordered list for the header dropdown, footer links, and the home services grid.
// Only services enabled in site.config.json appear.
export const SERVICE_LIST: ServiceConfig[] = siteConfig.services.enabled.map((k) => SERVICES[k]);
