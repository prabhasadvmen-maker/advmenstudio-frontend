import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { capabilities } from "@/data/studio";
import { cn } from "@/lib/utils";
import { siteMedia, workflowMedia, studioGridMedia } from "@/lib/frames";
import { LoopVideo } from "@/components/ui/LoopVideo";

export const metadata: Metadata = {
  title: "Studio Setup",
  description:
    "Inside the ADVMEN STUDIO production setup — our own camera equipment, rigs, lighting, audio capture, controlled shooting space and in-house edit suite.",
  alternates: { canonical: "/studio-setup" },
  openGraph: {
    title: "Studio Setup | ADVMEN STUDIO",
    description:
      "Owned camera equipment, rigs, lighting, audio and an in-house edit suite.",
    url: "/studio-setup",
    images: [{ url: siteMedia.studioHero.poster, alt: siteMedia.studioHero.alt }],
  },
};

const workflow = [
  {
    title: "In the studio",
    body: "A controlled space with backdrops and set areas. Light, sound and schedule are ours to manage — no weather, no venue restrictions, no borrowed power.",
    media: workflowMedia[0],
  },
  {
    title: "On location",
    body: "The same setup travels. Events, shops, offices, showrooms and outdoor sets get the same lighting discipline and the same crew.",
    media: workflowMedia[1],
  },
  {
    title: "In post",
    body: "Selects, edit, colour and sound happen in-house. The people who shot it finish it, so the intent from the set survives to the export.",
    media: workflowMedia[2],
  },
];

export default function StudioSetupPage() {
  return (
    <>
      <PageHero
        kicker="Studio setup"
        title="We bring the studio to your"
        accent="story."
        intro="Owned equipment, a controlled production space and a crew that knows how to use both. Here is what that actually means."
        image={siteMedia.studioHero.poster}
        imageAlt={siteMedia.studioHero.alt}
        video={siteMedia.studioHero.video}
        crumbs={[{ label: "Home", href: "/" }, { label: "Studio Setup" }]}
      />

      {/* Capabilities */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            kicker="Capabilities"
            title={
              <>
                What the studio is <span className="text-orange">built with.</span>
              </>
            }
            intro="Described by capability rather than by model number — exact equipment is confirmed per project during planning, so nothing here overstates what is on the shelf."
            className="mb-14 md:mb-20"
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <article
                key={c.id}
                className="rv group overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]"
                data-rv
                data-rv-delay={i * 60}
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-ink">
                  <LoopVideo
                    src={c.media.video}
                    poster={c.media.poster}
                    label={c.media.alt}
                    className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/50 to-transparent" />
                  <span className="absolute left-5 top-4 font-mono text-[0.625rem] tracking-[0.22em] text-white/90">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-6 md:p-7">
                  <h3 className="display-sm mb-3 text-ink transition-colors duration-500 group-hover:text-orange">
                    {c.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-60">
                    {c.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frames from delivered work */}
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="container-x">
          <SectionHeading
            kicker="From the work"
            tone="light"
            title={
              <>
                Frames from <span className="text-orange">delivered work.</span>
              </>
            }
            intro="Every image on this site is a frame from something the studio shot and finished — no stock photography anywhere."
            className="mb-14 md:mb-20"
          />

          <div className="grid auto-rows-[220px] gap-4 sm:grid-cols-3 md:auto-rows-[260px]">
            {studioGridMedia.map((frame, i) => (
              <figure
                key={frame.video + i}
                className={cn(
                  "rv group relative overflow-hidden rounded-[var(--radius-card)] bg-ink",
                  frame.span === "tall" && "sm:row-span-2",
                  frame.span === "wide" && "sm:col-span-2",
                )}
                data-rv
                data-rv-delay={i * 60}
              >
                <LoopVideo
                  src={frame.video}
                  poster={frame.poster}
                  label={frame.alt}
                  className="absolute inset-0 opacity-80 transition-all duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <figcaption className="absolute bottom-5 left-5 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-white/80">
                  {frame.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Where we work */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            kicker="Where we work"
            title={
              <>
                Studio, location, <span className="text-orange">and post.</span>
              </>
            }
            className="mb-14 md:mb-20"
          />

          <div className="flex flex-col gap-16 md:gap-24">
            {workflow.map((w, i) => (
              <article
                key={w.title}
                className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16"
              >
                <div
                  className={cn(
                    "clip-reveal media-zoom relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)]",
                    i % 2 === 1 && "lg:order-2",
                  )}
                  data-rv
                >
                  <LoopVideo
                    src={w.media.video}
                    poster={w.media.poster}
                    label={w.media.alt}
                    className="absolute inset-0"
                  />
                </div>
                <div className={cn(i % 2 === 1 && "lg:order-1")}>
                  <span className="rv kicker mb-4 block text-orange" data-rv>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="rv display-md mb-4 text-ink" data-rv data-rv-delay="60">
                    {w.title}
                  </h3>
                  <p className="rv lede" data-rv data-rv-delay="120">
                    {w.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="rv mt-16 max-w-3xl rounded-2xl border border-line bg-white px-6 py-5 text-[0.8125rem] leading-relaxed text-ink-60" data-rv>
            <strong className="font-medium text-ink">A note on equipment.</strong>{" "}
            This page describes capability categories, not a published inventory.
            Specific camera bodies, lenses, lighting and audio equipment are
            confirmed with you during planning for each project.
          </p>
        </div>
      </section>

      <CtaBand
        title="Book the studio, or bring us to you."
        intro="Tell us where the shoot needs to happen and we will bring the right setup for it."
      />
    </>
  );
}
