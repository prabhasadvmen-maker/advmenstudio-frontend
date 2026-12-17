"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { testimonials } from "@/data/testimonials";
import { contact } from "@/lib/site";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const has = testimonials.length > 0;

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <section className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div className="pointer-events-none absolute -right-[8%] top-[10%] size-[30vw] max-w-[420px] rounded-full bg-orange/10 blur-[110px]" />

      <div className="container-x relative">
        <SectionHeading
          kicker="Client words"
          title={
            <>
              What clients say about
              <br className="hidden md:block" /> working{" "}
              <span className="text-orange">with us.</span>
            </>
          }
          align="center"
          className="mb-14 md:mb-18"
        />

        {has ? (
          <div className="relative mx-auto max-w-4xl">
            <Quote
              className="mx-auto mb-8 size-10 text-orange"
              strokeWidth={1.4}
            />

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <p className="font-display text-[1.35rem] font-medium leading-[1.35] tracking-[-0.02em] text-ink md:text-[2rem]">
                  &ldquo;{testimonials[index].quote}&rdquo;
                </p>
                <footer className="mt-8 flex items-center justify-center gap-4">
                  {testimonials[index].avatar ? (
                    <span className="relative size-12 overflow-hidden rounded-full">
                      <Image
                        src={testimonials[index].avatar as string}
                        alt={testimonials[index].name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </span>
                  ) : null}
                  <span className="text-left">
                    <span className="block text-sm font-medium text-ink">
                      {testimonials[index].name}
                    </span>
                    <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-grey">
                      {testimonials[index].role}
                    </span>
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {testimonials.length > 1 ? (
              <div className="mt-10 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-orange hover:bg-orange hover:text-white"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <span className="font-mono text-[0.6875rem] tracking-[0.2em] text-grey">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(testimonials.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-orange hover:bg-orange hover:text-white"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            ) : null}
          </div>
        ) : (
          /* ---------- Honest empty state: nothing is invented ---------- */
          <div
            className="rv mx-auto max-w-3xl rounded-[var(--radius-card)] border border-dashed border-orange/35 bg-white p-8 text-center md:p-12"
            data-rv
          >
            <span className="mx-auto mb-5 grid size-12 place-items-center rounded-full bg-cream text-orange">
              <ShieldCheck className="size-5" strokeWidth={1.8} />
            </span>
            <h3 className="display-sm mb-3 text-ink">
              Only verified client feedback appears here
            </h3>
            <p className="lede mx-auto max-w-xl text-[0.9375rem]">
              We don&rsquo;t publish reviews we haven&rsquo;t been given. This
              space is reserved for real, approved testimonials from ADVMEN
              STUDIO clients — and stays empty until they are.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/portfolio" variant="outline" size="md" withArrow>
                See the work instead
              </ButtonLink>
              <ButtonLink
                href={contact.instagramUrl}
                external
                variant="ghost"
                size="md"
              >
                Follow {contact.instagramHandle}
              </ButtonLink>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
