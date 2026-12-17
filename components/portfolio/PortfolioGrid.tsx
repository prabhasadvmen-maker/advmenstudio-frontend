"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { PortfolioCard } from "./PortfolioCard";
import { Lightbox, type LightboxSlide } from "./Lightbox";
import {
  categories,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function PortfolioGrid({
  items,
  showFilters = true,
}: {
  items: PortfolioItem[];
  showFilters?: boolean;
}) {
  const [active, setActive] = useState<PortfolioCategory | "all">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === "all" ? items : items.filter((i) => i.category === active)),
    [items, active],
  );

  const slides: LightboxSlide[] = useMemo(
    () =>
      filtered.flatMap((item) => [
        {
          src: item.image,
          alt: item.imageAlt,
          title: item.title,
          caption: item.summary,
        },
        ...(item.gallery ?? []).map((g) => ({
          src: g.src,
          alt: g.alt,
          title: item.title,
          caption: g.alt,
        })),
      ]),
    [filtered],
  );

  const indexOfItem = (item: PortfolioItem) => {
    let n = 0;
    for (const f of filtered) {
      if (f.slug === item.slug) return n;
      n += 1 + (f.gallery?.length ?? 0);
    }
    return 0;
  };

  const availableCategories = categories.filter(
    (c) => c.id === "all" || items.some((i) => i.category === c.id),
  );

  return (
    <div>
      {showFilters ? (
        <div className="no-scrollbar mb-10 flex gap-2 overflow-x-auto pb-1 md:mb-14 md:flex-wrap md:overflow-visible">
          {availableCategories.map((c) => {
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActive(c.id);
                  setLightboxIndex(null);
                }}
                aria-pressed={isActive}
                className={cn(
                  "relative shrink-0 rounded-full border px-5 py-2.5 text-[0.8125rem] font-medium tracking-tight transition-colors duration-300",
                  isActive
                    ? "border-orange text-white"
                    : "border-line text-ink-60 hover:border-ink hover:text-ink",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-orange"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{c.label}</span>
                <span className="relative z-10 ml-2 font-mono text-[0.625rem] opacity-60">
                  {c.id === "all"
                    ? items.length
                    : items.filter((i) => i.category === c.id).length}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          {filtered.map((item, i) => (
            <PortfolioCard
              key={item.slug}
              item={item}
              index={i}
              priority={i < 3}
              onExpand={() => setLightboxIndex(indexOfItem(item))}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-ink-60">
          No projects in this category yet.
        </p>
      ) : null}

      <Lightbox
        slides={slides}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}
