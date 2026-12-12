#!/usr/bin/env python3
"""Build optimized website assets from the original client photos and logo.

Originals live in ../Images and ../fernandez-logo.png and are never modified.
Outputs:
  public/images/*.webp         website photos
  public/brand/*               optimized logo + favicons (derived from the logo)
  src/config/photos.json       dimensions / srcset for each photo key

Run from anywhere:  python3 scripts/optimize-images.py
Requires Pillow (not an npm dependency; this is a one-off asset step).
Crops only reframe a photo (to the display aspect or to exclude a licence
plate); nothing is retouched.
"""
import json
import os

from PIL import Image, ImageDraw, ImageOps

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SRC_DIR = os.path.abspath(os.path.join(ROOT, "..", "Images"))
LOGO_SRC = os.path.abspath(os.path.join(ROOT, "..", "fernandez-logo.png"))
OUT_DIR = os.path.join(ROOT, "public", "images")
BRAND_DIR = os.path.join(ROOT, "public", "brand")
MANIFEST = os.path.join(ROOT, "src", "config", "photos.json")

# key: (output name, original filename, crop (l, t, r, b) or None, widths, quality[, redactions])
# Crops only reframe (4:3 pairing, or to keep plates/people out of frame).
# `redactions` are pixel boxes (in ORIGINAL coordinates, applied before any crop)
# that mosaic a legible house number. Nothing else is retouched.
J = "-768x576.jpg"
PHOTOS = {
    # Hero, about, service cards (completed work or clearly recognizable service activity)
    "hero": ("home-hero-gray-home-white-trim", "443719786_1005317304488572_1929459874572971573_n" + J, None, [480, 768], 82),
    "about": ("about-home-with-fernandez-yard-sign", "372985425_839208671099437_1436211264934883393_n" + J, (0, 48, 640, 528), [640], 82),
    "svcInterior": ("service-interior-dining-room-kitchen", "IMG_6719-768x576.png", None, [768], 80),
    "svcExterior": ("service-exterior-blue-gray-home", "355147908_797604955259809_1653947753281298568_n-768x1024.jpg", (0, 190, 768, 766), [480, 768], 80),
    "svcResidential": ("service-residential-cape-cod-navy-shutters", "438221882_993192129034423_6744431902755481448_n" + J, None, [480, 768], 80, [(358, 279, 376, 290)]),
    "svcCommercial": ("service-commercial-colonial-office-building", "470214384_2056581941469633_1017127241696885128_n" + J, None, [480, 768], 80),
    "svcPressure": ("service-pressure-washing-driveway-surface-cleaner", "436260214_1002748011412168_6785722215659446423_n-768x1024.jpg", (0, 300, 768, 876), [768], 80),
    # Pressure washing in action
    "gDeckWash": ("gallery-pressure-washing-deck-and-patio", "436313048_1005412401145729_6242849139304911319_n" + J, None, [768], 80),
    "pPressurePatio": ("project-pressure-washing-patio", "442428553_1005578564462446_4620960800894732028_n-768x1024.jpg", None, [768], 80),
    "pPressureSiding": ("project-pressure-washing-siding-wand", "444485529_1011597527193883_2414567395191357246_n-768x1024.jpg", None, [768], 80),
    "pPressureDriveway": ("project-pressure-washing-driveway", "450820831_1041482394205396_3284537284356687420_n-768x1024.jpg", None, [768], 80),
    # Left half of the frame only: the cleaned-vs-uncleaned wall. The truck (which shows a trade number) is cropped out.
    "wallProgress": ("pressure-washing-commercial-wall-in-progress", "470177317_2056583501469477_131419341676038820_n-768x576-1.jpg", (0, 0, 430, 576), [430], 80),
    # Completed interiors / commercial / exterior without a reliable "before"
    "pInteriorKitchen": ("project-interior-kitchen-dining-view", "IMG_6720-768x576.png", None, [768], 80),
    "gOfficeHall": ("gallery-commercial-office-hallway", "472988591_2075779062883254_5680330690451920999_n.webp", None, [720], 80),
    "gOfficeTeal": ("gallery-commercial-office-teal-accent-wall", "473027609_2075766842884476_3104330985020049984_n.webp", None, [720], 80),
    "gColonial": ("gallery-exterior-white-colonial-green-shutters", "Screenshot-2025-01-09-at-4.12.33*768x577.png", None, [768], 80),
    "gAerial": ("gallery-exterior-white-home-stone-chimneys-aerial", "View-recent-photos-1.png", None, [], 80),
    # ── Before / after pairs (every pair shares one aspect ratio) ──
    "stoneBefore": ("stone-cottage-before", "449967918_1035484318138537_5538980545111670088_n" + J, None, [480, 768], 80),
    "stoneAfter": ("stone-cottage-after", "449745524_1035484374805198_2326609257418627922_n" + J, None, [480, 768], 80),
    "brickBefore": ("brick-home-before", "IMG_5122-1024x768.jpg", None, [480, 768], 80, [(574, 394, 590, 430)]),
    "brickAfter": ("brick-home-after", "IMG_5128-768x576.jpg", None, [480, 768], 80, [(422, 359, 444, 374)]),
    "ranchBefore": ("ranch-home-before", "440408554_996382955382007_1595961208149880290_n-1" + J, None, [480, 768], 80),
    "ranchAfter": ("ranch-home-after", "438301000_996382975382005_4308247436782476412_n-1" + J, None, [480, 768], 80),
    "capeBefore": ("cape-cod-home-before", "472757648_2075779126216581_324403881727879713_n-1" + J, None, [480, 768], 80),
    "stuccoBefore": ("stucco-dormer-before", "340631361_275722591453364_812491826766816412_n-768x1024.jpg", (0, 90, 768, 666), [480, 768], 80),
    "stuccoAfter": ("stucco-dormer-after", "340654629_777098330296545_4110522477974761768_n" + J, (132, 15, 612, 375), [480], 80),
    "blueBefore": ("blue-house-before", "357047656_803056341381337_6353909308923319099_n.jpg", None, [480, 768], 80),
    "blueAfter": ("blue-house-after", "359507052_810302670656704_9036422474528862922_n-768x1024.jpg", (0, 150, 768, 726), [480, 768], 80),
    "porchBefore": ("porch-floor-before", "470183053_2056309874830173_4577260557204472186_n-1.webp", None, [480, 720], 80),
    "porchAfter": ("porch-floor-after", "470195265_2056309638163530_8939515285899540082_n-1.webp", None, [480, 720], 80),
    "taupeBefore": ("home-repaint-before", "373564982_839208707766100_5992701363101806481_n" + J, None, [480, 640], 80),
    # ── Decks and barn (client authorized; deck pairs are examples of past work) ──
    "deck1Before": ("deck-color-before-weathered-brown", "187900888_1188476994946803_6527626633853078819_n" + J, None, [480, 768], 80),
    "deck1After": ("deck-color-after-gray", "189200498_1188477018280134_8725117925588803024_n-1" + J, None, [480, 768], 80),
    "deck2Before": ("backyard-deck-before-bare-weathered", "295099343_1481088185685681_3872255808614186093_n-1.webp", None, [480, 720], 80),
    "deck2After": ("backyard-deck-after-gray", "105280374_955790448215460_3171606592642691426_n.webp", None, [480, 720], 80),
    # 3:2 originals reframed to 4:3 (sides trimmed) so the pair aligns with the other cards.
    "deck3Before": ("deck-painting-before-taped-prep", "311064410_612476027106037_4273597063412391700_n-768x512.jpg", (42, 0, 725, 512), [480, 683], 80),
    "deck3After": ("deck-painting-after-burgundy", "310698123_612476033772703_7018460378261022221_n-768x512.jpg", (42, 0, 725, 512), [480, 683], 80),
    "deck4Before": ("deck-work-underway-honey-wood", "473543879_2077980305996463_6322143999004587829_n-768x1024.jpg", (0, 300, 768, 876), [480, 768], 80),
    "deck4After": ("deck-after-red", "473590272_2077980212663139_9159283467877527880_n" + J, None, [480, 768], 80),
    "barnBefore": ("barn-before-faded-peeling-red", "194808270_1196836774110825_2367372751809383013_n.jpg", None, [480, 720], 80),
    "barnAfter": ("barn-after-fresh-red-white-trim", "195036430_1199523903842112_475491185278473037_n.jpg", None, [480, 720], 80),
    # ── Multi-stage sequences ──
    "dining1": ("dining-room-stage-1-wallpaper-removal", "IMG_6699-768x576.png", None, [480, 768], 80),
    "dining2": ("dining-room-stage-2-prep", "IMG_6702-768x576.png", None, [480, 768], 80),
    "dining3": ("dining-room-stage-3-finished", "IMG_6717-768x576.png", None, [480, 768], 80),
    "commBefore": ("commercial-building-stage-1-peeling-trim", "473175958_2077128649414962_8051979436837006097_n" + J, None, [480, 768], 80),
    "commProgress": ("commercial-building-stage-2-in-progress", "470184813_2056324774828683_5686307361166482172_n" + J, None, [480, 768], 80),
    "prepBefore": ("exterior-repaint-taped-and-prepped", "354518811_794787395541565_6993792317682832779_n" + J, None, [480, 768], 80),
    "tapeBefore": ("exterior-trim-taped-and-prepped", "367998661_831336711886633_7803190176877036471_n" + J, None, [480, 768], 80, [(396, 278, 428, 303)]),
    "tapeAfter": ("exterior-trim-finished", "367998322_831336721886632_6771266362348523392_n" + J, None, [480, 768], 80, [(345, 328, 376, 354), (410, 311, 424, 324)]),
}

