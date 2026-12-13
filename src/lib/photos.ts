// ───────────────────────────────────────────────────────────────────────────
// Authentic client photography. Dimensions/srcset come from
// src/config/photos.json (written by scripts/optimize-images.py); alt text is
// written here and describes only what is visible in each photo.
// ───────────────────────────────────────────────────────────────────────────
import data from "@/config/photos.json";

export type Photo = { src: string; width: number; height: number; srcSet?: string; alt: string };
export type PhotoKey = keyof typeof data;

const ALT: Record<PhotoKey, string> = {
  hero: "Two-story gray home with white trim and a landscaped front lawn",
  about: "Gray home with a Fernandez yard sign in the front yard",
  svcInterior:
    "Dining area and kitchen seen through an arched opening, with painted walls and white trim",
  svcExterior: "Two-story home with dark blue-gray siding, white trim, and a front sunroom",
  svcResidential:
    "Small gray-and-white home with navy shutters, a white front door, and trimmed shrubs",
  svcCommercial:
    "Stone office building with columns, green shutters, and cream-colored painted trim",
  svcPressure: "Worker cleaning a concrete driveway with a rotary surface cleaner",
  gDeckWash: "Workers pressure washing a wooden deck and concrete patio behind a home",
  pPressurePatio: "Worker pressure washing a patio beside a pool",
  pPressureSiding: "Worker using a pressure washer wand on the roof and siding of a house",
  pPressureDriveway: "Worker pressure washing a driveway",
  wallProgress:
    "Worker pressure washing a large white wall beside a water trailer; the upper left of the wall is visibly cleaner than the rest",
  pInteriorKitchen: "Kitchen with light wood cabinets and painted walls, seen from the dining area",
  gOfficeHall: "Office hallway with a teal accent wall and light gray walls",
  gOfficeTeal: "Office with a teal accent wall and light gray walls",
  gColonial: "White two-story colonial home with dark green shutters, set behind a large tree",
  gAerial: "Aerial view of a white home with black shutters, stone chimneys, and a gray roof",
  stoneBefore:
    "Stone-front cottage with mottled gray-and-white stone and black shutters, with a worker spraying near the entry",
  stoneAfter:
    "The same stone-front cottage with its stone painted a uniform charcoal gray, with white trim and black shutters",
  brickBefore:
    "Red brick two-story home with ladders against the wall and the windows and front door taped for painting",
  brickAfter:
    "The same home with its brick painted light gray, white shutters, and a wreath on the white front door",
  ranchBefore:
    "Blue ranch home with patched spots on the siding, a white garage door, and blue front steps",
  ranchAfter:
    "The same ranch home with light gray siding, a white garage door, a navy side door, and a Fernandez yard sign",
  capeBefore:
    "White Cape Cod home with peeling siding and the windows and door taped, with a painter on a ladder beside the entry",
  stuccoBefore:
    "White stucco dormer with patched areas beside the window and two ladders leaning against it",
  stuccoAfter: "The same dormer finished in tan with white window trim and green shutters",
  blueBefore:
    "Two-story house with peeling, patchy gray siding and a work van parked in the driveway",
  blueAfter:
    "The same house with bright blue siding, white trim, and a round window beside the porch",
  porchBefore:
    "Porch floor with worn, peeling boards and exposed orange-brown wood beside white railings",
  porchAfter: "Porch floor and steps painted light gray beside white railings",
  taupeBefore:
    "White home with windows masked in blue tape and plastic and new yellow wood steps at the front porch",
  dining1:
    "Dining room with wallpaper partly removed from the walls, windows masked with blue tape and plastic, and drop cloths on the floor",
  dining2:
    "The same dining room with most of the wallpaper removed, windows still masked, and paint supplies on drop cloths",
  dining3:
    "The same dining room finished with brown textured walls, white trim, built-in corner cabinets, and window blinds",
  commBefore:
    "Stone office building with columns and peeling white trim, with a painter at a window and ladders on the lawn",
  commProgress:
    "Painter on a ladder at the column entrance of the same building, with a pressure washer on the lawn",
  prepBefore: "Gray two-story house with the windows and porch masked in blue tape and plastic",
  tapeBefore:
    "Two-story home with a metal roof, taped windows and front door, and the garage door frame masked with paper",
  deck1Before:
    "Weathered brown wood deck with railings, steps, and white lattice behind a light blue house",
  deck1After: "The same deck, steps, railings, and lattice finished in gray",
  deck2Before: "Bare, weathered wood deck boards with a clothesline pole and a sunroom door behind",
  deck2After: "The same deck finished in gray, with a clothesline pole and steps",
  deck3Before:
    "Weathered wood deck with siding taped and plastic hung over the sliding door, drop cloths on the lawn, and tools nearby",
  deck3After: "The same deck finished in deep burgundy with matching railings beside the tan house",
  deck4Before:
    "Honey-colored wood deck with railings and steps beside a small sunroom, with a worker holding a spray wand",
  deck4After: "The same deck and steps finished in bold red with matching railings",
  barnBefore:
    "Two-story red barn with faded, peeling paint, a ladder against the front, and open garage bays",
  barnAfter:
    "The same barn finished in fresh red with white roof trim, white garage doors, and two men standing in front",
  tapeAfter:
    "The same home with light blue-gray siding, black shutters, a white garage door, and an orange front door",
};

const BASE = Object.fromEntries(
  (Object.keys(data) as PhotoKey[]).map((k) => [k, { ...data[k], alt: ALT[k] }]),
) as Record<PhotoKey, Photo>;

export const PHOTOS = {
  ...BASE,
  // The finished gray deck from the deck-color project, used on its own as the deck service
  // photo, so its alt text can't say "the same deck".
  svcDeck: {
    ...BASE.deck1After,
    alt: "Wood deck with railings, steps, and white lattice finished in gray beside a light blue house",
  },
} satisfies Record<string, Photo>;
