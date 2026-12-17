import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, serviceBySlug } from "@/data/services";
import { portfolio, categoryLabel, type PortfolioCategory } from "@/data/portfolio";
import { processSteps } from "@/data/process";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

/** Maps a service to the portfolio category used for its related work. */
const relatedCategory: Record<string, PortfolioCategory> = {
  "events-and-party-shoots": "events",
  "product-photography-and-videography": "product",
  "shop-and-business-promotion": "business",
  "reels-and-social-media-content": "reels",
  "youtube-and-video-production": "youtube",
  "commercial-and-brand-films": "commercial",
};

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | ADVMEN STUDIO`,
      description: service.description,
      url: `/services/${service.slug}`,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const related = portfolio
    .filter((p) => p.category === relatedCategory[service.slug])
    .slice(0, 3);

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        kicker={`Service ${service.index}`}
        title={service.title}
        intro={service.tagline}
        image={service.image}
        imageAlt={service.imageAlt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {service.formats.map((f) => (
            <span
              key={f}
              className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-white/85"
            >
              {f}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="bg-white py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div>
            <SectionHeading
              kicker="The work"
              size="md"
              title={<>What this service actually involves</>}
              className="mb-8"
            />
            <div className="flex flex-col gap-5 text-[0.9375rem] leading-relaxed text-ink-60">
              {service.longDescription.map((p, i) => (
                <p key={i} className="rv" data-rv data-rv-delay={i * 60}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <div className="rv" data-rv>
                <h3 className="kicker mb-5 text-orange">What you get</h3>
                <ul className="flex flex-col gap-3">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-[0.875rem] text-ink-80">
                      <Check className="mt-0.5 size-4 shrink-0 text-orange" strokeWidth={2.2} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rv" data-rv data-rv-delay="80">
                <h3 className="kicker mb-5 text-orange">Ideal for</h3>
                <ul className="flex flex-col gap-3">
                  {service.idealFor.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-[0.875rem] text-ink-80">
                      <span className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-orange" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sticky summary */}
          <aside className="lg:sticky lg:top-[calc(var(--nav-h)+32px)] lg:self-start">
            <div className="rv rounded-[var(--radius-card)] border border-line bg-cream p-7" data-rv>
              <h3 className="display-sm mb-5 text-ink">How it runs</h3>
              <ol className="mb-7 flex flex-col gap-4">
                {processSteps.map((step) => (
                  <li key={step.index} className="flex gap-4">
                    <span className="font-mono text-[0.6875rem] tracking-[0.18em] text-orange">
                      {step.index}
                    </span>
                    <span>
                      <span className="block text-[0.875rem] font-medium text-ink">
                        {step.title}
                      </span>
                      <span className="block text-[0.8125rem] leading-relaxed text-ink-60">
                        {step.description}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <Link
                href="/contact"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-orange px-6 text-sm font-medium text-white transition-colors hover:bg-[#e85b00]"
              >
                Book this service
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className="bg-cream py-20 md:py-28">
          <div className="container-x">
            <SectionHeading
              kicker="Related work"
              size="md"
              title={<>Projects in this format</>}
              className="mb-12"
            />
            <div className="grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/portfolio/${item.slug}`}
                  className="rv group relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-ink"
                  data-rv
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 32vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5">
                    <span className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-white/70">
                      {categoryLabel(item.category)}
                      {item.isDemo ? " · Demo" : ""}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-bold uppercase leading-tight tracking-[-0.02em] text-white">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-16 md:py-20">
        <div className="container-x">
          <h2 className="kicker mb-7 text-grey">Other services</h2>
          <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex items-center justify-between gap-4 bg-white p-7 transition-colors hover:bg-cream"
              >
                <span className="display-sm text-ink transition-colors group-hover:text-orange">
                  {s.title}
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-grey transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand topic={service.title.toLowerCase()} />
    </>
  );
}
