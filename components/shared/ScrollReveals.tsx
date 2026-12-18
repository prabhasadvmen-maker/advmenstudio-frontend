"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Tracked off the DOM: writing a marker attribute would be the very
 *  hydration hazard this component exists to avoid. */
const played = new WeakSet<Element>();

/**
 * Drives every element marked `className="rv"` (or `clip-reveal`) with a
 * `data-rv` attribute, so the sections themselves stay Server Components.
 *
 * Two deliberate choices:
 *
 * 1. IntersectionObserver, not a scroll/ticker loop — content must never be
 *    left invisible because frames are throttled (background tab, low-power
 *    mode, a paused compositor).
 * 2. The Web Animations API, not a class or attribute toggle — this markup is
 *    owned by React, and writing to it before the page segment has hydrated
 *    causes a hydration mismatch. A WAAPI animation with `fill: "forwards"`
 *    holds the final state without ever touching an attribute or inline style.
 */
export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-rv]"),
    );
    const pending = targets.filter((el) => !played.has(el));
    if (pending.length === 0) return;

    const play = (el: HTMLElement, delay: number) => {
      played.add(el);
      const masked = el.classList.contains("clip-reveal");
      const frames: Keyframe[] = masked
        ? [{ maskPosition: "0% 100%" }, { maskPosition: "0% 0%" }]
        : [
            { opacity: 0, transform: "translate3d(0, 16px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ];
      el.animate(frames, {
        duration: masked ? 800 : 600,
        delay,
        easing: EASE,
        fill: "forwards",
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          // Stagger is capped so a long list never leaves its tail waiting.
          play(el, Math.min(Number(el.dataset.rvDelay ?? 0), 180) + Math.min(i * 40, 160));
          i += 1;
        }
      },
      { rootMargin: "0px 0px 6% 0px", threshold: 0.01 },
    );

    pending.forEach((el) => observer.observe(el));

    // Keep the scrubbed GSAP timelines in step with the settled page height.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 260);

    return () => {
      observer.disconnect();
      window.clearTimeout(refresh);
    };
  }, [pathname]);

  // Without JS the resting state would hide everything, so opt out entirely.
  return (
    <noscript>
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".rv,.clip-reveal{opacity:1!important;transform:none!important;-webkit-mask-image:none!important;mask-image:none!important}",
        }}
      />
    </noscript>
  );
}
