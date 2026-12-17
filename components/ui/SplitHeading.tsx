"use client";

import { Fragment, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  /** Each entry renders on its own line. */
  lines: string[];
  className?: string;
  /** Word index (flattened across all lines) to tint orange. */
  accentWords?: number[];
  delay?: number;
  as?: "h1" | "h2" | "p";
};

/**
 * Word-by-word masked reveal. Used for the big editorial headlines.
 * Falls back to plain visible text when motion is reduced.
 */
export function SplitHeading({
  lines,
  className,
  accentWords = [],
  delay = 0,
  as: Tag = "h1",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-word]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(words, { y: 0, yPercent: 0, opacity: 1 });
      return;
    }

    // Normalise the SSR inline transform into GSAP's own y/yPercent channels,
    // otherwise the translateY(110%) it reads stays baked into `y`.
    gsap.set(words, { y: 0, yPercent: 110, opacity: 0 });

    const ctx = gsap.context(() => {
      gsap.to(words, {
        yPercent: 0,
        opacity: 1,
        duration: 1.15,
        ease: "expo.out",
        stagger: 0.075,
        delay,
      });
    }, el);
    return () => ctx.revert();
  }, [delay]);

  // Flatten first so each word has a stable global index without
  // mutating anything during render.
  let running = 0;
  const structured = lines.map((line) =>
    line.split(" ").map((word) => ({ word, index: running++ })),
  );

  return (
    <Tag ref={ref as never} className={cn(className)}>
      {structured.map((words, li) => (
        <span key={li} className="block overflow-hidden whitespace-nowrap pb-[0.08em]">
          {words.map(({ word, index }) => {
            const isAccent = accentWords.includes(index);
            return (
              <Fragment key={`${li}-${index}`}>
                <span
                  data-word
                  /* initial state is inline so GSAP's transform wins cleanly
                     (Tailwind v4 translate utilities use the `translate`
                     property, which would stack on top of GSAP's transform) */
                  style={{ transform: "translateY(110%)", opacity: 0 }}
                  className={cn(
                    "inline-block will-change-transform",
                    isAccent && "text-orange",
                  )}
                >
                  {word}
                </span>{" "}
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
