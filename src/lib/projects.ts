// ───────────────────────────────────────────────────────────────────────────
// Verified project groupings for the homepage showcase and /portfolio/.
// Only HIGH-confidence groupings live here (same property/room, clear stage
// order). Candidates that need client confirmation are documented in
// docs/project-inventory.md and deliberately NOT included. No locations,
// customer names, dates, or materials are claimed.
// ───────────────────────────────────────────────────────────────────────────
import { PHOTOS, type Photo } from "./photos";

export type Stage = {
  photo: Photo;
  /** Visible stage label. Must describe the photo accurately. */
  label: string;
  /** Overrides the photo's default alt text (used when a photo is re-used as a later stage). */
  alt?: string;
  /** Tone of the label chip. */
  tone: "before" | "progress" | "after";
};

export type ProjectService = { label: string; path: string };

export type Project = {
  id: string;
  title: string;
  /** Links to the matching service page. Omitted when no service page applies. */
  service?: ProjectService;
  /** One sentence about the visible change only. */
  description: string;
  stages: Stage[];
  /** "wide": full-width row on large screens (used for the portrait porch pair and the odd card out). */
  layout?: "wide";
};

const EXTERIOR: ProjectService = {
  label: "Exterior Painting",
  path: "/services/exterior-painting/",
};
const INTERIOR: ProjectService = {
  label: "Interior Painting",
  path: "/services/interior-painting/",
};
const DECK: ProjectService = {
  label: "Deck Restoration & Staining",
  path: "/services/deck-restoration-staining/",
};
const COMMERCIAL: ProjectService = {
  label: "Commercial Painting",
  path: "/services/commercial-painting/",
};

const before = (photo: Photo, label = "Before", alt?: string): Stage => ({
  photo,
  label,
  tone: "before",
  ...(alt ? { alt } : {}),
});
const progress = (photo: Photo, label: string, alt?: string): Stage => ({
  photo,
  label,
  tone: "progress",
  ...(alt ? { alt } : {}),
});
const after = (photo: Photo, label = "After", alt?: string): Stage => ({
  photo,
  label,
  tone: "after",
  ...(alt ? { alt } : {}),
});

// ── Before & After (two stages) ────────────────────────────────────────────
export const BRICK: Project = {
  id: "P-02",
  title: "Brick Exterior Painting Transformation",
  service: EXTERIOR,
  description:
    "Red brick with the windows and door taped off for painting, then finished in light gray with white trim and shutters.",
  stages: [before(PHOTOS.brickBefore), after(PHOTOS.brickAfter)],
};

export const STONE: Project = {
  id: "P-01",
  title: "Stone Front Color Transformation",
  service: EXTERIOR,
  description:
    "Mottled gray-and-white stone was painted a uniform charcoal, giving the front of the home a clean, consistent look.",
  stages: [before(PHOTOS.stoneBefore), after(PHOTOS.stoneAfter)],
};

export const RANCH: Project = {
  id: "P-03",
  title: "Ranch Home Siding Transformation",
  service: EXTERIOR,
  description:
    "Blue siding with patched spots was repainted light gray, with a white garage door and navy side door.",
  stages: [before(PHOTOS.ranchBefore), after(PHOTOS.ranchAfter)],
};

export const CAPE: Project = {
  id: "P-04",
  title: "Peeling Siding Repaint",
  service: EXTERIOR,
  description:
    "Peeling siding was scraped and taped for painting, then repainted, finishing with navy shutters and a white front door.",
  stages: [
    before(PHOTOS.capeBefore),
    after(
      PHOTOS.svcResidential,
      "After",
      "The same home with its siding repainted, navy shutters, a white front door, and trimmed shrubs",
    ),
  ],
};

export const STUCCO: Project = {
  id: "P-05",
  title: "Stucco Dormer Color Transformation",
  service: EXTERIOR,
  description:
    "Patched white stucco was repainted in tan, with white window trim and green shutters.",
  stages: [before(PHOTOS.stuccoBefore), after(PHOTOS.stuccoAfter)],
};

export const BLUE: Project = {
  id: "P-06",
  title: "House Siding Color Transformation",
  service: EXTERIOR,
  description: "Peeling, patchy gray siding was repainted bright blue with white trim.",
  stages: [before(PHOTOS.blueBefore), after(PHOTOS.blueAfter)],
};

export const TAUPE: Project = {
  id: "P-08",
  title: "Home Repaint with Black Shutters",
  service: EXTERIOR,
  description:
    "White siding with the windows masked for painting, then repainted in taupe with white trim and black shutters.",
  stages: [
    before(PHOTOS.taupeBefore),
    after(
      PHOTOS.about,
      "After",
      "The same home finished in taupe siding with white trim, black shutters, and a Fernandez yard sign",
    ),
  ],
};

export const PORCH: Project = {
  id: "P-07",
  title: "Porch Floor Painting Transformation",
  service: EXTERIOR,
  description:
    "A worn, peeling porch floor and its steps were repainted light gray beside white railings.",
  layout: "wide",
  stages: [before(PHOTOS.porchBefore), after(PHOTOS.porchAfter)],
};

export const BARN: Project = {
  id: "P-09",
  title: "Barn Repaint Transformation",
  service: EXTERIOR,
  description:
    "A faded, peeling red barn was repainted in fresh red with white trim and garage doors.",
  layout: "wide",
  stages: [before(PHOTOS.barnBefore), after(PHOTOS.barnAfter)],
};

// Decks: examples of previous work, linked to the deck restoration & staining service page.
export const DECK_1: Project = {
  id: "D-01",
  title: "Deck Color Transformation",
  service: DECK,
  description: "A weathered brown deck, steps, and railings were finished in gray.",
  stages: [before(PHOTOS.deck1Before), after(PHOTOS.deck1After)],
};

