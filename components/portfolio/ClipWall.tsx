"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import type { PortfolioClip } from "@/data/portfolio";

/**
 * The delivered pieces of a video project, playable in place.
 *
 * Nothing downloads until someone presses play: until then each tile is just
 * an optimised poster. Once started, the browser's own controls take over, so
 * seeking and volume stay keyboard- and screen-reader-friendly. The <noscript>
 * block leaves a plain, working player for visitors without JavaScript.
 */
export function ClipWall({ clips }: { clips: PortfolioClip[] }) {
  const [playing, setPlaying] = useState<string | null>(null);

  if (clips.length === 0) return null;

  // Preserve the order the groups first appear in, so the data file controls
  // the running order rather than an alphabetical sort.
  const groups: { name: string | null; clips: PortfolioClip[] }[] = [];
  for (const clip of clips) {
    const name = clip.group ?? null;
    const last = groups[groups.length - 1];
    if (last && last.name === name) last.clips.push(clip);
    else groups.push({ name, clips: [clip] });
  }

  return (
    <div className="flex flex-col gap-12 md:gap-16">
      {groups.map((group) => (
        <section key={group.name ?? "ungrouped"}>
          {group.name ? (
            <h3
              className="rv mb-6 flex items-center gap-4 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-grey"
              data-rv
            >
              {group.name}
              <span className="h-px flex-1 bg-line" aria-hidden />
              <span className="text-ink-60">{group.clips.length}</span>
            </h3>
          ) : null}
          <ClipGrid
            clips={group.clips}
            playing={playing}
            setPlaying={setPlaying}
          />
        </section>
      ))}
    </div>
  );
}

function ClipGrid({
  clips,
  playing,
  setPlaying,
}: {
  clips: PortfolioClip[];
  playing: string | null;
  setPlaying: (src: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
      {clips.map((clip, i) => {
        const isPlaying = playing === clip.src;
        return (
          <figure
            key={clip.src}
            className="rv group flex flex-col gap-3"
            data-rv
            data-rv-delay={(i % 4) * 60}
          >
            <div className="relative aspect-[9/16] overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink">
              {isPlaying ? (
                <video
                  className="size-full object-cover"
                  src={clip.src}
                  poster={clip.poster}
                  autoPlay
                  controls
                  playsInline
                  aria-label={clip.title}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(clip.src)}
                  className="group/play absolute inset-0 cursor-pointer"
                  aria-label={`Play ${clip.title}`}
                >
                  <Image
                    src={clip.poster}
                    alt=""
                    fill
                    quality={92}
                    sizes="(max-width: 768px) 46vw, (max-width: 1024px) 30vw, 23vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/play:scale-[1.05]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid size-12 place-items-center rounded-full bg-orange text-white shadow-[var(--shadow-lift)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/play:scale-110">
                      <Play className="size-5 translate-x-px" fill="currentColor" />
                    </span>
                  </span>
                </button>
              )}

              <noscript>
                <video
                  className="absolute inset-0 size-full object-cover"
                  src={clip.src}
                  poster={clip.poster}
                  preload="none"
                  controls
                  playsInline
                  aria-label={clip.title}
                />
              </noscript>
            </div>
            <figcaption className="text-[0.8125rem] leading-snug text-ink-60">
              {clip.title}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
