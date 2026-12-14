# Confirmed business information

Source: Chris (owner), confirmed directly. All values live in `src/config/site.config.json` (`business` and `services`) so they stay consistent across the site.

| Fact | Config key | Where it appears | Notes |
|---|---|---|---|
| Established 2015 | `business.foundingYear` | Hero trust line, Why Choose Us, homepage About, About page, footer blurb, JSON-LD `foundingDate` | Written as "Established in 2015" / "since 2015", never as a number of years |
| Pennsylvania Home Improvement Contractor Registration #PA130238 | `business.contractorRegistration`, `business.contractorRegistrationVerified` (false) | **Currently hidden everywhere** (see `docs/removed-unverified-claims.md`). When verified: Why Choose Us, About, footer, commercial and residential FAQs, JSON-LD `identifier` | A registration, not a trade licence. Never write "licensed". **Not independently verified**: set the flag to true only after verification |
| Insured through Erie Insurance | `business.insurance` | Why Choose Us, About, footer, FAQs, commercial page | No coverage amounts, bonding, certificates of insurance or OSHA claims |
| Workers' compensation | `business.insurance.workersCompensation` | same | same |
| Free estimates | `business.freeEstimates` | Every estimate CTA, form heading, FAQs, meta descriptions | No "instant", "no obligation" or response-time claims |
| Available 24/7 | `business.available247`, `business.hours` | Footer, contact page, homepage contact block, FAQ, JSON-LD `openingHoursSpecification` | Availability only: not emergency service, immediate dispatch or round-the-clock on-site work |
| Deck restoration and staining | `services.enabled` (`deckRestoration`) | /services/deck-restoration-staining/ | No structural repair, board replacement or carpentry |
| Gutter cleaning | `services.enabled` (`gutterCleaning`) | /services/gutter-cleaning/ | No installation, replacement, repair, guards or roof cleaning |

## Open items for Chris
- Photos: gutter cleaning (none exist), plus drywall, texture and texture-matching examples from earlier.
- Confirm the registration number is current and exactly as shown.
- Confirm whether gutter cleaning applies to commercial properties (the page does not say).
- Confirm whether "Available 24/7" should also appear on Google Business Profile with the same meaning.
- Original Facebook video URL (see the video options in the project report).
