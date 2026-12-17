"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { Camera, Clapperboard, Sparkles, Timer } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { SceneFallback } from "@/components/three/SceneFallback";

const CameraStage = dynamic(
  () => import("@/components/three/CameraScene").then((m) => m.CameraStage),
  { ssr: false, loading: () => <SceneFallback /> },
);

const EASE = [0.16, 1, 0.3, 1] as const;

const highlights = [
  { icon: Camera, label: "Professional Camera Setup" },
  { icon: Clapperboard, label: "End-to-End Production" },
  { icon: Sparkles, label: "Creative Team" },
  { icon: Timer, label: "On-Time Delivery" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* ---------- backdrop ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_75%_15%,#fff8f3_0%,#ffffff_62%)]" />
        <div className="absolute -right-[12%] top-[6%] size-[46vw] max-w-[640px] rounded-full border border-orange/15" />
        <div className="absolute -right-[4%] top-[18%] size-[26vw] max-w-[340px] rounded-full border border-orange/10" />
        <div className="absolute left-[6%] top-[22%] hidden size-3 rotate-45 bg-orange lg:block" />
        <div className="absolute bottom-[14%] left-[3%] hidden h-24 w-px bg-gradient-to-b from-transparent via-orange/50 to-transparent lg:block" />
        <div
          className="absolute inset-x-0 top-0 h-full opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #111 1px, transparent 1px), linear-gradient(to bottom, #111 1px, transparent 1px)",
            backgroundSize: "88px 88px",
            maskImage: "radial-gradient(70% 60% at 50% 35%, #000 0%, transparent 100%)",
          }}
        />
      </div>

      {/* ---------- content ---------- */}
      <div className="container-x relative z-10 flex min-h-[100svh] flex-col justify-between pb-6 pt-[calc(var(--nav-h)+28px)] lg:pb-10 lg:pt-[calc(var(--nav-h)+56px)]">
        <div className="flex flex-col justify-center lg:flex-1 lg:max-w-[60%]">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="kicker mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-orange/25 bg-orange/5 px-4 py-2 text-orange"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full rounded-full bg-orange opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex size-1.5 rounded-full bg-orange" />
            </span>
            Creative Production House
          </motion.span>

          <SplitHeading
            as="h1"
            lines={["We Create", "Visual Stories."]}
            accentWords={[3]}
            delay={0.25}
            className="display-hero text-ink"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
            className="lede mt-7 max-w-xl"
          >
            Full-service photography, videography and creative production for
            brands, events, products, businesses and digital content.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.82 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="/contact" size="lg" withArrow>
              Book Your Shoot
            </ButtonLink>
            <ButtonLink href="/portfolio" size="lg" variant="outline">
              View Our Work
            </ButtonLink>
          </motion.div>
        </div>

        {/* ---------- 3D stage ----------
             In flow on small screens (sits between the CTAs and the capability
             strip), absolutely placed beside the headline from lg up. One
             WebGL context either way. */}
        <div className="pointer-events-none relative z-0 -mx-5 h-[38svh] min-h-[260px] w-[calc(100%+40px)] md:-mx-10 md:w-[calc(100%+80px)] lg:absolute lg:inset-y-0 lg:left-[58%] lg:right-[-4%] lg:m-0 lg:h-auto lg:min-h-0 lg:w-auto">
          <CameraStage />
        </div>

        {/* ---------- capability strip ---------- */}
        <motion.ul
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1 }}
          className="relative z-10 mt-8 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-line pt-6 lg:grid-cols-4 lg:gap-6"
        >
          {highlights.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream text-orange">
                <Icon className="size-4" strokeWidth={1.8} />
              </span>
              <span className="text-[0.8125rem] font-medium leading-tight tracking-tight text-ink-80">
                {label}
              </span>
            </li>
          ))}
        </motion.ul>
      </div>

      {/* ---------- scroll cue ---------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="font-mono text-[0.5625rem] uppercase tracking-[0.3em] text-grey">
          Scroll
        </span>
        <span className="h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="block h-4 w-px bg-orange"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
