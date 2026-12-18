"use client";

import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { categoryLabel, portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const featuredSlugs = [
  "chaileela-bhopal-outlet-content",
  "cold-fuel-cafe-reels",
  "bam-bam-chana-social-reels",
];

// Layout spans for the 3-card grid
const spans = [
  "lg:col-span-5 lg:row-span-2",
  "lg:col-span-7",
  "lg:col-span-7",
];

const aspectClass = [
  "aspect-[9/16] lg:aspect-auto lg:h-full",
  "aspect-[16/9]",
  "aspect-[16/9]",
];

function VideoCard({
  item,
  spanClass,
  aspectCls,
  large = false,
  index = 0,
}: {
  item: (typeof portfolio)[number];
  spanClass: string;
  aspectCls: string;
  large?: boolean;
  index?: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const previewSrc = item.video ?? item.clips?.[0]?.src ?? null;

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

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-[var(--radius-card)] bg-ink transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_72px_-12px_rgba(0,0,0,0.55)]",
        spanClass,
      )}
      onMouseEnter={play}
      onMouseLeave={stop}
    >
      <Link
        href={`/portfolio/${item.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`${item.title} — view project`}
      />

      {/* Video */}
      <div className={cn("relative w-full overflow-hidden", aspectCls)}>
        {previewSrc ? (
          <video
            ref={videoRef}
            src={previewSrc}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-ink/80 to-ink" />
        )}

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent" />

        {/* Top badges */}
        <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-1.5">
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

        {/* Play icon — fades out on hover */}
        <div
          className={cn(
            "absolute inset-0 z-10 grid place-items-center transition-opacity duration-500",
            playing ? "opacity-0" : "opacity-100",
          )}
        >
          <span
            className={cn(
              "grid place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-transform duration-500 group-hover:scale-110",
              large ? "size-16" : "size-12",
            )}
          >
            <Play className={cn("fill-current translate-x-px", large ? "size-6" : "size-4")} />
          </span>
        </div>

        {/* Bottom content */}
        <div className="absolute inset-x-5 bottom-5 z-10">
          <h3
            className={cn(
              "font-display font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-orange",
              large ? "text-2xl md:text-3xl" : "text-lg md:text-xl",
            )}
          >
            {item.title}
          </h3>
          <p className="mt-2 line-clamp-2 max-w-md text-[0.8rem] leading-relaxed text-white/60">
            {item.summary}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-white/80 transition-colors duration-300 group-hover:text-white">
              View project <ArrowUpRight className="size-3.5" />
            </span>
            <span className="grid size-9 place-items-center rounded-full border border-white/15 text-white/40 transition-all duration-500 group-hover:border-orange group-hover:bg-orange group-hover:text-white">
              <ArrowUpRight className="size-3.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function PortfolioPreview() {
  const featured = featuredSlugs
    .map((slug) => portfolio.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="relative bg-white py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="Selected work"
          title={
            <>
              Frames we are <span className="text-orange">proud of.</span>
            </>
          }
          intro="A cross-section of the formats we produce — events, product, business, short-form, long-form and commercial film."
          action={
            <ButtonLink href="/portfolio" variant="outline" withArrow>
              Full portfolio
            </ButtonLink>
          }
          className="mb-14 md:mb-20"
        />

        <div className="grid auto-rows-[minmax(260px,auto)] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {featured.map((item, i) => (
            <VideoCard
              key={item.slug}
              item={item}
              spanClass={cn(spans[i], i === 0 && "sm:col-span-2 lg:col-span-5")}
              aspectCls={aspectClass[i]}
              large={i === 0}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
