"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";

const EASE = [0.83, 0, 0.17, 1] as const;

/**
 * Branded entry curtain. Renders in the server HTML so there is no flash of
 * unstyled content, removes itself as soon as the page is interactive, and is
 * skipped entirely for reduced-motion visitors and when JS is unavailable.
 */
export function Preloader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reduced-motion visitors never see the curtain (CSS hides it immediately)
    // and their scroll is never locked.
    if (!reduced) document.body.style.overflow = "hidden";

    const DURATION = reduced ? 0 : 1150;
    const start = performance.now();
    let frame = 0;

    // Progress read-out (cosmetic).
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setProgress(t);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // Guaranteed exit — never depends on animation frames firing.
    const timer = window.setTimeout(() => {
      setProgress(1);
      setDone(true);
    }, DURATION);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <>
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: "#advmen-preloader{display:none!important}" }} />
      </noscript>

      <AnimatePresence>
        {!done ? (
          <motion.div
            id="advmen-preloader"
            key="preloader"
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="flex flex-col items-center gap-7 px-6">
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: "22%", opacity: 0, scale: 0.94 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Logo height={56} priority />
                </motion.div>
              </div>

              <div className="mt-2 h-px w-[min(260px,60vw)] overflow-hidden bg-ink/10">
                <div
                  className="h-full bg-orange"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>

              <span className="font-mono text-[0.625rem] uppercase tracking-[0.3em] text-grey">
                Loading {String(Math.round(progress * 100)).padStart(3, "0")}
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
