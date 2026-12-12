import { Paintbrush } from "lucide-react";

import { cn } from "@/lib/utils";
import { BUSINESS_NAME, LOGO } from "@/lib/site-config";

// Business logo. The supplied logo has black lettering on a transparent
// background, so on dark surfaces (transparent header over the hero, navy
// footer) it sits on a white plate instead of being recoloured. With no logo
// set in site.config.json → branding.logo, the master paintbrush mark shows.
export function Logo({
  className,
  onDark = false,
  height = 44,
}: {
  className?: string;
  onDark?: boolean;
  // Rendered height in px; width follows the logo's own aspect ratio.
  height?: number;
}) {
  if (LOGO.src) {
    const ratio = LOGO.width && LOGO.height ? LOGO.width / LOGO.height : undefined;
    const img = (
      <img
        src={LOGO.src}
        srcSet={LOGO.src2x ? `${LOGO.src} 1x, ${LOGO.src2x} 2x` : undefined}
        alt={LOGO.alt || `${BUSINESS_NAME} logo`}
        width={ratio ? Math.round(height * ratio) : undefined}
        height={height}
        style={{ height, width: ratio ? Math.round(height * ratio) : "auto" }}
        className="max-w-none shrink-0 object-contain"
        decoding="async"
      />
    );
    return onDark ? (
      <span
        className={cn(
          "inline-flex shrink-0 rounded-lg bg-white px-2.5 py-1.5 shadow-sm",
          className,
        )}
      >
        {img}
      </span>
    ) : (
      <span className={cn("inline-flex shrink-0", className)}>{img}</span>
    );
  }
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary shadow-sm",
        className,
      )}
    >
      <Paintbrush className="size-5" />
    </span>
  );
}
