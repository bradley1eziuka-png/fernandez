import { useEffect, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";

import { initScrollReveal } from "@/lib/reveal";
import { Header } from "./header";
import { Footer } from "./footer";

// Shared chrome (sticky header + footer) used by the homepage and every
// service page so the whole site feels like one cohesive template.
export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  // (Re)start scroll-reveal for the page that just rendered.
  useEffect(() => initScrollReveal(), [pathname]);
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