export const DECK_2: Project = {
  id: "D-02",
  title: "Backyard Deck Transformation",
  service: DECK,
  description: "Bare, weathered deck boards were finished in gray.",
  layout: "wide",
  stages: [before(PHOTOS.deck2Before), after(PHOTOS.deck2After)],
};

export const DECK_3: Project = {
  id: "D-03",
  title: "Deck Painting Transformation",
  service: DECK,
  description:
    "A weathered deck, with the siding taped and drop cloths down, was painted a deep burgundy.",
  stages: [before(PHOTOS.deck3Before), after(PHOTOS.deck3After)],
};

export const DECK_4: Project = {
  id: "D-04",
  title: "Deck Color Change",
  service: DECK,
  description: "A wood deck with work underway was finished in bold red with matching railings.",
  stages: [progress(PHOTOS.deck4Before, "Work underway"), after(PHOTOS.deck4After)],
};

// ── Stage by stage (two to three stages) ───────────────────────────────────
export const DINING: Project = {
  id: "S-01",
  title: "Dining Room: Wallpaper Removal to Painted Walls",
  service: INTERIOR,
  description:
    "Wallpaper removal with the windows masked, then wall prep, then finished brown walls with white trim.",
  stages: [
    before(PHOTOS.dining1, "Wallpaper removal"),
    progress(PHOTOS.dining2, "Prep underway"),
    after(PHOTOS.dining3, "Finished"),
  ],
};

export const COMMERCIAL_BUILDING: Project = {
  id: "S-02",
  title: "Commercial Building Exterior Painting",
  service: COMMERCIAL,
  description:
    "Peeling trim and columns on a stone office building, work underway on the entrance, and the finished building.",
  stages: [
    before(PHOTOS.commBefore),
    progress(PHOTOS.commProgress, "In progress"),
    after(
      PHOTOS.svcCommercial,
      "Completed",
      "The same stone office building from across the parking lot, with clean cream trim and white columns",
    ),
  ],
};

export const PREP_TO_FINISH: Project = {
  id: "S-03",
  title: "Exterior Repaint: Prep to Finished",
  service: EXTERIOR,
  description:
    "Windows and porch masked for painting, then the finished house with crisp white trim.",
  stages: [
    progress(PHOTOS.prepBefore, "Taped & prepped"),
    after(
      PHOTOS.svcExterior,
      "Completed",
      "The same house finished in dark blue-gray with white trim, a white-railed porch, and a front sunroom",
    ),
  ],
};

export const TRIM_TO_FINISH: Project = {
  id: "S-04",
  title: "Exterior Trim and Shutters: Prep to Finished",
  service: EXTERIOR,
  description: "Windows, door, and garage trim masked, then the finished home with black shutters.",
  stages: [progress(PHOTOS.tapeBefore, "Taped & prepped"), after(PHOTOS.tapeAfter, "Completed")],
};

/** Homepage showcase: strongest verified transformations. */
export const HOME_PROJECTS: Project[] = [
  BRICK,
  STONE,
  RANCH,
  {
    ...DINING,
    // Homepage shows the first and last stage only; the full sequence is on /portfolio/.
    stages: [DINING.stages[0]!, DINING.stages[2]!],
  },
];

export const BEFORE_AFTER_PROJECTS: Project[] = [
  BRICK,
  STONE,
  RANCH,
  CAPE,
  STUCCO,
  BLUE,
  TAUPE,
  DECK_1,
  DECK_3,
  DECK_4,
  PORCH,
  BARN,
  DECK_2,
];

export const STAGE_PROJECTS: Project[] = [DINING, PREP_TO_FINISH, TRIM_TO_FINISH];

// ON HOLD until Christian confirms the chronological order of S-02 (before →
// in progress → completed). Data and optimized assets are kept; to reinstate,
// add COMMERCIAL_BUILDING back into STAGE_PROJECTS (second position); the
// portfolio renders 3-stage projects full-width automatically.
export const HELD_PROJECTS: Project[] = [COMMERCIAL_BUILDING];

// ── Completed / in-action photos with no reliable "before" ─────────────────
export type GalleryPhoto = { photo: Photo; caption: string };

export const COMPLETED_EXTERIOR: GalleryPhoto[] = [
  { photo: PHOTOS.hero, caption: "Gray home with white trim" },
  { photo: PHOTOS.gColonial, caption: "White colonial home with green shutters" },
  { photo: PHOTOS.gAerial, caption: "White home with black shutters, aerial view" },
];

export const COMPLETED_INTERIOR_COMMERCIAL: GalleryPhoto[] = [
  { photo: PHOTOS.svcInterior, caption: "Dining area and kitchen" },
  { photo: PHOTOS.pInteriorKitchen, caption: "Kitchen and dining view" },
  { photo: PHOTOS.gOfficeHall, caption: "Commercial office hallway" },
  { photo: PHOTOS.gOfficeTeal, caption: "Commercial office with accent wall" },
];

export const PRESSURE_WASHING_ACTION: GalleryPhoto[] = [
  { photo: PHOTOS.svcPressure, caption: "Driveway cleaning with a surface cleaner" },
  { photo: PHOTOS.pPressureDriveway, caption: "Driveway pressure washing" },
  { photo: PHOTOS.pPressureSiding, caption: "House exterior wash" },
  { photo: PHOTOS.pPressurePatio, caption: "Pool patio cleaning" },
  { photo: PHOTOS.gDeckWash, caption: "Deck and patio cleaning" },
  { photo: PHOTOS.wallProgress, caption: "Commercial wall cleaning in progress" },
];
