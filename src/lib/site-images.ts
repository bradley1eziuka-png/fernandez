// Centralized imagery. Photos live in /public/images (local, no external
// hosting) and are described in lib/photos.ts. Hero/about can be overridden
// per client in site.config.json → branding.images.
import { siteConfig, type ImageKey } from "@/config";
import { PHOTOS } from "./photos";

export const IMAGES = {
  hero: PHOTOS.hero.src,
  about: PHOTOS.about.src,
  ...siteConfig.branding.images,
} as Record<ImageKey, string>;
