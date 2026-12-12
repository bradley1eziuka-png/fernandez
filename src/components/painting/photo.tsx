import type { ImgHTMLAttributes } from "react";

import type { Photo } from "@/lib/photos";

// <img> with explicit dimensions (prevents layout shift) and srcset when the
// photo has more than one size. Pass `priority` for the single above-the-fold image.
export function PhotoImg({
  photo,
  priority = false,
  alt,
  ...rest
}: { photo: Photo; priority?: boolean } & Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "width" | "height"
>) {
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      width={photo.width}
      height={photo.height}
      alt={alt ?? photo.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
      {...rest}
    />
  );
}
