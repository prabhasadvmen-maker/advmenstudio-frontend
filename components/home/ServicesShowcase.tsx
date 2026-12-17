import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/data/services";
import { quickWhatsAppUrl } from "@/lib/whatsapp";

export function ServicesShowcase() {
  return (
    <section id="services" className="relative bg-white py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          kicker="What we do"
          title={
            <>
              Complete production
              <br className="hidden sm:block" /> <span className="text-orange">solutions</span>
            </>
          }
          intro="Six production tracks, one team, one standard. Pick the one you need — or combine them into a single shooting day."
          action={
            <ButtonLink href="/services" variant="outline" size="md" withArrow>
              All services
            </ButtonLink>
          }
          className="mb-14 md:mb-20"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <article
              key={service.slug}
              className="rv group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-[transform,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-transparent hover:shadow-[var(--shadow-lift)]"
              data-rv
              data-rv-delay={i * 60}
            >
              <Link
                href={`/services/${service.slug}`}
                className="absolute inset-0 z-10"
                aria-label={`${service.title} — explore service`}
              />

              <div className="media-zoom relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/5 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-95" />
                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/45 to-transparent" />

                <span className="absolute left-5 top-5 font-mono text-[0.625rem] tracking-[0.22em] text-white/85">
                  {service.index}
                </span>

                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-1.5">
                  {service.formats.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-white backdrop-blur-sm"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-white/95 text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:rotate-0 -rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
                <h3 className="display-sm text-ink transition-colors duration-500 group-hover:text-orange">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-60">
                  {service.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-5">
                  <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink transition-colors group-hover:text-orange">
                    Explore service
                    <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>

                  <a
                    href={quickWhatsAppUrl(service.title.toLowerCase())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-20 inline-flex items-center gap-1.5 rounded-full bg-cream px-3.5 py-2 text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-orange hover:text-white"
                  >
                    <MessageCircle className="size-3.5" strokeWidth={2} />
                    Enquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
