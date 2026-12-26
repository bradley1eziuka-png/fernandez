// Scroll-reveal: content fades in and rises ~24px as it enters the viewport, once.
//
// Markup: add `data-reveal` to any element that sits below the first screen.
// Do NOT add it to the homepage hero, the page header, or the estimate form.
//
// Safety:
//  - Content is only hidden when REVEAL_BOOT_SCRIPT has run (adds `js-reveal` to <html>),
//    so with JavaScript off the page renders fully visible.
//  - If React hasn't started the observer within 4s the script adds `reveal-off`,
//    which shows everything.
//  - prefers-reduced-motion users never get `js-reveal`, so nothing is hidden or animated.
//  - Only opacity and transform animate, so layout never shifts.

export const REVEAL_BOOT_SCRIPT =
  "(function(){try{var d=document.documentElement;" +
  'if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;' +
  'd.classList.add("js-reveal");' +
  'setTimeout(function(){if(!window.__revealReady)d.classList.add("reveal-off")},4000)' +
  "}catch(e){}})()";

const STAGGER_MS = 100;
const MAX_STAGGER_STEPS = 4;

type RevealWindow = Window & { __revealReady?: boolean };

// Observes every [data-reveal] element on the page. Returns a cleanup function.
export function initScrollReveal(): () => void {
  if (typeof window === "undefined") return () => {};
  const root = document.documentElement;
  if (!root.classList.contains("js-reveal")) return () => {}; // reduced motion, or boot script absent
  const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  const show = (el: HTMLElement, delay: number) => {
    if (delay) el.style.setProperty("--reveal-delay", `${delay}ms`);
    el.setAttribute("data-revealed", "1");
  };

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => show(el, 0));
    (window as RevealWindow).__revealReady = true;
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      // Elements entering together (a row of cards) reveal in reading order, 100ms apart.
      const entering = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => {
          const A = a.boundingClientRect;
          const B = b.boundingClientRect;
          return Math.round(A.top) - Math.round(B.top) || A.left - B.left;
        });
      entering.forEach((entry, i) => {
        show(entry.target as HTMLElement, Math.min(i, MAX_STAGGER_STEPS) * STAGGER_MS);
        io.unobserve(entry.target);
      });
      // Already scrolled past (anchor jump, restored scroll position): show without animating.
      entries.forEach((entry) => {
        if (!entry.isIntersecting && entry.boundingClientRect.bottom < 0) {
          (entry.target as HTMLElement).setAttribute("data-revealed", "instant");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  targets.forEach((el) => {
    if (!el.hasAttribute("data-revealed")) io.observe(el);
  });
  (window as RevealWindow).__revealReady = true;
  return () => io.disconnect();
}