# `capeAfter` is the same photo as the residential service card.
# `commAfter` is the same photo as the commercial service card; `prepAfter` as `svcExterior`.


def resolve(name):
    # The macOS screenshot filename contains a non-breaking space; allow a * wildcard.
    if "*" not in name:
        return os.path.join(SRC_DIR, name)
    pre, post = name.split("*")
    for f in os.listdir(SRC_DIR):
        if f.startswith(pre) and f.endswith(post):
            return os.path.join(SRC_DIR, f)
    raise FileNotFoundError(name)


def load(name):
    im = ImageOps.exif_transpose(Image.open(resolve(name)))
    return im.convert("RGB")


def build_photos():
    os.makedirs(OUT_DIR, exist_ok=True)
    manifest = {}
    kept = set()
    for key, spec in PHOTOS.items():
        out, fname, crop, widths, quality = spec[:5]
        redact = spec[5] if len(spec) > 5 else []
        im = load(fname)
        for box in redact:  # mosaic house numbers only (see header note)
            region = im.crop(box)
            small = region.resize((max(1, region.width // 7), max(1, region.height // 7)), Image.BILINEAR)
            im.paste(small.resize(region.size, Image.NEAREST), box[:2])
        if crop:
            im = im.crop(crop)
        full_w, full_h = im.size
        widths = widths or [full_w]
        entries = []
        for w in widths:
            w = min(w, full_w)  # never upscale
            h = round(full_h * w / full_w)
            scaled = im if w == full_w else im.resize((w, h), Image.LANCZOS)
            suffix = f"-{w}" if len(widths) > 1 else ""
            path = f"{out}{suffix}.webp"
            kept.add(path)
            scaled.save(os.path.join(OUT_DIR, path), "WEBP", quality=quality, method=6)
            entries.append((w, h, path))
        w, h, path = entries[-1]
        manifest[key] = {
            "src": f"/images/{path}",
            "width": w,
            "height": h,
            **({"srcSet": ", ".join(f"/images/{p} {ww}w" for ww, _, p in entries)} if len(entries) > 1 else {}),
        }
        print(f"{key:24s} {fname[:40]:40s} -> {path} ({w}x{h})")
    # Remove optimized photos that are no longer referenced (originals are never touched).
    for f in os.listdir(OUT_DIR):
        if f.endswith(".webp") and f not in kept:
            os.remove(os.path.join(OUT_DIR, f))
            print("removed unreferenced", f)
    with open(MANIFEST, "w") as f:
        json.dump(manifest, f, indent=2)
        f.write("\n")


def build_og():
    # Social-share image: hero photo as JPEG at native size (no upscaling).
    load(PHOTOS["hero"][1]).save(os.path.join(OUT_DIR, "og-home.jpg"), "JPEG", quality=85, optimize=True)


def build_brand():
    os.makedirs(BRAND_DIR, exist_ok=True)
    logo = Image.open(LOGO_SRC).convert("RGBA")
    lw, lh = logo.size  # 2879 x 804, aspect preserved in every output
    for w in (640, 1280):
        h = round(lh * w / lw)
        logo.resize((w, h), Image.LANCZOS).save(
            os.path.join(BRAND_DIR, f"fernandez-logo-{w}.png"), optimize=True
        )
    # Favicon: the brush/house mark only (left part of the logo), on a white
    # rounded square so it stays legible on dark browser chrome. The mark itself
    # is not recoloured or redrawn.
    mark = logo.crop((0, 0, 530, lh))
    size = 512
    tile = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(tile).rounded_rectangle((0, 0, size - 1, size - 1), radius=96, fill=(255, 255, 255, 255))
    scale = (size * 0.80) / mark.height
    m = mark.resize((round(mark.width * scale), round(mark.height * scale)), Image.LANCZOS)
    tile.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
    for s, name in ((512, "favicon-512.png"), (180, "apple-touch-icon.png"), (48, "favicon-48.png"), (32, "favicon-32.png")):
        tile.resize((s, s), Image.LANCZOS).save(os.path.join(BRAND_DIR, name), optimize=True)
    tile.resize((48, 48), Image.LANCZOS).save(os.path.join(BRAND_DIR, "favicon.ico"), sizes=[(48, 48), (32, 32), (16, 16)])
    print("logo + favicons written to public/brand")


if __name__ == "__main__":
    build_photos()
    build_og()
    build_brand()
