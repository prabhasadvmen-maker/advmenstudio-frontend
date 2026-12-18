import Image from "next/image";
import { siteMedia } from "@/lib/frames";

/** Shown while the 3D stage loads, and whenever WebGL is unavailable. */
export function SceneFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden p-4">
      <div className="relative h-[76%] max-h-[460px] w-[min(560px,92%)] overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-lift)]">
        <Image
          src={siteMedia.hero.poster}
          alt={siteMedia.hero.alt}
          fill
          priority
          sizes="(max-width: 768px) 92vw, 560px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
      </div>
    </div>
  );
}
