import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { LoopVideo } from "@/components/ui/LoopVideo";

type Crumb = { label: string; href?: string };

export function PageHero({
  kicker,
  title,
  accent,
  intro,
  image,
  imageAlt,
  video,
  crumbs = [],
  children,
}: {
  kicker: string;
  title: string;
  /** Trailing words rendered in brand orange. */
  accent?: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  /** Looping backdrop; `image` is then used as its poster frame. */
  video?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section
      // The navbar is transparent over the first section until the page
      // scrolls, so it needs to know when that section is dark.
      data-nav-tone={image ? "dark" : undefined}
      className={cn(
        "relative overflow-hidden",
        image ? "bg-ink text-white" : "bg-cream text-ink",
      )}
    >
      {image ? (
        <>
          {video ? (
            <LoopVideo
              src={video}
              poster={image}
              label={imageAlt ?? ""}
              className="absolute inset-0 opacity-40"
            />
          ) : (
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-40"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-ink/92 via-ink/70 to-ink" />
        </>
      ) : (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          aria-hidden
          style={{
            backgroundImage:
              "linear-gradient(to right, #111 1px, transparent 1px), linear-gradient(to bottom, #111 1px, transparent 1px)",
            backgroundSize: "88px 88px",
            maskImage: "radial-gradient(70% 70% at 40% 40%, #000, transparent)",
          }}
        />
      )}

      <div className="container-x relative pb-16 pt-[calc(var(--nav-h)+56px)] md:pb-24 md:pt-[calc(var(--nav-h)+96px)]">
        {crumbs.length ? (
          <nav
            aria-label="Breadcrumb"
            className={cn(
              "mb-7 flex flex-wrap items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.18em]",
              image ? "text-white/45" : "text-grey",
            )}
          >
            {crumbs.map((c, i) => (
              <span key={c.label} className="inline-flex items-center gap-1.5">
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-orange">
                    {c.label}
                  </Link>
                ) : (
                  <span className={image ? "text-white/80" : "text-ink"}>{c.label}</span>
                )}
                {i < crumbs.length - 1 ? <ChevronRight className="size-3" /> : null}
              </span>
            ))}
          </nav>
        ) : null}

        <span className="kicker mb-5 inline-flex items-center gap-2.5 text-orange">
          <span className="inline-block h-px w-8 bg-orange" aria-hidden />
          {kicker}
        </span>

        <h1 className="display-lg max-w-5xl text-balance-tight">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="text-orange">{accent}</span>
            </>
          ) : null}
        </h1>

        {intro ? (
          <p
            className={cn(
              "lede mt-7 max-w-2xl",
              image && "text-white/60",
            )}
          >
            {intro}
          </p>
        ) : null}

        {children ? <div className="mt-9">{children}</div> : null}
      </div>
    </section>
  );
}
