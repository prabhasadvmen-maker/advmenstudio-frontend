"use client";

import Image from "next/image";
import Link from "next/link";
import { Expand, ArrowUpRight, Play } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import type { PortfolioItem } from "@/data/portfolio";
import { categoryLabel } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const ratio: Record<PortfolioItem["orientation"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function PortfolioCard({
  item,
  onExpand,
  priority = false,
  index = 0,
}: {
  item: PortfolioItem;
  onExpand?: () => void;
  priority?: boolean;
  index?: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void v.play().catch(() => {});
  };

  const stop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (index % 6) * 0.06 }}
      className="group relative mb-5 break-inside-avoid overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
      onMouseEnter={play}
      onMouseLeave={stop}
    >
      <Link
        href={`/portfolio/${item.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`${item.title} — view project`}
      />

      <div className={cn("relative overflow-hidden", ratio[item.orientation])}>
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
        />

        {item.video ? (
          <video
            ref={videoRef}
            src={item.video}
            muted
            loop
            playsInline
            preload="none"
            className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        ) : null}

        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-90" />

        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
            {categoryLabel(item.category)}
          </span>
          {item.isDemo ? (
            <span className="rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-white/90">
              Demo
            </span>
          ) : null}
          {item.video ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-white">
              <Play className="size-2.5 fill-current" /> Video
            </span>
          ) : null}
        </div>

        {onExpand ? (
          <button
            type="button"
            onClick={onExpand}
            aria-label={`Open ${item.title} full screen`}
            className="absolute right-4 top-4 z-20 grid size-10 place-items-center rounded-full bg-white/95 text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-orange hover:text-white group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Expand className="size-4" />
          </button>
        ) : null}

        <div className="absolute inset-x-4 bottom-4 translate-y-1 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-white">
            View project
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-4 p-5">
        <div>
          <h3 className="display-sm text-[1.0625rem] text-ink transition-colors duration-500 group-hover:text-orange">
            {item.title}
          </h3>
          <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-60">
            {item.summary}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
