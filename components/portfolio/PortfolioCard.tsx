"use client";

import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import type { PortfolioItem } from "@/data/portfolio";
import { categoryLabel } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const ratio: Record<PortfolioItem["orientation"], string> = {
  portrait: "aspect-[3/4]",
  reel: "aspect-[9/16]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function PortfolioCard({
  item,
  priority = false,
  index = 0,
}: {
  item: PortfolioItem;
  priority?: boolean;
  index?: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = videoRef.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void v.play().catch(() => {});
    setPlaying(true);
  };

  const stop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    setPlaying(false);
  };

  const previewSrc = item.video ?? (item.clips?.[0]?.src ?? null);

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: (index % 6) * 0.07 }}
      className="group relative mb-5 break-inside-avoid overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.45)]"
      onMouseEnter={play}
      onMouseLeave={stop}
    >
      {/* Clickable overlay */}
      <Link
        href={`/portfolio/${item.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`${item.title} — view project`}
      />

      {/* Video thumbnail */}
      <div className={cn("relative overflow-hidden bg-ink", ratio[item.orientation])}>
        {previewSrc ? (
          <video
            ref={videoRef}
            src={previewSrc}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/80 to-ink/60" />
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5 z-10">
          <span className="rounded-full border border-white/20 bg-black/40 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
            {categoryLabel(item.category)}
          </span>
          {item.clips?.length ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange/90 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-white backdrop-blur-md">
              <Play className="size-2 fill-current" />
              {item.clips.length} films
            </span>
          ) : null}
        </div>

        {/* Play indicator — shows when not hovering */}
        <div
          className={cn(
            "absolute inset-0 grid place-items-center transition-opacity duration-500",
            playing ? "opacity-0" : "opacity-100",
          )}
        >
          <span className="grid size-14 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
            <Play className="size-5 translate-x-px fill-current" />
          </span>
        </div>

        {/* Bottom hover CTA */}
        <div className="absolute inset-x-4 bottom-4 z-10 translate-y-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-white">
            View project <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>

      {/* Card footer */}
      <div className="flex items-start justify-between gap-3 px-5 py-4">
        <div className="min-w-0">
          <h3 className="truncate text-[1rem] font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-orange">
            {item.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-[0.8rem] leading-relaxed text-white/50">
            {item.summary}
          </p>
        </div>
        <span className="mt-0.5 shrink-0 grid size-8 place-items-center rounded-full border border-white/10 text-white/40 transition-all duration-500 group-hover:border-orange group-hover:bg-orange group-hover:text-white">
          <ArrowUpRight className="size-3.5" />
        </span>
      </div>
    </motion.article>
  );
}
