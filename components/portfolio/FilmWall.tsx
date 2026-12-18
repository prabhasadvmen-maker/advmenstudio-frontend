"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play, Volume2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { allFilms, portfolio, type PortfolioFilm } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const PAGE = 24;

const shortName = (title: string) => title.split(" — ")[0];

/**
 * Every delivered film as its own card.
 *
 * Sharpness: the card is the full-resolution poster frame (quality 92), and the
 * hover clip is the full 720p file, not a compressed preview. The clip only
 * fades in once it is actually playing, so you never see a blurry first frame.
 */
export function FilmWall() {
  const [project, setProject] = useState<string>("all");
  const [visible, setVisible] = useState(PAGE);
  const [open, setOpen] = useState<PortfolioFilm | null>(null);

  const chips = useMemo(
    () =>
      portfolio
        .filter((p) => p.clips?.length)
        .map((p) => ({ slug: p.slug, label: shortName(p.title), count: p.clips!.length })),
    [],
  );

  const films = useMemo(
    () => (project === "all" ? allFilms : allFilms.filter((f) => f.projectSlug === project)),
    [project],
  );

  const pick = (slug: string) => {
    setProject(slug);
    setVisible(PAGE);
  };

  return (
    <div>
      <div className="no-scrollbar mb-10 flex gap-2 overflow-x-auto pb-1 md:mb-14 md:flex-wrap md:overflow-visible">
        {[{ slug: "all", label: "All films", count: allFilms.length }, ...chips].map((c) => {
          const active = project === c.slug;
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => pick(c.slug)}
              aria-pressed={active}
              className={cn(
                "relative shrink-0 rounded-full border px-5 py-2.5 text-[0.8125rem] font-medium tracking-tight transition-colors duration-300",
                active
                  ? "border-orange text-white"
                  : "border-line text-ink-60 hover:border-ink hover:text-ink",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="film-pill"
                  className="absolute inset-0 rounded-full bg-orange"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative z-10">{c.label}</span>
              <span className="relative z-10 ml-2 font-mono text-[0.625rem] opacity-60">
                {c.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {films.slice(0, visible).map((film, i) => (
          <FilmCard
            key={film.src}
            film={film}
            index={i % PAGE}
            priority={i < 4}
            onOpen={() => setOpen(film)}
          />
        ))}
      </div>

      {visible < films.length ? (
        <div className="mt-12 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE)}
            className="rounded-full border border-ink px-8 py-3.5 text-[0.875rem] font-semibold transition-colors duration-300 hover:bg-ink hover:text-white"
          >
            Show more films
          </button>
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-60">
            {Math.min(visible, films.length)} of {films.length}
          </span>
        </div>
      ) : null}

      <Player film={open} onClose={() => setOpen(null)} />
    </div>
  );
}

function FilmCard({
  film,
  index,
  priority,
  onOpen,
}: {
  film: PortfolioFilm;
  index: number;
  priority: boolean;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);

  const start = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLive(true);
  };
  const stop = () => {
    setLive(false);
    setReady(false);
    const v = ref.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.06 }}
      className="group relative"
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Play ${film.title} — ${film.projectTitle}`}
        className="relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-[var(--radius-card)] bg-ink text-left shadow-[0_1px_0_rgba(0,0,0,0.04),0_12px_32px_-14px_rgba(0,0,0,0.35)] ring-1 ring-black/5 transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-16px_rgba(0,0,0,0.5)]"
      >
        <Image
          src={film.poster}
          alt=""
          fill
          priority={priority}
          quality={92}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
        />

        {live ? (
          <video
            ref={(el) => {
              ref.current = el;
              if (el) void el.play().catch(() => {});
            }}
            src={film.src}
            muted
            loop
            playsInline
            preload="auto"
            onPlaying={() => setReady(true)}
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-500",
              ready ? "opacity-100" : "opacity-0",
            )}
          />
        ) : null}

        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/25" />

        <span className="absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
          {shortName(film.projectTitle)}
        </span>

        <span
          className={cn(
            "absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-orange text-white shadow-lg transition-all duration-500",
            ready ? "scale-75 opacity-0" : "scale-100 opacity-100 group-hover:scale-110",
          )}
        >
          <Play className="size-3.5 translate-x-px" fill="currentColor" />
        </span>

        <span className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2">
          <span className="min-w-0">
            <span className="line-clamp-2 text-[0.9375rem] font-semibold leading-tight text-white">
              {film.title}
            </span>
            {film.group ? (
              <span className="mt-0.5 block truncate text-[0.75rem] text-white/65">
                {film.group}
              </span>
            ) : null}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-[0.6875rem] font-medium text-white/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <Volume2 className="size-3" /> Watch
          </span>
        </span>
      </button>
    </motion.article>
  );
}

function Player({ film, onClose }: { film: PortfolioFilm | null; onClose: () => void }) {
  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    if (!film) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [film, close]);

  return (
    <AnimatePresence>
      {film ? (
        <motion.div
          key="player"
          role="dialog"
          aria-modal="true"
          aria-label={film.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange"
          >
            <X className="size-5" />
          </button>
          <div
            className="flex max-h-full w-full max-w-[26rem] flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              key={film.src}
              src={film.src}
              poster={film.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[78vh] w-full rounded-[var(--radius-card)] bg-black object-contain"
            />
            <div className="flex items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <p className="truncate font-semibold">{film.title}</p>
                <p className="truncate text-[0.8125rem] text-white/60">{film.projectTitle}</p>
              </div>
              <Link
                href={`/portfolio/${film.projectSlug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-[0.8125rem] font-medium transition-colors hover:border-orange hover:bg-orange"
              >
                Project <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
