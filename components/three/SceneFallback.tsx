import Image from "next/image";

/** Shown while the 3D stage loads, and whenever WebGL is unavailable. */
export function SceneFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden p-4">
      <div className="relative h-[76%] max-h-[460px] w-[min(560px,92%)] overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-lift)]">
        <Image
          src="/images/hero/studio-still.jpg"
          alt="Professional cinema camera rigged on a tripod in the ADVMEN STUDIO production space"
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
