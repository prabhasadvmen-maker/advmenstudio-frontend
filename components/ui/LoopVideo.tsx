"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A muted, looping clip used wherever a photograph would otherwise sit.
 *
 * Built so a page full of them stays fast:
 *  - nothing downloads until the tile is within ~300px of the viewport;
 *  - it only plays while on screen and pauses the moment it leaves, so at most
 *    a handful of decoders are ever running;
 *  - the poster frame paints immediately, so there is never an empty box;
 *  - visitors with reduced-motion or data-saver preferences keep the poster.
 */
export function LoopVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  /** Accessible description of what the clip shows. */
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData;
    if (reduced || saveData) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setLoad(true);
            void video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "300px 0px", threshold: 0.01 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={load ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      role="img"
      disablePictureInPicture
      className={cn("size-full object-cover", className)}
    />
  );
}
