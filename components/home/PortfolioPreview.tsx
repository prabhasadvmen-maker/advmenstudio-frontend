import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { categoryLabel, portfolio } from "@/data/portfolio";
import { USING_DEMO_PORTFOLIO } from "@/lib/site";
import { cn } from "@/lib/utils";

const featuredSlugs = [
  "brand-film-no-01",
  "audio-product-campaign",
  "evening-celebration-coverage",
  "retail-store-refresh",
  "vertical-content-day",
  "creator-channel-setup",
];

const spans = [
  "lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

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

        <div className="grid auto-rows-[minmax(270px,auto)] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {featured.map((item, i) => (
            <Link
              key={item.slug}
              href={`/portfolio/${item.slug}`}
              className={cn(
                "rv group relative overflow-hidden rounded-[var(--radius-card)] bg-ink",
                spans[i],
                i === 0 && "sm:col-span-2 lg:min-h-[480px]",
              )}
              data-rv
              data-rv-delay={i * 70}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent opacity-85 transition-opacity duration-700 group-hover:opacity-95" />

              <div className="absolute left-5 top-5 flex gap-1.5">
                <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  {categoryLabel(item.category)}
                </span>
                {item.isDemo ? (
                  <span className="rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-white/90">
                    Demo
                  </span>
                ) : null}
              </div>

              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <h3
                    className={cn(
                      "font-display font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white",
                      i === 0 ? "text-2xl md:text-4xl" : "text-xl md:text-2xl",
                    )}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-[0.8125rem] leading-relaxed text-white/60">
                    {item.summary}
                  </p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {USING_DEMO_PORTFOLIO ? (
          <p
            className="rv mt-8 flex items-start gap-3 rounded-2xl border border-orange/20 bg-cream px-5 py-4 text-[0.8125rem] leading-relaxed text-ink-60"
            data-rv
          >
            <span className="mt-1 size-1.5 shrink-0 rotate-45 bg-orange" aria-hidden />
            <span>
              <strong className="font-medium text-ink">Demo content.</strong>{" "}
              These projects are professional placeholders showing how real
              ADVMEN STUDIO work will be presented. They are replaced as soon as
              the studio&rsquo;s own project assets are added.
            </span>
          </p>
        ) : null}
      </div>
    </section>
  );
}
