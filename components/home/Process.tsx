"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/process";
import { LoopVideo } from "@/components/ui/LoopVideo";

/**
 * Scroll-scrubbed production timeline.
 * The connecting line draws as you scroll; each step lifts in on entry.
 */
export function Process() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const bar = line.current;
    if (!el || !bar) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(bar, { scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 65%",
            end: "bottom 85%",
            scrub: 0.6,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
        gsap.from(step, {
          y: 52,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: step, start: "top 82%", once: true },
        });
        const dot = step.querySelector("[data-dot]");
        if (dot) {
          gsap.from(dot, {
            scale: 0,
            duration: 0.7,
            ease: "back.out(2)",
            scrollTrigger: { trigger: step, start: "top 78%", once: true },
          });
        }
      });

      ScrollTrigger.refresh();
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="How we work"
          title={
            <>
              From idea to <span className="text-orange">final frame.</span>
            </>
          }
          intro="A production process designed so you always know what happens next — and never wonder where your project stands."
          align="center"
          className="mb-16 md:mb-24"
        />

        <div ref={root} className="relative mx-auto max-w-5xl">
          {/* spine */}
          <div className="absolute left-[27px] top-2 hidden h-[calc(100%-2rem)] w-px bg-line md:left-1/2 md:block md:-translate-x-1/2">
            <span
              ref={line}
              className="absolute inset-x-0 top-0 h-full origin-top bg-orange"
            />
          </div>

          <ol className="flex flex-col gap-12 md:gap-20">
            {processSteps.map((step, i) => (
              <li
                key={step.index}
                data-step
                className="relative grid gap-6 md:grid-cols-2 md:items-center md:gap-14"
              >
                {/* dot */}
                <span
                  data-dot
                  className="absolute left-0 top-1 z-10 grid size-14 place-items-center rounded-full border border-line bg-white font-mono text-xs tracking-[0.08em] text-orange shadow-[var(--shadow-soft)] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                >
                  {step.index}
                </span>

                <div
                  className={
                    i % 2 === 0
                      ? "pl-20 md:order-1 md:pl-0 md:pr-16 md:text-right"
                      : "pl-20 md:order-2 md:pl-16 md:pr-0"
                  }
                >
                  <h3 className="display-md mb-3 text-[1.6rem] md:text-[2.1rem]">
                    {step.title}
                  </h3>
                  <p className="lede text-[0.9375rem]">{step.description}</p>
                  <ul
                    className={`mt-4 flex flex-col gap-2 text-[0.8125rem] leading-relaxed text-ink-60 ${
                      i % 2 === 0 ? "md:items-end" : ""
                    }`}
                  >
                    {step.detail.map((d) => (
                      <li key={d} className="max-w-md">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={
                    i % 2 === 0
                      ? "pl-20 md:order-2 md:pl-16"
                      : "pl-20 md:order-1 md:pl-0 md:pr-16"
                  }
                >
                  <div className="media-zoom relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] border border-line bg-white md:mx-auto md:max-w-[26rem]">
                    <LoopVideo
                      src={step.video}
                      poster={step.image}
                      label={step.imageAlt}
                      className="absolute inset-0 object-[center_20%]"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
