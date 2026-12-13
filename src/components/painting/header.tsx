import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_PHONE_TEL, LOGO } from "@/lib/site-config";
import { SERVICE_LIST } from "@/lib/services-data";
import { ctaButton } from "./buttons";
import { Logo } from "./logo";

// Top-level nav links (absolute hashes so they resolve correctly from any
// route, including the service pages).
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/portfolio/" },
  { label: "Service Area", href: "/service-area/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid
            ? "bg-background/90 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.2)] backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
          <a href="/" className="flex items-center gap-3" aria-label={`${BUSINESS_NAME} — home`}>
            <Logo onDark={!solid} height={solid ? 48 : 40} />
            {LOGO.showName && (
              <span
                className={cn(
                  "font-display text-lg font-semibold tracking-tight transition-colors",
                  solid ? "text-primary" : "text-white",
                )}
              >
                {BUSINESS_NAME}
              </span>
            )}
          </a>

          <nav className="hidden items-center gap-8 xl:flex">
            <a
              href="/"
              className={cn(
                "text-sm font-medium transition-colors",
                solid
                  ? "text-foreground/80 hover:text-accent-text"
                  : "text-white/90 hover:text-accent",
              )}
            >
              Home
            </a>

            {/* Services dropdown — desktop */}
            <div className="group relative">
              <button
                type="button"
                className={cn(
                  "flex items-center gap-1.5 text-sm font-medium transition-colors",
                  solid
                    ? "text-foreground/80 hover:text-accent-text"
                    : "text-white/90 hover:text-accent",
                )}
              >
                Services
                <ChevronDown className="size-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="rounded-2xl border border-border bg-card p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.3)]">
                  {SERVICE_LIST.map((service) => (
                    <a
                      key={service.slug}
                      href={service.path}
                      className="block rounded-lg px-4 py-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-accent-text"
                    >
                      {service.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {NAV_LINKS.slice(1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  solid
                    ? "text-foreground/80 hover:text-accent-text"
                    : "text-white/90 hover:text-accent",
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 xl:flex">
            <a
              href={BUSINESS_PHONE_TEL}
              className={cn(
                "flex items-center gap-2 text-sm font-semibold transition-colors",
                solid ? "text-primary hover:text-accent-text" : "text-white hover:text-accent",
              )}
            >
              <Phone className="size-4 text-accent" />
              {BUSINESS_PHONE}
            </a>
            <a href="/#estimate" className={ctaButton({ variant: "gold", size: "sm" })}>
              Get a Free Estimate
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-lg transition-colors xl:hidden",
              solid ? "text-primary hover:bg-secondary" : "text-white hover:bg-white/10",
            )}
            aria-label="Open menu"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </header>

      {/* Rendered outside <header>: the header's backdrop-blur would otherwise become the
          containing block for this fixed overlay and collapse it to the header's height. */}
      {open && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            className="absolute inset-0 bg-primary/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-background shadow-2xl">
            <div className="flex h-20 items-center justify-between border-b border-border px-6">
              <span className="flex items-center gap-3 font-display text-lg font-semibold text-primary">
                <Logo height={40} /> {LOGO.showName && BUSINESS_NAME}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-lg text-foreground hover:bg-secondary"
                aria-label="Close menu"
              >
                <X className="size-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 overflow-y-auto px-4 py-6">
              <a
                href="/"
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3.5 text-base font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
              >
                Home
              </a>

              {/* Services dropdown — mobile (expandable) */}
              <div>
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  className="flex w-full items-center justify-between rounded-lg px-4 py-3.5 text-base font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
                  aria-expanded={servicesOpen}
                >
                  Services
                  <ChevronDown
                    className={cn(
                      "size-5 transition-transform duration-200",
                      servicesOpen && "rotate-180",
                    )}
                  />
                </button>
                {servicesOpen && (
                  <div className="ml-3 mt-1 space-y-1 border-l border-border pl-3">
                    {SERVICE_LIST.map((service) => (
                      <a
                        key={service.slug}
                        href={service.path}
                        onClick={() => {
                          setServicesOpen(false);
                          setOpen(false);
                        }}
                        className="block rounded-lg px-3 py-2.5 text-[0.95rem] font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-accent-text"
                      >
                        {service.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {NAV_LINKS.slice(1).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3.5 text-base font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto border-t border-border p-6">
              <a
                href={BUSINESS_PHONE_TEL}
                className="flex items-center justify-center gap-2 rounded-lg border border-border bg-secondary py-3.5 text-base font-semibold text-primary"
              >
                <Phone className="size-5 text-accent" />
                {BUSINESS_PHONE}
              </a>
              <a
                href="/#estimate"
                onClick={() => setOpen(false)}
                className={cn(ctaButton({ variant: "gold", size: "md" }), "mt-3 w-full")}
              >
                Get a Free Estimate
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
