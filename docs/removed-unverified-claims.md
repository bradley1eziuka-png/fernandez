# Removed unverified claims

The Pennsylvania Home Improvement Contractor Registration number **PA130238** was supplied by the client but could not be independently verified (the Attorney General's online search is bot-protected and the Attorney General's documents describe an outage affecting the online lookup). Until it is verified, nothing on the public site, in the page source or in structured data mentions a registration. The number is still stored in `src/config/site.config.json` (`business.contractorRegistration`) so it is not lost.

Insurance (Erie Insurance, workers' compensation), established 2015, free estimates and 24/7 availability are separate client-confirmed facts and are unchanged.

## What was removed, and where

| # | Location | Removed text |
|---|---|---|
| 1 | Homepage FAQ "Are you insured?" (`site.config.json`, `content.faqs`) | ` We are also registered as a Pennsylvania home improvement contractor (#PA130238).` appended to the answer |
| 2 | Homepage "Why Choose Us" card "Insured, With Workers' Compensation" (`why-choose-us.tsx`) | ` Registered as a Pennsylvania home improvement contractor (#PA130238).` |
| 3 | Footer (`footer.tsx`) | The line `Pennsylvania Home Improvement Contractor Registration #PA130238` |
| 4 | About page (`about.tsx`) | The section eyebrow "Insured & Registered" (now "Insured") and the third card "Registered in Pennsylvania" with the text `Pennsylvania Home Improvement Contractor Registration #PA130238.` (the section is now two cards) |
| 5 | Residential service FAQ "Are you insured?" (`services-data.ts`) | ` We are also registered as a Pennsylvania home improvement contractor (#PA130238).` |
| 6 | Commercial service page, third intro paragraph (`services-data.ts`) | ", carries workers' compensation coverage and is registered as a Pennsylvania home improvement contractor (#PA130238)." (now "...insured through Erie Insurance and carries workers' compensation coverage.") |
| 7 | Structured data (`seo.ts`) | The `identifier` PropertyValue (`propertyID: "Pennsylvania Home Improvement Contractor Registration"`, `value: "PA130238"`) on the HousePainter entity |

Items 2 to 7 are code paths gated by one flag and return by themselves. Item 1 is plain JSON text and must be re-added by hand.

## How to restore once verified
1. Verify the number: the client's registration certificate or confirmation letter, or the Pennsylvania Attorney General's Home Improvement Contractor Registration office (717-772-2425), or the online search once it is available.
2. In `src/config/site.config.json` set `business.contractorRegistrationVerified` to `true`. This restores items 2 to 7.
3. Restore item 1 by changing the homepage FAQ "Are you insured?" answer back to: `Yes. Fernandez Painting & Pressure Washing is insured through Erie Insurance and carries workers' compensation coverage. We are also registered as a Pennsylvania home improvement contractor (#PA130238).`
4. Always call it a **registration**. Never write "licensed" or "licence".
5. Run `npm run typecheck`, `npm run lint`, `npm run check`, rebuild and redeploy.
