import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { Process } from "@/components/home/Process";
import { services } from "@/data/services";
import { quickWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Event and party shoots, product photography and videography, shop and business promotion, reels and social content, YouTube production and commercial brand films — produced end to end by ADVMEN STUDIO.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | ADVMEN STUDIO",
    description:
      "Six production tracks covering events, product, business promotion, short-form, YouTube and commercial film.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="What we do"
        title="Complete production"
        accent="solutions."
        intro="Six production tracks, one team, one standard. Book a single service or combine several into one shooting day."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      >
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full border border-line bg-white px-4 py-2 text-[0.8125rem] font-medium text-ink-60 transition-colors hover:border-orange hover:text-orange"
            >
              {s.shortTitle}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="bg-white py-20 md:py-28">
        <div className="container-x flex flex-col gap-20 md:gap-28">
          {services.map((service, i) => (
            <article
              key={service.slug}
              id={service.slug}
              className="grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16"
            >
              <div
                className={cn(
                  "clip-reveal media-zoom relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]",
                  i % 2 === 1 && "lg:order-2",
                )}
                data-rv
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1.5 font-mono text-[0.625rem] tracking-[0.2em] text-ink">
                  {service.index}
                </span>
              </div>

              <div className={cn(i % 2 === 1 && "lg:order-1")}>
                <span className="rv kicker mb-4 block text-orange" data-rv>
                  {service.tagline}
                </span>
                <h2 className="rv display-md mb-5 text-ink" data-rv data-rv-delay="60">
                  {service.title}
                </h2>
                <p className="rv lede mb-7" data-rv data-rv-delay="120">
                  {service.description}
                </p>

                <div className="rv mb-8 grid gap-x-8 gap-y-2.5 sm:grid-cols-2" data-rv data-rv-delay="180">
                  {service.deliverables.map((d) => (
                    <span
                      key={d}
                      className="flex items-start gap-2.5 text-[0.875rem] text-ink-80"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-orange" strokeWidth={2.2} />
                      {d}
                    </span>
                  ))}
                </div>

                <div className="rv flex flex-wrap items-center gap-3" data-rv data-rv-delay="240">
                  <ButtonLink href={`/services/${service.slug}`} withArrow>
                    Explore service
                  </ButtonLink>
                  <a
                    href={quickWhatsAppUrl(service.title.toLowerCase())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium transition-colors hover:border-orange hover:text-orange"
                  >
                    Enquire on WhatsApp
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Process />

      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-3">
            {services.slice(0, 3).map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col gap-3 bg-white p-8 transition-colors hover:bg-cream"
              >
                <span className="font-mono text-[0.6875rem] tracking-[0.22em] text-orange">
                  {s.index}
                </span>
                <h3 className="display-sm text-ink transition-colors group-hover:text-orange">
                  {s.title}
                </h3>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink-60">
                  Read more
                  <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which service you need?"
        intro="Describe the project and we will tell you what it actually takes — and what it does not."
      />
    </>
  );
}
