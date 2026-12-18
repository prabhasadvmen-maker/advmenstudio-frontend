import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ClipWall } from "@/components/portfolio/ClipWall";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { Tag } from "@/components/ui/Tag";
import { categoryLabel, portfolio, portfolioBySlug } from "@/data/portfolio";
import { LoopVideo } from "@/components/ui/LoopVideo";

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolioBySlug(slug);
  if (!item) return { title: "Project not found" };

  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/portfolio/${item.slug}` },
    openGraph: {
      title: `${item.title} | ADVMEN STUDIO`,
      description: item.summary,
      url: `/portfolio/${item.slug}`,
      images: [{ url: item.image, alt: item.imageAlt }],
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const item = portfolioBySlug(slug);
  if (!item) notFound();

  const index = portfolio.findIndex((p) => p.slug === item.slug);
  const next = portfolio[(index + 1) % portfolio.length];
  const more = portfolio
    .filter((p) => p.category === item.category && p.slug !== item.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        kicker={categoryLabel(item.category)}
        title={item.title}
        intro={item.summary}
        image={item.image}
        imageAlt={item.imageAlt}
        video={item.video}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: item.title },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {item.deliverables.map((d) => (
            <Tag key={d} tone="light">
              {d}
            </Tag>
          ))}
        </div>
      </PageHero>

      <section className="bg-white py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            <h2 className="rv display-md mb-2 text-ink" data-rv>
              About the project
            </h2>
            {item.about.map((p, i) => (
              <p
                key={i}
                className="rv text-[0.9375rem] leading-relaxed text-ink-60"
                data-rv
                data-rv-delay={i * 60}
              >
                {p}
              </p>
            ))}
          </div>

          <aside className="rv h-fit rounded-[var(--radius-card)] border border-line bg-cream p-7" data-rv>
            <h3 className="kicker mb-5 text-orange">Project details</h3>
            <dl className="flex flex-col gap-4 text-[0.875rem]">
              {item.client ? (
                <div className="flex justify-between gap-6 border-b border-line pb-3">
                  <dt className="text-grey">Client</dt>
                  <dd className="text-right font-medium text-ink">{item.client}</dd>
                </div>
              ) : null}
              <div className="flex justify-between gap-6 border-b border-line pb-3">
                <dt className="text-grey">Format</dt>
                <dd className="text-right font-medium text-ink">
                  {categoryLabel(item.category)}
                </dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-line pb-3">
                <dt className="text-grey">Deliverables</dt>
                <dd className="text-right font-medium text-ink">
                  {item.deliverables.join(", ")}
                </dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-grey">Status</dt>
                <dd className="text-right font-medium text-ink">Delivered</dd>
              </div>
            </dl>
            <Link
              href="/contact"
              className="group mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-orange px-6 text-sm font-medium text-white transition-colors hover:bg-[#e85b00]"
            >
              Start a project like this
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </aside>
        </div>

        {/* Delivered video pieces */}
        {item.clips?.length ? (
          <div className="container-x mt-14 md:mt-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="rv display-md text-ink" data-rv>
                The delivered pieces
              </h2>
              <p className="rv text-[0.8125rem] text-grey" data-rv>
                {item.clips.length} {item.clips.length === 1 ? "film" : "films"} — press
                play to watch with sound.
              </p>
            </div>
            <ClipWall clips={item.clips} />
          </div>
        ) : null}

        {/* Gallery */}
        <div className="container-x mt-14 grid gap-5 md:mt-20 md:grid-cols-2">
          {item.clips?.length ? null : (
            <div className="clip-reveal media-zoom relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] md:col-span-2 md:aspect-[21/9]" data-rv>
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          )}
          {(item.gallery ?? []).map((g) => (
            <div
              key={g.src}
              className="clip-reveal media-zoom relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]"
              data-rv
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(max-width: 768px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {more.length ? (
        <section className="bg-cream py-16 md:py-24">
          <div className="container-x">
            <h2 className="kicker mb-8 text-grey">
              More {categoryLabel(item.category).toLowerCase()}
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {more.map((p) => (
                <Link
                  key={p.slug}
                  href={`/portfolio/${p.slug}`}
                  className="rv group relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-ink"
                  data-rv
                >
                  <LoopVideo
                    src={p.video ?? ""}
                    poster={p.image}
                    label={p.imageAlt}
                    className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
                  <h3 className="absolute inset-x-5 bottom-5 font-display text-xl font-bold uppercase leading-tight tracking-[-0.02em] text-white">
                    {p.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-y border-line bg-white">
        <div className="container-x flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink-60 transition-colors hover:text-orange"
          >
            <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
            All projects
          </Link>
          <Link
            href={`/portfolio/${next.slug}`}
            className="group inline-flex items-center gap-3 text-right"
          >
            <span className="flex flex-col">
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-grey">
                Next project
              </span>
              <span className="display-sm text-ink transition-colors group-hover:text-orange">
                {next.title}
              </span>
            </span>
            <ArrowUpRight className="size-5 shrink-0 text-grey transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange" />
          </Link>
        </div>
      </section>

      <CtaBand topic={categoryLabel(item.category).toLowerCase()} />
    </>
  );
}
