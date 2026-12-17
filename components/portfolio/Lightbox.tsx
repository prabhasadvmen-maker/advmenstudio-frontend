"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useCallback, useEffect } from "react";
import { useScrollLock } from "@/lib/hooks";

export type LightboxSlide = {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
};

export function Lightbox({
  slides,
  index,
  onClose,
  onIndexChange,
}: {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (next: number) => void;
}) {
  const open = index !== null;
  useScrollLock(open);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndexChange((index + dir + slides.length) % slides.length);
    },
    [index, onIndexChange, slides.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, go]);

  const slide = index !== null ? slides[index] : null;

  return (
    <AnimatePresence>
      {open && slide ? (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={slide.title ?? "Media viewer"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[90] flex flex-col bg-ink/97 backdrop-blur-sm"
          onClick={onClose}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-5 md:px-10">
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-white/55">
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close viewer"
              className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-orange hover:bg-orange"
            >
              <X className="size-5" />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous"
              className="absolute left-2 z-10 grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-orange hover:bg-orange md:left-6"
            >
              <ArrowLeft className="size-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={slide.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full max-h-[72vh] w-full max-w-6xl"
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next"
              className="absolute right-2 z-10 grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-orange hover:bg-orange md:right-6"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>

          <div className="px-5 pb-8 text-center md:px-10" onClick={(e) => e.stopPropagation()}>
            {slide.title ? (
              <h3 className="display-sm text-white">{slide.title}</h3>
            ) : null}
            {slide.caption ? (
              <p className="mx-auto mt-2 max-w-2xl text-sm text-white/55">{slide.caption}</p>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
